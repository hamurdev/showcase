import type { Project } from "../shared/project.ts"
import { type Entry, type IssueComment, parseComment, withSlugs } from "./parse.ts"

const API = "https://api.github.com"
const REPO = "productdevbook/hamur"
const ISSUE = 9
const MAINTAINER = "productdevbook"
const PER_PAGE = 100
const MAX_PAGES = 10
const TIMEOUT = 10_000

async function github<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    headers: {
      accept: "application/vnd.github+json",
      "user-agent": "hamur-showcase",
      "x-github-api-version": "2022-11-28",
    },
    signal: AbortSignal.timeout(TIMEOUT),
  })
  if (!response.ok) {
    const left = response.headers.get("x-ratelimit-remaining")
    throw new Error(
      `showcase build: GitHub answered ${response.status} for ${path}${left === null ? "" : ` (rate limit left: ${left})`}; the project list of issue #${ISSUE} was not read, so nothing was built. Run the build again later.`,
    )
  }
  return (await response.json()) as T
}

async function issueComments(): Promise<IssueComment[]> {
  const comments: IssueComment[] = []
  for (let page = 1; page <= MAX_PAGES; page++) {
    const batch = await github<IssueComment[]>(
      `/repos/${REPO}/issues/${ISSUE}/comments?per_page=${PER_PAGE}&page=${page}`,
    )
    comments.push(...batch)
    if (batch.length < PER_PAGE) break
  }
  return comments
}

/** A comment is checked when the maintainer wrote it or reacted 👍 on it. */
async function isChecked(comment: IssueComment): Promise<boolean> {
  if (comment.user?.login === MAINTAINER) return true
  if (!comment.reactions?.["+1"]) return false
  const reactions = await github<Array<{ user: { login: string } | null }>>(
    `/repos/${REPO}/issues/comments/${comment.id}/reactions?content=%2B1&per_page=${PER_PAGE}`,
  )
  return reactions.some((reaction) => reaction.user?.login === MAINTAINER)
}

/** The checked projects of the issue; the build reads them once and writes them into the server bundle. */
export async function readIssueProjects(): Promise<Project[]> {
  const parsed = (await issueComments()).flatMap((comment) => {
    const entry = parseComment(comment)
    return entry ? [{ comment, entry }] : []
  })
  const checked = await Promise.all(parsed.map(({ comment }) => isChecked(comment)))
  const projects = withSlugs(parsed.filter((_, i) => checked[i]).map(({ entry }): Entry => entry))
  if (projects.length === 0)
    throw new Error(`showcase build: issue #${ISSUE} gave no checked project, so nothing was built.`)
  return projects
}
