import { Link } from "@hamur/adapter-html"
import { deployLabel, type Project, type ProjectImage, searchText, stackLabel } from "../shared/project.ts"
import { escapeHtml } from "./html.ts"
import { controls, DISCORD_URL, ICONS, logoContent, SERVER_URL, UI_URL } from "./shell.ts"

export const dots = (small = false): string =>
  `<span class="sc-dots${small ? " sc-dots-sm" : ""}" aria-hidden="true"><span></span><span></span><span></span></span>`

/** A page with no screenshot yet: a header, a line and a row of cards, drawn in the page's own tokens. */
export const placeholder = (small = false): string =>
  `<div class="sc-skel${small ? " sc-skel-sm" : ""}" aria-hidden="true"><div class="sc-skel-a"></div><div class="sc-skel-b"></div><div class="sc-skel-row">${"<span></span>".repeat(6)}</div></div>`

/** The `sizes` of each frame an image is shown in: its width at each breakpoint of the CSS in showcase-styles.ts, borders and padding taken off. The project page's frame is 16 by 10 and crops a wider screenshot, which then draws about 1.2 times wider than the frame. */
export const IMAGE_SIZES = {
  card: "(max-width: 640px) calc(100vw - 56px), (max-width: 747px) calc(100vw - 72px), (max-width: 1107px) calc((100vw - 116px) / 2), (max-width: 1327px) calc((100vw - 160px) / 3), 389px",
  hero: "(max-width: 640px) calc(100vw - 34px), (max-width: 1035px) calc(100vw - 50px), (max-width: 1327px) calc(55.56vw - 58px), 680px",
  shot: "(max-width: 819px) calc((100vw - 34px) * 1.2), (max-width: 1175px) calc((100vw - 298px) * 1.2), 1054px",
}

export function imageTag(image: ProjectImage, sizes: string, attributes = ""): string {
  const files =
    image.srcset && image.width && image.height
      ? ` srcset="${escapeHtml(image.srcset)}" sizes="${escapeHtml(sizes)}" width="${image.width}" height="${image.height}"`
      : ""
  return `<img src="${escapeHtml(image.src)}"${files} alt="${escapeHtml(image.alt)}"${attributes} decoding="async">`
}

export function card(project: Project, hidden: boolean): string {
  const shot = project.image
    ? imageTag(project.image, IMAGE_SIZES.card, ` loading="lazy"`)
    : `<div class="sc-card-empty">${placeholder(true)}</div>`
  const tags = [stackLabel(project), project.deploy && deployLabel(project.deploy)]
    .filter(Boolean)
    .map((tag) => `<span class="sc-tag">${escapeHtml(tag!)}</span>`)
    .join("")
  const body = `<div class="sc-card-shot"><div class="sc-card-frame"><div class="sc-card-bar">${dots(true)}<span class="sc-card-host">${escapeHtml(project.host)}</span></div>${shot}</div></div>
<div class="sc-card-body"><div class="sc-card-title"><b>${escapeHtml(project.name)}</b>${ICONS.out}</div><p class="sc-card-text">${escapeHtml(project.description)}</p><p class="sc-card-meta">${tags}<span class="sc-by">by ${escapeHtml(project.author)}</span></p></div>`
  return `<li data-project data-search="${escapeHtml(searchText(project))}"${hidden ? " hidden" : ""}>${Link({ to: `/p/${project.slug}`, class: "sc-card", children: body })}</li>`
}

export const addCard = (): string =>
  `<li>${Link({ to: "/submit", class: "sc-add-card", children: `<span class="sc-add-icon">${ICONS.plusThin}</span><span class="ds-grow"></span><b>Your project here</b><span class="sc-add-text">Comment on the pinned showcase issue with a screenshot and a few lines.</span><span class="sc-add-link">productdevbook/hamur#9 →</span>` })}</li>`

type Line = string | { heading: string } | { field: string; value: string; optional?: boolean }

/** A comment as the page shows it, its fields in bold, and the Markdown the Copy button puts on the clipboard. */
export function commentBlock(label: string, lines: Line[], className = ""): string {
  const shown = lines
    .map((line) => {
      if (typeof line === "string") return escapeHtml(line)
      if ("heading" in line) return `<span class="tk-kw">### ${escapeHtml(line.heading)}</span>`
      return `- <b class="sc-b">${escapeHtml(line.field)}:</b> ${escapeHtml(line.value)}${line.optional ? ` <span class="tk-com">(optional)</span>` : ""}`
    })
    .join("\n")
  const raw = lines
    .map((line) =>
      typeof line === "string"
        ? line
        : "heading" in line
          ? `### ${line.heading}`
          : `- **${line.field}:** ${line.value}${line.optional ? " (optional)" : ""}`,
    )
    .join("\n")
  return `<div class="ds-code sc-code${className ? ` ${className}` : ""}"><div class="ds-code-bar"><span>${escapeHtml(label)}</span><button type="button" class="ds-copy" data-copy="${escapeHtml(raw)}">Copy</button></div><pre>${shown}</pre></div>`
}

export const TEMPLATE: Line[] = [
  { heading: "Project name" },
  "",
  "One or two sentences on what it is.",
  "",
  "![screenshot](drag an image here)",
  "",
  { field: "URL", value: "https://…" },
  { field: "Source", value: "https://github.com/…", optional: true },
  { field: "Uses", value: "framework / ui / both" },
  { field: "Library", value: "react / vue / svelte / solid / preact / html / angular / web-components" },
  { field: "Deploy", value: "cloudflare / bun / node / vercel / netlify / static", optional: true },
]

export const EXAMPLE: Line[] = [
  { heading: "Hamur Books" },
  "",
  "A million books to search and filter,",
  "from one Worker and D1.",
  "",
  "![screenshot](drag an image here)",
  "",
  { field: "URL", value: "https://books.hamur.dev" },
  { field: "Source", value: "https://github.com/productdevbook/books" },
  { field: "Uses", value: "framework" },
  { field: "Library", value: "react" },
  { field: "Deploy", value: "cloudflare" },
]

export const eyebrow = (items: string[]): string => {
  const parts = items.map((item, i) =>
    i === items.length - 1 ? `<b>${escapeHtml(item)}</b>` : `<span>${escapeHtml(item)}</span>`,
  )
  return `<p class="ds-row ds-eyebrow">${parts.join(`<span aria-hidden="true">·</span>`)}</p>`
}

export interface SideLink {
  title: string
  path: string
}

/** The frame of the project and submit pages: the sidebar with the showcase's links, and the page beside it. */
export function sideFrame(current: string, projects: SideLink[], body: string, width: "wide" | "narrow"): string {
  const group = (title: string, links: SideLink[]) =>
    `<div><p class="ds-group-title">${escapeHtml(title)}</p><ul>${links.map((link) => `<li>${Link({ to: link.path, class: "ds-link", children: escapeHtml(link.title), ...(link.path === current ? { "aria-current": "page" } : {}) })}</li>`).join("")}</ul></div>`
  const nav = [
    group("Showcase", [
      { title: "All projects", path: "/" },
      { title: "Add your project", path: "/submit" },
    ]),
    projects.length ? group("Projects", projects) : "",
  ].join("")
  return `<div class="sc-frame">
  <aside class="sc-side" aria-label="Site">
    ${Link({ to: "/", class: "ds-logo", children: logoContent })}
    <nav class="ds-nav sc-side-nav" aria-label="Showcase">${nav}</nav>
    <div class="sc-side-controls">${controls()}</div>
  </aside>
  <main id="main" tabindex="-1" class="sc-side-main"><div class="sc-page" data-width="${width}">${body}
  <footer class="sc-footer" data-side><span>Entries are written and kept by their authors.</span><span class="sc-footer-links"><a href="${SERVER_URL}">Framework docs</a><a href="${UI_URL}">Hamur UI</a><a href="${DISCORD_URL}" rel="noreferrer">Discord</a></span></footer>
  </div></main>
</div>`
}
