# hammadali.site

Personal portfolio and studio catalog built on Next.js (App Router), Payload CMS 3, PostgreSQL, Tailwind v4, React Three Fiber, and glTF-Transform.

## Local setup

1. Copy `.env.example` to `.env` and set `DATABASE_URI` and `PAYLOAD_SECRET`.
2. Ensure PostgreSQL is running and the database exists (`CREATE DATABASE hammadali_site;`).
3. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/admin` to create your first admin user and manage content.

## Useful scripts

- `npm run dev` — local development server (Postgres schema pushes automatically in dev)
- `npm run typecheck` — strict TypeScript check
- `npm run build` / `npm run start` — production build and server
- `npm run generate:types` — regenerate `src/payload-types.ts` after schema changes
- `npm run generate:importmap` — regenerate Payload admin import map after adding admin components
- `npm run migrate:create` / `npm run migrate` — create and run production Postgres migrations
- `npm run jobs:run` — run queued background jobs (GLB optimisation, calendar sync) manually

## Architecture overview

- **CMS (`/admin`):** Projects (with block-based case studies and automatic URL redirect history), Models (GLB/glTF upload + automatic glTF-Transform Meshopt/WebP optimisation + in-admin 3D preview and poster capture), Media, Experience, Skills (evidence-linked via joins), Books (Open Library ISBN lookup), Events (hourly read-only ICS sync, private by default), Inquiries (contact form inbox), plus Site, Home, and Now globals.
- **3D & Fallbacks:** Capability-tiered `Immersive` wrapper (`useCapability`), R3F `ModelStage` with demand frameloop, DPR clamping, `PerformanceMonitor`, off-screen/hidden-tab pausing, non-overlapping top ribbon with persisted dismissal, and on-demand `<model-viewer>` AR.
- **Storage:** Local `uploads/` in dev; set `S3_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, and `S3_PUBLIC_URL` for Cloudflare R2 direct-to-storage client uploads in production.

## Docker deployment (VPS behind Cloudflare)

```bash
cp .env.example .env
# Edit .env with production secrets, NEXT_PUBLIC_SERVER_URL, and POSTGRES_PASSWORD
docker compose up -d --build
```
