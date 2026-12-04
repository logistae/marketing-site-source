# Logistae marketing site: source

The source for the Logistae marketing site (served at logistae.com). The site itself lives in
`artifacts/complao/`; the workspace configuration and the shared API client package are
included so the original imports resolve.

The built site is published from the separate public repo `logistae/marketing-site`
(GitHub Pages). This repo is the source of truth: change things here, build, then copy the
build output into `marketing-site`.

## Run locally

Use Node.js 22+ and pnpm 10.

```sh
pnpm install
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/complao run dev
```

Open http://localhost:5173.

## Build and deploy

```sh
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/complao run build
```

Copy the contents of `artifacts/complao/dist/public/` into the root of the
`logistae/marketing-site` repo, keep its `CNAME` (logistae.com) and `.nojekyll` files, then
commit and push to `main`.

## Brand

- Name: Logistae, written "logistæ" in the wordmark (Cormorant Garamond 600).
- Mark: capital Æ with a shared bronze spine (`public/logistae-mark.svg`, `public/favicon.svg`).
- Palette (set in `src/landing.css` under `.cx` and in `src/index.css`):
  ink #121826, paper #F5F2EB, section #E7E2D6, bronze #B4793A,
  bronze text on light #8A5A26, bronze on dark #E2B57E.

## History

Rebuilt on 4 Dec 2026 from the original Replit export plus the redesign made with Claude
(23 Nov 2026). The rebuild was checked against the live site: the page text is identical
and every site-specific style matches. The interactive demo uses fictional sample content
in the browser, not a live AI service.
