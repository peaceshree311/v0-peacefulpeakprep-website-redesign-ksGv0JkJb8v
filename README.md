# Peaceful Peak Preparedness — Website

Marketing site for Peaceful Peak Preparedness: holistic, systematic preparedness for women and families, built around the CARES method (calm, access, resources, empowered, secure).

Built with [Next.js 16](https://nextjs.org) (App Router), React 19, Tailwind CSS v4, and shadcn/ui primitives.

## Requirements

- Node.js 20.9 or newer (`.nvmrc` pins Node 24)
- pnpm 12 (`packageManager` is pinned in `package.json`)

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

The app is fully static — no database, API keys, or environment variables are required. `@vercel/analytics` only activates on Vercel in production and is skipped everywhere else.

## Deploy on any host

| Host | Build command | Output / start |
| --- | --- | --- |
| Vercel | detected automatically (`pnpm build`) | `.next` |
| Netlify | `pnpm build` | Next.js runtime (auto-detected) |
| Cloudflare Pages | `pnpm build` | Next.js adapter |
| Generic Node host | `pnpm install --frozen-lockfile && pnpm build` | `pnpm start` (port 3000 by default, set `PORT` to override) |

Docker-style hosts can run the same two commands: install, build, then serve with `pnpm start -- -p 3000`.

## Project structure

```
app/
  layout.tsx        fonts, metadata, viewport
  page.tsx          landing page composition
  globals.css       Tailwind v4 theme tokens
components/
  site-header.tsx   navigation
  hero.tsx          hero section
  story.tsx, pillars.tsx, method.tsx, checklist.tsx, ecosystem.tsx, fund.tsx, band.tsx
  site-footer.tsx   footer
  reveal.tsx        scroll reveal animation wrapper
  logo.tsx          brand mark
  ui/button.tsx     shadcn button
public/
  images/           site photography
  icon*.png, icon.svg, apple-icon.png
lib/utils.ts        class name helper
```

## Notes

- All imagery lives in `public/images` and is referenced with root-relative paths, so the site is portable between hosts unchanged.
- Outbound links (courses, workbook, gear, donate, contact) point to the live store at `peacefulpeakprep.com`.
