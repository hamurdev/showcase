import seo from "@hamur/seo"
import { defineConfig } from "hamur"
import { DESCRIPTION } from "./lib/brand.ts"
import { THEME_SCRIPT } from "./lib/theme.ts"
import projectImages from "./modules/project-images.ts"

export default defineConfig(({ mode }) => ({
  framework: "html",
  use: [
    seo({
      robots: { groups: [{ userAgent: "*", disallow: ["/*?", "/_sitemap/"] }] },
      sitemap: { sources: ["/_sitemap/projects"] },
    }),
    projectImages(),
  ],
  site: { url: "https://showcase.hamur.dev", name: "Hamur Showcase", description: DESCRIPTION, env: "production" },
  app: {
    hydrate: "islands",
    head: {
      htmlAttrs: { lang: "en" },
      templateParams: { separator: "·" },
      meta: [
        { name: "theme-color", content: "#f8f8f6", media: "(prefers-color-scheme: light)" },
        { name: "theme-color", content: "#161616", media: "(prefers-color-scheme: dark)" },
      ],
      link: [
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "preload", href: "/fonts/inter-latin-opsz.woff2", as: "font", type: "font/woff2", crossorigin: "" },
        { rel: "preload", href: "/fonts/paper-mono.woff2", as: "font", type: "font/woff2", crossorigin: "" },
      ],
      script: [{ innerHTML: THEME_SCRIPT, key: "theme" }],
    },
  },
  ...(mode === "cloudflare" ? { preset: "cloudflare" } : {}),
}))
