import { join, relative } from "node:path"
import { addTemplate, addTypeTemplate, defineModule, emitFile, useLogger } from "hamur/kit"
import { readIssueProjects } from "../server/read-issue.ts"
import type { Project } from "../shared/project.ts"

const WIDTHS = [320, 480, 640, 800, 960, 1280, 1760]
const FALLBACK_WIDTH = 960
const QUALITY = 75
const TIMEOUT = 15_000
const MAX_BYTES = 25 * 1024 * 1024
const MAX_PIXELS = 50_000_000
const CONCURRENCY = 4

async function download(url: string): Promise<Uint8Array> {
  const response = await fetch(url, {
    headers: { "user-agent": "hamur-showcase" },
    signal: AbortSignal.timeout(TIMEOUT),
  })
  if (!response.ok) throw new Error(`answered ${response.status}`)
  if (Number(response.headers.get("content-length")) > MAX_BYTES) throw new Error("is over 25 MiB")
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (bytes.byteLength > MAX_BYTES) throw new Error("is over 25 MiB")
  return bytes
}

/** The image as WebP files at the widths the page shows it at, each named by its content, and the attributes that point at them. */
async function optimize(slug: string, source: string, alt: string): Promise<NonNullable<Project["image"]>> {
  const bytes = await download(source)
  const meta = await new Bun.Image(bytes, { maxPixels: MAX_PIXELS }).metadata()
  const top = Math.min(meta.width, WIDTHS.at(-1)!)
  const widths = [...WIDTHS.filter((width) => width < top), top]
  const files = await Promise.all(
    widths.map(async (width) => {
      const webp = await new Bun.Image(bytes, { maxPixels: MAX_PIXELS })
        .resize(width)
        .webp({ quality: QUALITY })
        .bytes()
      const src = await emitFile({ name: `${slug}-${width}.webp`, source: webp })
      return { src, width, height: Math.round((meta.height * width) / meta.width) }
    }),
  )
  const shown = files.findLast((file) => file.width <= FALLBACK_WIDTH)!
  return {
    src: shown.src,
    alt,
    srcset: files.map((file) => `${file.src} ${file.width}w`).join(", "),
    width: shown.width,
    height: shown.height,
    original: source,
  }
}

async function withImages(projects: Project[]): Promise<Project[]> {
  const log = useLogger("project-images")
  const result = [...projects]
  let next = 0
  const work = async () => {
    for (let i = next++; i < projects.length; i = next++) {
      const project = projects[i]!
      if (!project.image) continue
      try {
        result[i] = { ...project, image: await optimize(project.slug, project.image.src, project.image.alt) }
      } catch (error) {
        const { image, ...rest } = project
        result[i] = rest
        log.warn(
          `${project.name}: the screenshot ${image!.src} was not used, its card has no image: ${error instanceof Error ? error.message : String(error)}`,
        )
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, projects.length) }, work))
  return result
}

export default defineModule({
  meta: { name: "project-images" },
  setup(_options, hamur) {
    let projects: Promise<Project[]> | undefined
    const load = () => {
      projects ??= readIssueProjects().then((list) => {
        if (hamur.options.dev) return list
        Bun.Image.backend = "bun"
        return withImages(list)
      })
      return projects
    }
    hamur.hooks.hook("build:before", async () => {
      await load()
    })
    addTemplate({
      filename: "projects.json",
      server: true,
      getContents: async () => JSON.stringify(await load()),
    })
    addTypeTemplate({
      filename: "projects.d.ts",
      getContents: (context) => `declare module "#hamur/projects.json" {
  const projects: import("${relative(join(context.options.buildDir, "types"), join(context.options.rootDir, "shared/project.ts"))}").Project[]
  export default projects
}
`,
    })
  },
})
