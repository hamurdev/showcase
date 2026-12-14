import { useAsyncData, useHead, useRoute, useSeoMeta } from "@hamur/adapter-html"
import { getProject } from "#server"
import { escapeHtml } from "../../../lib/html.ts"
import { ICONS } from "../../../lib/shell.ts"
import { eyebrow, placeholder, sideFrame } from "../../../lib/views.ts"
import { deployCode, deployLabel, libraryLabel, longDate, stackLabel, usesLabels } from "../../../shared/project.ts"

const row = (term: string, value: string, mono = false) =>
  `<div><dt>${term}</dt><dd${mono ? ` class="sc-mono"` : ""}>${value}</dd></div>`

export default function ProjectPage(): string {
  const slug = String(useRoute().params.slug)
  const { data, error } = useAsyncData(getProject, () => ({ slug }))
  if (error) throw error
  if (!data) return ""
  const { project, projects } = data
  useHead({ title: project.name })
  useSeoMeta({
    description: project.description,
    ogTitle: project.name,
    ogDescription: project.description,
    ...(project.image
      ? { ogImage: { url: project.image.src, alt: project.image.alt }, twitterCard: "summary_large_image" }
      : { twitterCard: "summary" }),
  })

  const stack = stackLabel(project)
  const deploy = deployCode(project)
  const shot = project.image
    ? `<div class="sc-shot"><img src="${escapeHtml(project.image.src)}" alt="${escapeHtml(project.image.alt)}" decoding="async" referrerpolicy="no-referrer"></div>`
    : `<div class="sc-shot sc-shot-empty">${placeholder()}<span class="sc-shot-note">no screenshot in the comment yet</span></div>`

  const body = `${eyebrow([...usesLabels(project), libraryLabel(project.library), ...(project.deploy ? [deployLabel(project.deploy)] : [])])}
  <h1 class="ds-h1">${escapeHtml(project.name)}</h1>
  <p class="sc-p-lead">${escapeHtml(project.description)}</p>
  <div class="ds-row ds-actions">
    <a href="${escapeHtml(project.url)}" class="ds-btn" data-variant="primary" rel="noopener">Visit ${escapeHtml(project.host)}</a>
    ${project.source ? `<a href="${escapeHtml(project.source)}" class="ds-btn" rel="noopener">${ICONS.code}Source</a>` : ""}
  </div>
  ${shot}
  <h2 class="ds-h2">Built with</h2>
  <dl class="ds-defs">
    ${stack.startsWith("@") ? row("Adapter", escapeHtml(stack), true) : row("Library", escapeHtml(stack))}
    ${deploy ? row("Deploy", escapeHtml(deploy), true) : ""}
    ${row("Posted by", `<a href="https://github.com/${escapeHtml(project.author)}" rel="noreferrer">${escapeHtml(project.author)}</a> · ${longDate(project.createdAt)}`)}
  </dl>
  <p class="ds-more"><a href="${escapeHtml(project.commentUrl)}" rel="noreferrer">See the comment on GitHub</a></p>`

  return sideFrame(`/p/${project.slug}`, projects, body, "wide")
}
