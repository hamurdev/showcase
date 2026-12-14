import { Link, useAsyncData, useRoute, useSeoMeta } from "@hamur/adapter-html"
import { listProjects } from "#server"
import { DESCRIPTION, SOCIAL, SPONSOR } from "../../lib/brand.ts"
import { escapeHtml } from "../../lib/html.ts"
import {
  ciSponsor,
  controls,
  DISCORD_URL,
  GITHUB_URL,
  ICONS,
  logoContent,
  productSwitch,
  SERVER_URL,
} from "../../lib/shell.ts"
import { SPONSORS } from "../../lib/sponsors-data.ts"
import { addCard, card, commentBlock, dots, EXAMPLE, placeholder } from "../../lib/views.ts"
import {
  deployCode,
  featuredOf,
  ISSUE_URL,
  KINDS,
  type Kind,
  LIBRARIES,
  type Library,
  libraryLabel,
  matchesSearch,
  type Project,
  type ProjectList,
  searchText,
  stackLabel,
} from "../../shared/project.ts"

interface Filters {
  kind: Kind
  lib: Library | undefined
  q: string
}

const one = (value: string | string[] | undefined): string => (Array.isArray(value) ? (value[0] ?? "") : (value ?? ""))

function filtersOf(query: Record<string, string | string[]>): Filters {
  const kind = KINDS.find(([id]) => id === one(query.kind))?.[0] ?? "all"
  const lib = LIBRARIES.find(([id]) => id === one(query.lib))?.[0]
  return { kind, lib, q: one(query.q).trim().slice(0, 100) }
}

function hrefOf({ kind, lib, q }: Filters): string {
  const params = new URLSearchParams()
  if (kind !== "all") params.set("kind", kind)
  if (lib) params.set("lib", lib)
  if (q) params.set("q", q)
  const query = params.toString()
  return query ? `/?${query}` : "/"
}

const filterLink = (href: string, on: boolean, className: string, children: string) =>
  `<a href="${escapeHtml(href)}"${className ? ` class="${className}"` : ""} data-filter data-hamur-scroll="false"${on ? ` aria-current="true"` : ""}>${children}</a>`

const plural = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`

function header(q: Filters): string {
  const hidden = [
    q.kind !== "all" ? `<input type="hidden" name="kind" value="${q.kind}">` : "",
    q.lib ? `<input type="hidden" name="lib" value="${q.lib}">` : "",
  ].join("")
  return `<header class="sc-header"><div class="sc-header-in">
  ${Link({ to: "/", class: "ds-logo sc-logo-bar", "aria-label": "Hamur showcase home", children: logoContent })}
  ${productSwitch()}
  <span class="ds-grow"></span>
  <form class="sc-search" action="/" method="get" role="search">${ICONS.search}<label class="sr" for="sc-q">Search projects</label><input id="sc-q" type="search" name="q" value="${escapeHtml(q.q)}" placeholder="Search projects" autocomplete="off" spellcheck="false" data-search-input aria-keyshortcuts="Meta+K Control+K">${hidden}<kbd class="ds-kbd" aria-hidden="true">⌘K</kbd></form>
  <div class="sc-controls">${controls()}</div>
  ${Link({ to: "/submit", class: "sc-submit", children: `${ICONS.plus}Submit` })}
</div></header>`
}

function hero(featured: Project | undefined): string {
  const frame = featured
    ? Link({
        to: `/p/${featured.slug}`,
        class: "sc-browser",
        children: `<div class="sc-browser-bar">${dots()}<span class="sc-address"><span>${escapeHtml(featured.host)}</span></span><span class="sc-browser-end"></span></div><img src="${escapeHtml(featured.image!.src)}" alt="${escapeHtml(featured.image!.alt)}" decoding="async" fetchpriority="high" referrerpolicy="no-referrer">`,
      })
    : Link({
        to: "/submit",
        class: "sc-browser",
        children: `<div class="sc-browser-bar">${dots()}<span class="sc-address"><span>your-project.dev</span></span><span class="sc-browser-end"></span></div><div class="sc-browser-empty">${placeholder()}</div>`,
      })
  const caption = featured
    ? `<span><b>Featured</b> · ${escapeHtml(featured.name)}</span><span>${escapeHtml([stackLabel(featured), deployCode(featured)].filter(Boolean).join(" · "))}</span>`
    : `<span><b>Featured</b> · yours, once it is checked</span>`
  return `<section class="sc-hero" aria-labelledby="sc-title">
  <div class="sc-hero-text">
    <p class="ds-row ds-eyebrow sc-hero-eyebrow"><span>Community</span><span aria-hidden="true">·</span><span>Framework and UI</span><span aria-hidden="true">·</span><b>Open to everyone</b></p>
    <h1 id="sc-title" class="sc-h1">Built with Hamur.</h1>
    <p class="sc-lead">Apps, sites and components people ship with the Hamur framework and Hamur UI. Every entry is one comment on a pinned GitHub issue, so adding yours takes a minute.</p>
    <div class="ds-row ds-actions sc-hero-actions">
      ${Link({ to: "/submit", class: "ds-btn", "data-variant": "primary", children: "Add your project" })}
      <a href="#projects" class="ds-btn">Browse projects${ICONS.down}</a>
    </div>
  </div>
  <figure class="sc-figure">
    <div class="sc-figure-back"></div>
    ${frame}
    <figcaption class="sc-figcap">${caption}</figcaption>
  </figure>
</section>`
}

function stats(projects: Project[]): string {
  const libraries = new Set(projects.map((project) => project.library)).size
  const deploys = new Set(projects.flatMap((project) => (project.deploy ? [project.deploy] : []))).size
  const stat = (value: string, label: string, numeric = true) =>
    `<div><dt${numeric ? "" : ` class="sc-stat-text"`}>${value}</dt><dd>${label}</dd></div>`
  return `<dl class="sc-stats">${stat(String(projects.length), "projects on the showcase")}${stat(String(libraries), "UI libraries in use")}${stat(String(deploys), "deploy targets")}${stat("1 comment", "to add yours", false)}</dl>`
}

function projectsSection({ projects }: ProjectList, filters: Filters): string {
  const ofKind = (project: Project) => filters.kind === "all" || project.uses.includes(filters.kind)
  const shown = projects.filter((project) => ofKind(project) && (!filters.lib || project.library === filters.lib))
  const visible = shown.filter((project) => matchesSearch(searchText(project), filters.q)).length
  const parts = [
    filters.kind !== "all" && KINDS.find(([id]) => id === filters.kind)![1],
    filters.lib && libraryLabel(filters.lib),
  ].filter(Boolean) as string[]

  const kinds = KINDS.map(([id, label]) =>
    filterLink(hrefOf({ ...filters, kind: id }), filters.kind === id, "", escapeHtml(label)),
  ).join("")
  const libs = LIBRARIES.map(([id, label]) => {
    const count = projects.filter((project) => ofKind(project) && project.library === id).length
    const on = filters.lib === id
    return filterLink(
      hrefOf({ ...filters, lib: on ? undefined : id }),
      on,
      "sc-chip",
      `${escapeHtml(label)}<span>${count}</span>`,
    )
  }).join("")

  return `<section id="projects" class="sc-projects" aria-labelledby="sc-projects">
  <div class="sc-projects-head">
    <div>
      <h2 id="sc-projects" class="sc-h2">Projects</h2>
      <p class="sc-summary"><span data-count>${plural(visible)}</span> · ${escapeHtml(parts.length ? parts.join(" · ") : "newest first")}</p>
    </div>
    <div role="group" aria-label="Built with" class="sc-seg">${kinds}</div>
  </div>
  <div role="group" aria-label="Library" class="sc-chips">${libs}</div>
  <ul class="sc-grid">${shown.map((project) => card(project, !matchesSearch(searchText(project), filters.q))).join("")}${addCard()}</ul>
  <p class="sc-note" data-empty${visible ? " hidden" : ""}>Nothing here yet for this filter. Built something with it? ${Link({ to: "/submit", children: "Be the first to add it." })}</p>
</section>`
}

const step = (n: number, lead: string, rest: string) =>
  `<li><span class="sc-step-n">${n}</span><span class="sc-step-t"><b>${lead}</b>${rest}</span></li>`

const addSection = `<section class="sc-add" aria-labelledby="sc-add">
  <div class="sc-add-col">
    <p class="sc-kicker">Add yours</p>
    <h2 id="sc-add" class="sc-add-h2">One comment, one card.</h2>
    <ol class="sc-steps">
      ${step(1, "Open the pinned issue", " in productdevbook/hamur.")}
      ${step(2, "Paste the template", ", fill it in, drag a screenshot in.")}
      ${step(3, "A maintainer checks it", " and reacts 👍. The next build shows it here.")}
    </ol>
    <div class="ds-row ds-actions sc-add-actions">
      <a href="${ISSUE_URL}" class="ds-btn" data-variant="primary" rel="noreferrer">Open issue #9</a>
      ${Link({ to: "/submit", class: "ds-btn", children: "Every field" })}
    </div>
  </div>
  ${commentBlock("comment.md", EXAMPLE, "sc-code-bg")}
</section>`

function sponsorsSection(): string {
  const cards = SPONSORS.sponsors
    .map(
      (sponsor) =>
        `<li><a href="https://github.com/${escapeHtml(sponsor.login)}" rel="noreferrer" class="sc-sponsor"><img src="${escapeHtml(sponsor.avatar)}" alt="" width="32" height="32" loading="lazy"><span>${escapeHtml(sponsor.name)}</span></a></li>`,
    )
    .join("")
  return `<section id="sponsors" class="sc-sponsors" aria-labelledby="sc-sponsors">
  <div class="sc-sponsors-head">
    <div class="sc-sponsors-text">
      <h2 id="sc-sponsors" class="sc-h2 sc-sponsors-h2">Sponsors</h2>
      <p class="sc-sponsors-p"><b>${escapeHtml(SPONSOR.lead)}</b>${escapeHtml(SPONSOR.text)} ${escapeHtml(SPONSOR.thanks)}</p>
    </div>
    <div class="ds-row sc-sponsors-actions">
      <a href="${SPONSOR.url}" class="ds-btn" data-variant="primary" rel="noreferrer">${ICONS.heart}Become a sponsor</a>
      <a href="${GITHUB_URL}/issues" class="ds-btn" rel="noreferrer">Share feedback</a>
    </div>
  </div>
  ${cards ? `<ul class="sc-sponsor-list" aria-label="Sponsors">${cards}</ul>` : ""}
  ${ciSponsor("ns-sc")}
</section>`
}

const footer = `<footer class="sc-footer"><span>MIT licensed. Entries are written and kept by their authors.</span><span class="sc-footer-links"><a href="${SERVER_URL}/roadmap">Roadmap</a><a href="#sponsors">Sponsors</a><a href="${GITHUB_URL}" rel="noreferrer">GitHub</a><a href="${DISCORD_URL}" rel="noreferrer">Discord</a><a href="${SOCIAL.x.url}" rel="noreferrer">X</a><a href="${SOCIAL.bluesky.url}" rel="noreferrer">Bluesky</a></span></footer>`

export default function Home(): string {
  const { data: list } = useAsyncData(listProjects)
  const filters = filtersOf(useRoute().query)
  useSeoMeta({ ogTitle: "Built with Hamur", ogDescription: DESCRIPTION, twitterCard: "summary" })
  if (!list) return ""
  return `${header(filters)}
<main id="main" tabindex="-1" class="sc-main">
${hero(featuredOf(list.projects))}
${stats(list.projects)}
${projectsSection(list, filters)}
${addSection}
${sponsorsSection()}
${footer}
</main>`
}
