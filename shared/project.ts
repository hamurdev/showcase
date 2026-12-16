export const LIBRARIES = [
  ["react", "React"],
  ["vue", "Vue"],
  ["svelte", "Svelte"],
  ["solid", "Solid"],
  ["preact", "Preact"],
  ["html", "HTML"],
  ["angular", "Angular"],
  ["web-components", "Web Components"],
] as const

export const DEPLOYS = [
  ["cloudflare", "Cloudflare"],
  ["bun", "Bun"],
  ["node", "Node"],
  ["vercel", "Vercel"],
  ["netlify", "Netlify"],
  ["static", "Static"],
] as const

export const KINDS = [
  ["all", "All"],
  ["framework", "Framework"],
  ["ui", "Hamur UI"],
] as const

export type Library = (typeof LIBRARIES)[number][0]
export type Deploy = (typeof DEPLOYS)[number][0]
export type Kind = (typeof KINDS)[number][0]
export type Use = Exclude<Kind, "all">

/** The libraries with a Hamur adapter; the others are used through Hamur UI alone. */
const ADAPTERS: readonly Library[] = ["react", "vue", "svelte", "solid", "preact", "html"]

/** `src` and `alt` as the comment gives them; the build adds the WebP files (`srcset`, `width`, `height`) and keeps the first address in `original`. */
export interface ProjectImage {
  src: string
  alt: string
  srcset?: string
  width?: number
  height?: number
  original?: string
}

export interface Project {
  slug: string
  name: string
  description: string
  url: string
  host: string
  source?: string
  uses: Use[]
  library: Library
  deploy?: Deploy
  image?: ProjectImage
  author: string
  commentUrl: string
  createdAt: string
  updatedAt: string
  likes: number
}

export interface ProjectList {
  projects: Project[]
}

export const ISSUE_URL = "https://github.com/productdevbook/hamur/issues/9"

export const libraryLabel = (id: Library): string => LIBRARIES.find(([key]) => key === id)![1]
export const deployLabel = (id: Deploy): string => DEPLOYS.find(([key]) => key === id)![1]

export const usesFramework = (project: Project): boolean => project.uses.includes("framework")

/** `@hamur/adapter-react` for a framework project on an adapter's library, else the library's name. */
export const stackLabel = (project: Project): string =>
  usesFramework(project) && ADAPTERS.includes(project.library)
    ? `@hamur/adapter-${project.library}`
    : libraryLabel(project.library)

/** `--preset cloudflare` for a framework project, else the platform's name. */
export const deployCode = (project: Project): string | undefined =>
  project.deploy && (usesFramework(project) ? `--preset ${project.deploy}` : deployLabel(project.deploy))

export const usesLabels = (project: Project): string[] =>
  project.uses.map((use) => KINDS.find(([key]) => key === use)![1])

/** The text the search box matches: every word of the query must be in it. */
export const searchText = (project: Project): string =>
  [
    project.name,
    project.description,
    project.host,
    libraryLabel(project.library),
    project.deploy ?? "",
    ...usesLabels(project),
    project.author,
  ]
    .join(" ")
    .toLowerCase()

export const matchesSearch = (text: string, query: string): boolean =>
  query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word))

/** The project shown in the hero: the one with a screenshot and the most 👍, the oldest on a tie. */
export function featuredOf(projects: Project[]): Project | undefined {
  let best: Project | undefined
  for (const project of projects) {
    if (!project.image) continue
    if (!best || project.likes > best.likes || (project.likes === best.likes && project.createdAt < best.createdAt))
      best = project
  }
  return best
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function longDate(iso: string): string {
  const date = new Date(iso)
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}
