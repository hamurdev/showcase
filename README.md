<h1 align="center">Hamur Showcase</h1>

<p align="center">
  <a href="https://showcase.hamur.dev"><b>showcase.hamur.dev</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/productdevbook/hamur/issues/9"><b>Add your project</b></a> &nbsp;·&nbsp;
  <a href="https://server.hamur.dev"><b>Hamur docs</b></a>
</p>

A gallery of apps, sites and components built with the [Hamur](https://github.com/productdevbook/hamur) framework and Hamur UI. It is itself a Hamur app on the plain HTML adapter, server-rendered on a Cloudflare Worker.

## On the site

| Project | Live | Source | Library |
| --- | --- | --- | --- |
| Fumadocs on Hamur | [fumadocs.hamur.dev](https://fumadocs.hamur.dev) | [fumadocs-demo](https://github.com/productdevbook/fumadocs-demo) | React |
| Hamur Books | [books.hamur.dev](https://books.hamur.dev) | [books](https://github.com/productdevbook/books) | React |
| Hamur Movies | [hamur-movies.srvrun.workers.dev](https://hamur-movies.srvrun.workers.dev) | [movies](https://github.com/productdevbook/movies) | Vue |

The list is read from the pinned issue when the site is built, so a new entry shows up after the next build and deploy (see Refresh).

## Add your project

Post one comment on the pinned issue [productdevbook/hamur#9](https://github.com/productdevbook/hamur/issues/9), following the template there: a `### Name` heading, a sentence or two, a screenshot, and the `URL`, `Source`, `Uses`, `Library` and `Deploy` fields. Once a maintainer reacts 👍, the comment is a card on the site.

## How it works

`server/read-issue.ts` reads the comments of issue #9 from the GitHub REST API, unauthenticated, and keeps the checked ones: a comment the maintainer wrote, or one the maintainer reacted 👍 on. `server/parse.ts` reads each comment against the template; a comment that does not follow it is left out. The module `modules/project-images.ts` runs this during `bun run build`: it downloads each screenshot, encodes it with `Bun.Image` as WebP at seven widths (320 to 1760, never above the source), writes the files with `emitFile` as `/_hamur/<slug>-<width>-<hash>.webp`, which the host caches for a year, and writes the list into the server bundle. The deployed Worker makes no request to GitHub, serves every screenshot itself and needs no token. If GitHub cannot be read, or no project is checked, the build fails with a message and nothing is built. A screenshot that cannot be downloaded or decoded is left out with a build warning, and its card shows the placeholder. `hamur dev` keeps the screenshots at their own addresses.

Routes: `/` (the gallery; `?kind=`, `?lib=` and `?q=` filter it), `/p/<slug>` (one project), `/submit` (how to add yours), and `/robots.txt` and `/sitemap.xml` from `@hamur/seo`.

## Run

```sh
bun install
bun run dev       # http://localhost:3000
```

## Deploy

```sh
bun run build                                   # reads the issue, then hamur build --mode cloudflare
bunx wrangler deploy --config .output/wrangler.json
```

`wrangler.json` names the Worker `hamur-showcase` and serves it on `showcase.hamur.dev`.

## Refresh

When projects change on the issue, run `bun run build`, then `bun run deploy`. The list is fixed at build time, so nothing changes on the site until then.

## License

MIT. Each entry is written and kept by its author.
