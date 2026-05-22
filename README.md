# Revit & BIM Vault — Cinematic Dashboard

Premium Next.js (App Router) documentation dashboard for the Revit/MEP knowledge base.
Glassmorphism + Framer Motion, statically exported → free hosting on Vercel or GitHub Pages.

## Stack
- **Next.js 14** (App Router, `output: "export"` → fully static)
- **Tailwind CSS** + custom glass utilities (`app/globals.css`)
- **Framer Motion** (spring physics, magnetic buttons, pointer specular)
- **marked** + **gray-matter** for build-time Markdown rendering

## Install & run (requires Node.js 18+)
```bash
npm install
npm run dev          # http://localhost:3000
```

## Build & deploy
```bash
npm run build        # static output → ./out
```
- **Vercel:** import the repo; framework auto-detected. (Static export is served as-is.)
- **GitHub Pages:** publish the `out/` folder.

## How content works
All docs live as Markdown under [`content/`](content/), grouped by category
(`mep/`, `automation/`, …). To edit, just change the `.md` file — no DB, no CMS.

- [`lib/content.ts`](lib/content.ts) — category/guide model + titles (mirrors `mkdocs.yml` nav). Add a guide here to register it.
- [`lib/mdx.ts`](lib/mdx.ts) — reads a file, strips frontmatter, converts mkdocs `!!!` admonitions to styled callouts, renders with `marked`, builds the TOC, and rewrites internal `.md` links to app routes.

> Note: we use `marked` (not MDX) because the docs contain mkdocs admonitions and
> raw `{}`/`<` that are invalid MDX. Content is first-party; add a sanitizer
> (`isomorphic-dompurify`) before rendering any untrusted Markdown.

## Routes
| Route | Page | Source |
|---|---|---|
| `/` | Homepage (hero, cards, stats) | `app/page.tsx` |
| `/[category]` | Guide list for a category | `app/[category]/page.tsx` |
| `/[category]/[slug]` | Rendered article (sidebar + content + TOC) | `app/[category]/[slug]/page.tsx` |

Both dynamic routes use `generateStaticParams` + `dynamicParams = false`, so every
page is prebuilt at `next build` time.

## Add a new guide
1. Drop `content/<category>/<slug>.md`.
2. Add `{ slug, title, file }` to that category in `lib/content.ts`.
3. It appears automatically in the category list, sidebar, and static build.
