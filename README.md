# NEXUS — Premium Gaming Platform

A cinematic, AAA-style gaming website built with Next.js, TypeScript, Tailwind CSS,
Prisma/PostgreSQL, React Three Fiber, and Framer Motion.

![Status](https://img.shields.io/badge/status-scaffold--ready-00f0ff)

---

## Features

- Cinematic hero with a lazy-loaded Three.js particle/energy-sphere background,
  mouse parallax, and graceful fallback (no WebGL, reduced motion, or JS failure
  still renders a fully usable page)
- Premium dark UI with a single-accent design-token color system (easy to
  re-theme — everything routes through CSS variables in `globals.css`)
- Game library: listing with genre filters, detail pages with trailer player,
  screenshot gallery, system requirements, related games
- News system with categories, tags, and article pages
- Video system with a lightweight custom player (mute, fullscreen, poster)
- Debounced global search across games/news/videos
- Full Prisma schema: Games, Genres, Platforms, News, Videos, Reviews,
  Wishlist, Comments, Users/Roles, Site Settings
- Realistic seed data: 18 games, 15 news articles, 15 videos
- Ambient audio system with autoplay-policy-safe fallback and persisted
  mute preference
- SEO: dynamic `sitemap.xml`, `robots.txt`, per-page metadata & Open Graph
- Admin scaffold: dashboard, games/news/videos tables (read-focused; see
  [Admin & Auth](#admin--auth) below for what's left to wire up)
- Accessible: keyboard focus states, semantic HTML, `prefers-reduced-motion`
  support throughout

## Tech Stack

| Layer      | Choice                                    | Why                                                              |
|------------|--------------------------------------------|-------------------------------------------------------------------|
| Framework  | Next.js 14 (App Router)                   | Server Components keep the game/news/video pages fast and SEO-friendly |
| Language   | TypeScript (strict)                        | Type safety across Prisma models, API routes, and components     |
| Styling    | Tailwind CSS + CSS variable design tokens | Fast iteration without inventing a parallel design system         |
| Database   | PostgreSQL + Prisma                        | Relational data (games ↔ genres ↔ platforms) with type-safe queries |
| 3D         | React Three Fiber + drei                   | Declarative Three.js that stays lazy-loaded and tree-shakeable    |
| Animation  | Framer Motion                              | Scroll/entrance/hover animation without hand-rolled CSS keyframes for everything |
| Validation | Zod                                        | Runtime-safe API query parsing                                    |

## Folder Structure

```
src/
├── app/                  # Routes (App Router)
│   ├── games/, news/, videos/, categories/, search/, about/
│   ├── admin/             # Admin scaffold
│   ├── api/                # Route handlers
│   ├── sitemap.ts, robots.ts, layout.tsx, loading.tsx, error.tsx, not-found.tsx
├── components/
│   ├── navigation/, hero/, games/, news/, videos/, three/, audio/, search/, shared/, layout/
├── lib/                   # prisma.ts, utils.ts, auth.ts (scaffold)
├── types/                 # Shared view-model types
├── config/                # site.ts
prisma/
├── schema.prisma
├── seed.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up PostgreSQL

Create a local Postgres database (or use a hosted one — Neon, Supabase,
Railway, and RDS all work fine with Prisma).

```bash
cp .env.example .env.local
# edit .env.local with your DATABASE_URL
```

### 3. Push the schema and seed data

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 4. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Database Commands

| Command              | What it does                                  |
|----------------------|------------------------------------------------|
| `npm run db:generate`| Regenerate the Prisma client after schema edits |
| `npm run db:push`    | Push schema to the DB without a migration (good for prototyping) |
| `npm run db:migrate` | Create a tracked migration (use once you're past prototyping) |
| `npm run db:seed`    | Populate the DB with the realistic sample dataset |
| `npm run db:studio`  | Open Prisma Studio to browse/edit data visually |

## Admin & Auth

The `/admin` routes and their layout exist, but **authentication is not wired
up** — see `src/lib/auth.ts` for a documented plan (NextAuth.js + Prisma
adapter) and the exact steps to finish it. Until then, treat `/admin` as
publicly reachable in dev and do not deploy it as-is. The admin tables are
also currently read-only; hook up Server Actions against the `Game` /
`NewsArticle` / `Video` models to add create/edit/delete.

## Media Strategy

Seed data uses Unsplash-hosted images and a public sample MP4 as placeholder
video, so the site looks alive without you needing to source real assets
first. For production:

- Swap image/video URLs for your own, hosted on Cloudflare R2, S3, or a CDN
- `next.config.mjs` already allow-lists `r2.dev` and `amazonaws.com` remote
  patterns — add your own domain there
- Keep videos compressed (H.264 MP4 or WebM) with poster images; the
  `VideoPlayer` component uses `preload="none"` so nothing loads until a
  visitor presses play
- For the ambient/UI sound effects referenced in `AudioProvider`
  (`/audio/ambient-loop.mp3`, `/audio/ui-hover.mp3`, `/audio/ui-click.mp3`),
  drop your own short, compressed audio files into `public/audio/` — none
  are bundled here to keep the download light

## Performance Notes

- The Three.js hero background is dynamically imported with `ssr: false`
  and only mounts after checking for WebGL support and
  `prefers-reduced-motion` — it never blocks first paint
- Game/news/video listing and detail pages are Server Components that query
  Prisma directly — no client-side data fetching waterfall
- Images go through `next/image` with responsive `sizes`
- `optimizePackageImports` is enabled for `lucide-react` and `framer-motion`
  to reduce client bundle size

## What's Scaffolded vs. Production-Ready

Being upfront about scope: this is a strong, coherent foundation, not a
fully staffed studio's six-month build. Specifically:

- ✅ Production-ready: schema, seed data, design system, all public-facing
  pages, SEO, API routes, 3D/audio fallback handling
- 🟡 Scaffolded (functional but intentionally minimal): admin CRUD (read-only
  tables, no forms yet), auth (documented plan, not wired), search (works,
  but no debounced keyboard-shortcut overlay — it's a dedicated `/search` page)
- ⬜ Not included: payment/commerce, real user-generated reviews UI, rate
  limiting middleware, CI/CD config, automated tests

## Deployment

Any platform that supports Next.js App Router + a Postgres connection works
(Vercel + Neon/Supabase is the fastest path). Set `DATABASE_URL` and
`NEXT_PUBLIC_SITE_URL` in your platform's environment variables, then run
your normal build command (`next build`). Run `npm run db:migrate` (not
`db:push`) against production once you've moved past prototyping.

## Troubleshooting

- **Homepage shows "Database not connected yet"** → you haven't run
  `db:push` + `db:seed`, or `DATABASE_URL` is wrong/unreachable.
- **Prisma Client type errors in the editor** → run `npm run db:generate`
  again after any `schema.prisma` change.
- **Images not loading** → check `next.config.mjs`'s `remotePatterns` — any
  new image host needs to be added there.
