import type { SitemapEntry } from "@hamur/seo"
import { createError, defineHandler } from "hamur/server"
import type { Project, ProjectList } from "../shared/project.ts"
import { readIssueProjects } from "./read-issue.ts" with { type: "macro" }

const projects = async (): Promise<Project[]> => await readIssueProjects()

export const listProjects = defineHandler({
  method: "GET",
  async handler(): Promise<ProjectList> {
    return { projects: await projects() }
  },
})

export const getProject = defineHandler({
  method: "GET",
  async handler({ slug }: { slug: string }) {
    const all = await projects()
    const project = all.find((entry) => entry.slug === slug)
    if (!project) throw createError({ status: 404, message: "Project not found" })
    return { project, projects: all.map(({ slug, name }) => ({ path: `/p/${slug}`, title: name })) }
  },
})

export const projectSitemap = defineHandler({
  route: "/_sitemap/projects",
  method: "GET",
  async handler() {
    return (await projects()).map(
      (project): SitemapEntry => ({ loc: `/p/${project.slug}`, lastmod: project.updatedAt }),
    )
  },
})
