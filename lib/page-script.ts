import { matchesSearch } from "../shared/project.ts"
import { THEME_KEY } from "./theme.ts"

const COPIED_FOR = 1500

const isDark = () => document.documentElement.dataset.theme === "dark"

function syncToggles(): void {
  for (const toggle of document.querySelectorAll("[data-theme-toggle]"))
    toggle.setAttribute("aria-pressed", String(isDark()))
}

/** Hides the cards the search does not match, and carries the search into the filter links so a filter keeps it. */
function search(input: HTMLInputElement): void {
  const query = input.value.trim()
  let shown = 0
  for (const item of document.querySelectorAll<HTMLElement>("[data-project]")) {
    const match = matchesSearch(item.dataset.search ?? "", query)
    item.hidden = !match
    if (match) shown++
  }
  const count = document.querySelector("[data-count]")
  if (count) count.textContent = `${shown} ${shown === 1 ? "project" : "projects"}`
  const empty = document.querySelector<HTMLElement>("[data-empty]")
  if (empty) empty.hidden = shown > 0
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-filter]")) {
    const url = new URL(link.href)
    if (query) url.searchParams.set("q", query)
    else url.searchParams.delete("q")
    link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`)
  }
}

document.addEventListener("input", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.matches("[data-search-input]")) search(event.target)
})

document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
  const input = document.querySelector<HTMLInputElement>("[data-search-input]")
  if (!input) return
  event.preventDefault()
  input.focus()
  input.select()
})

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return
  const target = event.target

  if (target.closest("[data-theme-toggle]")) {
    const next = isDark() ? "light" : "dark"
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {}
    syncToggles()
    return
  }

  const copy = target.closest<HTMLButtonElement>("button[data-copy]")
  if (copy) {
    void navigator.clipboard.writeText(copy.dataset.copy ?? "").then(
      () => {
        copy.textContent = "Copied"
        setTimeout(() => (copy.textContent = "Copy"), COPIED_FOR)
      },
      () => (copy.textContent = "Could not copy"),
    )
  }
})

export default syncToggles
