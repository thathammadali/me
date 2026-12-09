# hammadali.site: Project Memory and Handoff

Purpose: this file is the single source of truth for the project. When the owner hands it back, read it fully before doing anything, treat the "Decisions" and "Rules" sections as binding, and update the "Status" and "Decision log" sections at the end of every working session.

Last updated: 2026-12-10

---

## 0. How to resume (instructions for Claude)

1. Read this whole file. Do not re-propose settled decisions; propose changes only through the decision log.
2. Open "Status" (section 13) to see what is built and what is next.
3. The owner's project lives at `E:\hammadali.site` with **no extra subdirectory**. Claude's sandbox cannot write to the owner's drives, so deliver work as a zip (or files) whose contents sit at the archive root, and tell the owner to extract into that folder.
4. Do not fabricate project outcomes, clients, metrics, responsibilities or experience. Missing information goes on the open-questions list (section 12).
5. Be critical. Say so when an idea is unnecessary. Prefer one strong direction over many options.
6. Before writing UI code, read the frontend-design skill and avoid the template tells listed in section 6.
7. Keep this file current. Append to the decision log; never silently overwrite a past decision.

---

## 1. The owner

- Computer science undergraduate with practical creative-production and software experience.
- **CTO and co-founder at Atarion Solutions**: software architecture, DevOps, infrastructure, product development, mentoring junior developers. This is **professional experience, not a portfolio project**. Represent it as an Experience entry and a short credibility line. Do not state team size, revenue or clients without real figures from the owner.
- Has also worked on infrastructure-oriented products and deployment automation.

### Capabilities
- **3D design and visualization:** Blender modeling, product visualization, rendering and animation, product-focused visual storytelling, 3D assets and environments, 3D for augmented reality, 3D visuals for client work.
- **Web and software:** full-stack apps, Next.js and React, FastAPI and Python, databases, application architecture, deployment and DevOps (Docker). Builds practical products, not only front-end demos.
- **AI:** LLM apps and agents, RAG, AI architecture and integration.

### Known projects (only what the owner has stated)
- Two event-management client portfolio websites.
- A CRM system for a property dealer.
- An ML-based stock price prediction web app (student thesis).
- A 3D AR application for an art thesis.
- A 3D AR food visualization application.
- A RAG-powered AI agent for student mental health support.
- Atarion Solutions (experience, not a project).

Nothing else about these projects is known. Do not invent details.

---

## 2. Goal and positioning

**Goal:** a premium, art-directed, distinctive personal site that communicates creative ability, technical depth, execution and credibility within the first few minutes. It must **not** be a conventional developer portfolio or a generic SaaS-style page.

**Positioning (recommended, accepted direction):** *a 3D product visualizer who builds what he renders.*

- Visual weight: about 60% 3D visualization and animation, about 30% shipped software (web, AR, infrastructure), about 10% AI as a thread. AI is **not** an equal third pillar; the RAG agent is one strong "build" inside the software layer.
- "Creative technologist" was judged too generic as a headline label.
- Narrative spine: **Model, Place, Ship.** Model = Blender work. Place = AR and product-in-context. Ship = web, backend, deployment. The two AR projects are the strongest evidence for the whole positioning.
- Draft headline (not final): "I model products, then build the software that ships them." Alternative: "3D visualization, built all the way to production."
- Skills must not be percentage bars. Each skill links to the projects that evidence it.

---

## 3. Owner requirements (non-negotiable)

1. Projects, experiences, skills and similar content are **not static**. Only section layouts, animations and dynamics are static. Everything else is managed from an **admin portal**.
2. Admin can upload **glTF/GLB** models.
3. Every project and every experience can optionally have a **link** (reusable optional `links[]` field on all collections).
4. The site is **multi-page and extensible**: more modules will follow (Calendar, Books, "and so on"). It must still feel unique like the references.
5. Project URLs are **`/work/[type]/[slug]`**, e.g. `/work/3d/food-ar`.
6. Support **optimized React Three Fiber (R3F) with fallbacks**. On unsuitable devices show static visualizations plus a top ribbon saying a fuller interactive version is available on a larger screen.
7. The Books module route is **`/books`** (not `/shelf`).
8. **`/now`** is wanted, but only if it is very optimized and accessible, and easy for the owner to maintain.
9. The project is created directly in **`E:\hammadali.site`**, no further subdirectory.
10. Desktop experience must be excellent; mobile must be fully responsive.
11. Do not add WebGL, Three.js, GSAP or complex animation just for its own sake. Every interaction needs a purpose and must justify its performance cost.

---

## 4. Reference analysis (done)

Method: pages were fetched as rendered text and metadata. Scroll behavior, WebGPU rendering and motion timing could **not** be observed. Items are marked **Observed** or **Inferred**. Verify inferred items by opening the sites in a browser before relying on them.

### Griflan Labs (labs.griflan.com)
- Observed: requires WebGPU (shows a loading state and a link to the main site otherwise). A "bird's-eye view" spatial concept with a coordinate readout. About 34 projects grouped into about 17 **industry** buckets. Short project pages: a brief pitch, one proof line, a services list. Images served from a CMS image CDN (DatoCMS). A ticker of client outcomes. Contact form asks for a budget range. Theme color near-black warm (#181616).
- Strengths: overview-first spatial exploration makes a big body of work feel like one world; short pages let visuals carry the story; the outcome ticker is borrowed credibility.
- Weaknesses: hard WebGPU dependency hurts accessibility, SEO and mobile; thin depth about how they think; industry categories describe clients, not capability.

### Jan Decker (deckerj.com, Prague, Group Product Design Lead)
- Observed: three-verb headline stating the whole offer; role line directly beneath; copy-email control always in the header; navigation by argument (Process, Growth, AI, Work, Play, Contact); a demo product labeled as a demo with sample numbers; a pull request shown from design review to merge; growth explained as six plain questions; an explicit stance on AI; work behind a locked section (NDA) with a "ask me for a password" path; a draggable "personal objects" section; open side project link. Showcase site says it is built on Framer with Google Analytics.
- Inferred: his 3D objects (beanie, switch, hand) ship as optimized **WebP images** rendered in Blender and animated in code (from asset names such as `obj/*.webp`), not live WebGL. Key lesson: Cycles-quality renders as flat assets with ordinary web motion cost almost nothing at runtime.
- Strengths: shows judgment through process; personality concentrated in one section and one signature object.
- Weaknesses for this owner: single page about him; hidden work. The owner's work is visual and must be shown.

### Transferable principles
Take: argument-based navigation; render in Blender and ship optimized media, live 3D only where manipulation is the point; honest labeling of demo content; one signature object; always-reachable contact; an optional overview/spatial mode later.
Do not copy: hard dependency on one graphics API; locked work; industry categories; outcome tickers (the owner has no client outcomes to cite); playful clutter as a main feature.

---

## 5. Creative direction: "The Studio Catalog"

One concept: the site is a product studio where everything is an **object** with a specification plate. A render, a web app, an AI agent, a book and a calendar event are all catalogued objects. This unifies the portfolio and the future modules.

- **Light studio backdrop, not dark mode.** Render Blender scenes against the **exact backdrop color** so objects float in the page without boxes.
- **Specification plates** on every entry (type, tools, role, status; for models, polygon count and similar). Use tabular numerals.
- Hairline frames, near-zero corner radius, one restrained accent used for state and focus.
- Spend boldness in one place: the hero object. Everything else stays quiet.

### Interaction budget
| Tier | Technique | Where |
|---|---|---|
| 1 | CSS transitions, scroll-driven CSS, view transitions | Everywhere |
| 1 | Pre-rendered Cycles turntable (draggable frame sequence), short muted video loops | Hero, project heroes, animation work |
| 2 | Live R3F scene | Only on 3D project pages and at most one home feature, lazy-loaded |
| 3 | Bespoke Three.js experiment | Maybe one Lab page, never on the home critical path |

Rejected: live WebGL in the hero; smooth-scroll hijacking; particles; cursor effects. GSAP is now free (including former paid plugins, confirmed December 2026), so licensing is not an objection, but add it only if one scroll-pinned sequence cannot be done well with CSS and Motion.

Signature moments (pick two or three): the draggable hero object; an "object to product" scroll story (wireframe, render, phone-AR, architecture); a model viewer with AR placement where supported.

---

## 6. Visual system

### Current tokens (placeholders, live in `src/app/globals.css`)
- `sweep` #e3e6e8 (page and render backdrop)
- `ink` #11151a (text)
- `graphite` #59616a (secondary text)
- `signal` #0f766e (accent, focus ring)
- `hair` rgb(17 21 26 / 0.16) (borders)

### Type
- Display: **Bricolage Grotesque**. Body: **Geist**. Loaded through `next/font/google`. Two faces, clearly distinct. Verify availability and licensing at build time.

### Avoid (generated-design tells)
Warm cream background with a terracotta accent and high-contrast serif; near-black with acid-green or vermilion accent; broadsheet hairline-column layouts; identical rounded cards with the same soft shadow; ALL-CAPS tracked eyebrows above headings; middle-dot meta strings; "WORD — fragment" labels; arrows appended to links; monospace for small data labels; accenting a single word in a headline; fade-and-slide entrances on every section; hover transitions on every card.

### Quality floor
Responsive to mobile, visible keyboard focus, `prefers-reduced-motion` respected, sufficient contrast, line length under about 80 characters, semantic landmarks, skip link.

### Layout
12-column grid, 8-point spacing. Fixed aspect ratios for media (4:5, 16:9, 4:3) to prevent layout shift. Screenshots shown without device chrome, in the same framed style as renders.

---

## 7. Information architecture

### Sitemap
```
/                          Home
/work                      Unified archive with filter chips
/work/[type]               Type index (e.g. /work/3d)
/work/[type]/[slug]        Project (e.g. /work/3d/food-ar)
/about                     Identity, Experience, evidence-linked Skills
/books                     Books
/books/[slug]
/calendar
/now
/contact
/admin                     Admin portal (private)
```
- Work types at launch: `3d`, `web`, `ai`. Infra/DevOps work lives under `web` unless the owner wants a separate type. Type is an admin field; the route validates against a list in `src/lib/types.ts`.
- `/models` was removed; `/work/3d` is the 3D gallery.
- Slugs use hyphens, auto-generated from the title in admin.
- Each project has **one primary type** (used in the URL) plus optional secondary tags for filtering. If the type changes, store the old path and redirect.
- Each type may use its own page template (3D gets the immersive stage; web gets architecture and screenshot blocks).

### Navigation
Primary: Work, About, Books, Now, Calendar, Contact (current scaffold). Plan: as modules grow, collapse extras into a "More" index so new modules register without redesigning the header. Contact and copy-email are always reachable.

### Preventing "three portfolios in one"
One archive with discipline filters; default order curated to lead with 3D; automatic cross-links between projects, skills, experience and models; skills link to evidence.

### Home order
1. Hero: kinetic masked headline reveal, portrait + interactive draggable 3D rig / turntable switcher, discipline strip, persistent contact.
2. Featured work: one large lead (3D or AR), then two or three more (scroll-linked parallax depth).
3. Object to product (`Model, Place, Ship`): interactive stage explorer with animated visualizers or admin-uploaded media.
4. Skills: dynamic CMS-managed skills with category filters (`All`, `3D`, `Web`, `Infrastructure`, `AI`) and project/experience evidence links.
5. Tools: dynamic CMS-managed tools with category filters (`All`, `3D`, `Web`, `Infrastructure`, `AI`).
6. Live viewer: one featured model, loaded on demand.
7. Builds: compact list of web, AI, infrastructure as spec plates.
8. Now strip: live from admin.
9. Contact: one primary action.
*(Practice section removed from Home per owner direction; Atarion Solutions remains in Experience on `/about`.)*

### Project page blocks (all optional, admin-editable)
Hero media; spec plate (role, tools, status, optional links); context; type-specific blocks (render gallery, turntable, model stage, wireframe vs render, architecture diagram, screenshots, live demo, results only if the owner provides real figures); process; what I would do differently; next project.

### Contact
Decide audience first (clients, employers, or both). Clients: short brief form with project-type picker. Employers: direct email plus CV. No budget field unless the owner wants to filter clients.

---

## 8. Project presentation strategy

| Project | Plan | Needed from owner |
|---|---|---|
| AR food visualization | Lead feature and full case study | Renders, AR demo video, exact contribution, AR tech (native, WebAR or Unity?) |
| AR art thesis | Case study, possible second feature | Captures, thesis context |
| 3D client renders and animation | 3D gallery plus one or two featured | Final renders, turntables, wireframes, client permission |
| RAG mental-health agent | Case study around architecture | Architecture, safeguards, redacted examples |
| Property-dealer CRM | Secondary case study | Client consent, redacted screenshots, role |
| Two event-management sites | Grouped gallery | Live links, screenshots, consent |
| Stock-prediction app | Archive or experiment tier | Honest framing as thesis work |
| Atarion | Experience entry | Public-safe description, co-founder approval |

Cautions: no free-form public chat for the mental-health agent (abuse cost and sensitive subject); use a scripted replay with synthetic questions and say it is student work, not clinical advice. Present the stock app as a thesis without accuracy claims unless documented.

---

## 9. Technical architecture

| Area | Decision |
|---|---|
| Framework | Next.js App Router, TypeScript strict (scaffold pins `next ^15.1`, `react ^19`) |
| CMS and admin | **Payload CMS 3** inside the same Next.js app, Postgres adapter, Local API in server components. Verify the current Payload and Next.js version compatibility before installing |
| Styling | Tailwind v4 with design tokens as CSS variables |
| Motion | CSS first; Motion library for layout and shared transitions; GSAP only if needed |
| Live 3D | **R3F + drei**, lazy-loaded, with capability tiers (below) |
| AR on phones | Optional: load `<model-viewer>` only when a "View in AR" button is tapped. WebXR does not work in iOS Safari, so R3F cannot provide AR there |
| Media | `next/image` (AVIF/WebP), short mp4/webm loops, S3-compatible storage (Cloudflare R2) |
| Analytics | Self-hosted Umami or Plausible |
| Hosting | Docker Compose on a VPS behind Cloudflare (matches owner's DevOps skills, no upload limits). Fallback: Vercel plus managed Postgres plus R2, with direct-to-storage uploads |
| FastAPI | Only where Python is natural: RAG demo backend, calendar/ICS sync, ML demo. Not added just to have a Python service |

Why Payload rather than a custom admin: a generated admin gives auth, uploads, relations, drafts and access control, so launch is not delayed by weeks. The custom engineering effort goes into GLB preview, validation and poster capture. A fully custom FastAPI-plus-Next admin is possible but is the main schedule risk.

### Data model (all editable in admin)
Projects (primary type, secondary tags, status, role, blocks, relations to models, skills, experience); Models (GLB, poster, notes, stats); Media; Experience; Skills (evidence comes from relations); Books; Events; Now (single record); Site settings (socials, availability). Every collection has an optional reusable `links[]` (label, url, kind). Static in code: layouts, animations, templates, design system.

### GLB upload and optimization pipeline
1. Admin uploads `.glb`/`.gltf` directly to storage (not through the server body).
2. A job (Payload jobs queue or small Node worker) runs **glTF-Transform**: dedupe, prune, Meshopt/Draco geometry compression, texture resize and conversion (KTX2/WebP), budget validation.
3. Custom admin component: in-admin viewer and a "capture poster" button.
4. Starting budgets (to tune): typical model under about 5 MB, hard cap about 10 MB, textures 2K maximum.
5. **A poster is required to publish any 3D project**, so a fallback always exists. Turntable frames are optional.
6. Bespoke scenes can be registered in code by key; the admin picks the key. A generic `ModelStage` builds a scene from any GLB with admin-set options (lighting preset, camera angle, auto-rotate).

### Capability tiers and the ribbon (implemented in the scaffold)
- Decide by **capability, not by "is it a phone"**. Tier 0: reduced-motion, data-saver or no WebGL2 (static). Tier 1: coarse pointer with narrow screen, or low memory or few cores (static plus ribbon). Tier 2: full R3F.
- The server always renders the poster; the client swaps in R3F only if the device qualifies. If the WebGL context is lost or the scene errors, fall back to the poster. A GPU-tier library (such as `detect-gpu`) is a planned improvement; `deviceMemory` only works in Chromium and is a hint.
- Ribbon: only on pages with an immersive scene when the visitor got a fallback; dismissible (remember dismissal is **not yet implemented**); has "Load it anyway"; announced politely to screen readers; must not cover the navigation (**the current fixed-position ribbon can overlap the header; fix it**).
- R3F performance rules: `frameloop="demand"` for interaction-only scenes; pixel ratio clamped to about 1 to 2; `PerformanceMonitor` to degrade quality; pause off-screen and in hidden tabs; Meshopt and KTX2 assets; dispose on unmount; one canvas per page.

### `/now` design (must stay light and accessible)
- Server-rendered, cached, no client JavaScript needed to read it; rebuilt only when saved in admin (tag-based revalidation); no polling or live connection.
- One admin "Now" record: working on (linked project or free text), reading (linked book with status "reading"), availability line, optional next public calendar event. Visible "last updated" date.
- Semantic markup, real `<time>` elements, required alt text for covers, fixed image dimensions, no motion needed to understand anything.
- The next-event item uses hourly revalidation so past events drop off.
- A single mobile-friendly "Update Now" admin screen so it does not go stale.
- The home "Now strip" reads from the same cached data.

### Books and Calendar
- Books: owner enters an ISBN; metadata and cover come from the Open Library API; owner adds status, rating, notes.
- Calendar: do not build a scheduling engine. Read-only sync from a calendar feed with a **public/private flag per event** so personal details never leak. Embed an existing tool for booking calls.
- Later: Cmd-K search across all modules.

### Performance and SEO
- Three.js, R3F and model-viewer never load on the home critical path.
- Respect `prefers-reduced-motion` and data-saver settings.
- Targets: Core Web Vitals "good" thresholds (LCP under 2.5 s, INP under 200 ms, CLS under 0.1) on a mid-range phone.
- Per-entry metadata, OG images generated from the poster, structured data, sitemap, on-demand revalidation on publish.

---

## 10. Roadmap

Effort: S small, M medium, L large. Critical path: 4, then 2 and 3, 6, 7, 8.

| # | Phase | Done when |
|---|---|---|
| 1 | Research and reference analysis (S) | Principles agreed. **Done** |
| 2 | Positioning and creative direction (M) | Owner approves concept. **Drafted, awaiting owner confirmation of headline** |
| 3 | Information architecture (S) | Structure agreed. **Done, routes revised** |
| 4 | Content and project preparation (L, usual bottleneck) | Featured set complete. **Blocked on owner assets** |
| 5 | Wireframes and page composition (M) | Layouts approved. **Implemented across all core routes; awaiting owner visual review** |
| 6 | Visual design system (M) | Home and a project page look right. **Implemented ("The Studio Catalog" tokens, spec plates, typography)** |
| 7 | Technical architecture (S to M) | Test entry published end to end. **Implemented (Payload 3.95 + Postgres 17 + Next 16.5 + GLB pipeline + R3F)** |
| 8 | Development (L) | Owner can add a project and GLB unaided. **Core platform complete; awaiting first admin login and real asset upload** |
| 9 | Animation and interactive experiences (M) | Each moment meets the budget. **Turntable, compare slider, on-demand R3F stage, and on-demand AR viewer built** |
| 10 | Responsive optimization (M) | Targets met on a real phone. **Responsive layouts built; real-device CWV audit pending** |
| 11 | SEO, testing, deployment (S to M) | Live, monitored, backed up. **Metadata, OG, JSON-LD, sitemap, robots, Dockerfile, and Docker Compose built; deployment pending** |

Launch scope: Work, About, Contact and the admin, with the 3D pipeline. Books, Now and Calendar can follow, but the schema and routing already allow for them. Optional and later: Cmd-K search, Lab experiments, spatial overview mode.

Biggest risk: scope (creative site plus CMS plus extra modules). Second risk: assets and client permissions arriving late.

---

## 11. What exists in the codebase

Built directly in `E:\hammadali.site` (no extra subdirectory), installed, typechecked (`npm run typecheck`), built (`npm run build`), and verified against local PostgreSQL 17 (`hammadali_site`).

- **Core stack:** Next.js `16.5.1` (App Router, standalone output), React `19.3.1`, Payload CMS `3.95.0` (`@payloadcms/db-postgres`, `@payloadcms/next`, `@payloadcms/richtext-lexical`, `@payloadcms/storage-s3`, `@payloadcms/ui`), Tailwind v4, TypeScript strict.
- **CMS (`src/payload.config.ts`, `src/payload/`):**
  - Collections: `projects` (drafts/versions, 11 case-study blocks, automatic `previousPaths` redirect history, 3D publish guards for poster & 10 MB hard cap), `models` (GLB/glTF uploads, queued glTF-Transform job, custom in-admin `ModelPreviewField` with studio lighting/camera controls and one-click poster capture into `media`), `media` (WebP/OG sizes, required alt), `experience`, `skills` (evidence joins to projects and experience), `books` (Open Library ISBN lookup + automatic cover import), `events` (hourly read-only ICS sync, private by default), `inquiries` (contact form inbox), `users`.
  - Shared optional `links[]` field on collections and Site socials.
  - Globals: `site`, `home`, `now`.
  - Optional S3/R2 direct-to-storage client uploads activated via `S3_BUCKET` env vars; local `uploads/` used in dev.
- **GLB pipeline (`src/lib/gltf.ts`, `src/payload/jobs/optimizeModel.ts`):** glTF-Transform (`dedup`, `prune`, `weld`, `resample`, WebP texture resize/compress to 2K max via `sharp`, Meshopt compression), polygon/texture stats collection, soft (5 MB) / hard (10 MB) budget validation. Verified with a synthetic GLB test.
- **3D & Fallbacks (`src/components/`):**
  - `useCapability.ts` (reduced motion, save-data, WebGL2 + software renderer check, coarse pointer/narrow screen, memory/cores).
  - `Immersive.tsx` (top ribbon portaled into `#ribbon-slot` above header so it never overlaps navigation, persisted dismissal in `sessionStorage`, polite live region, `onDemand` mode for home page, "Load it anyway", optional `ArButton` lazy-loading `@google/model-viewer` only when tapped).
  - `ModelStage.tsx` + `three/SceneCanvas.tsx` + `scenes/index.tsx` (R3F + drei, `frameloop="demand"`, DPR clamped 1–2 with `PerformanceMonitor`, procedural studio `Lightformer` lighting on `#e3e6e8`, `IntersectionObserver` + hidden-tab pausing, context-loss & error boundary fallback to poster, `useGLTF.clear` on unmount).
- **Frontend (`src/app/(frontend)/`, `src/lib/content.ts`):**
  - Payload Local API wrapped in `unstable_cache` with immediate tag-based revalidation on admin save (`revalidateTag`) and hourly revalidation on upcoming calendar events.
  - Header: sticky navigation with live Pakistan real-time clock (`PakistanClock.tsx`, `Asia/Karachi`, PKT) directly after the owner's name, active spring underline, copy-email control, and scroll progress hairline rail.
  - Motion & interactive home components (`motion` library, wrapped in `MotionConfig reducedMotion="user"`): `WatercolorSmudges.tsx` (full-viewport 2D canvas recreating the owner's LinkedIn banner watercolor smudges in cerulean, periwinkle, amber, teal and rose with mouse-wake fluid physics, smudge-to-smudge repulsion/swirl/pigment blending, brush trails, and click-anywhere expanding blooms + ink splatters), `PaintbrushCursor.tsx` (desktop futuristic paintbrush cursor anchored at the bristle tip with velocity tilt, click dip, hover reticle, and live pigment pickup synced via `--brush-pigment`), `HeroSection.tsx` (masked display reveal, portrait with pointer-reactive 3D tilt + coordinates, interactive draggable CSS 3D CAD rig / Cycles turntable switcher), `WorkflowShowcase.tsx` (interactive `Model, Place, Ship` visualizers), `SkillsExplorer.tsx` & `ToolsExplorer.tsx` (dynamic CMS-managed category-filtered grids with spring layout transitions), scroll-linked parallax on `ProjectCard.tsx`, `HairlineRule` & `MaskReveal`.
  - Routes: `/`, `/work`, `/work/[type]`, `/work/[type]/[slug]` (with `generateMetadata`, OG images, `previousPaths` permanent redirects, `CreativeWork` JSON-LD), `/about` (with framed owner portrait), `/books`, `/books/[slug]`, `/now` (zero client JS, real `<time>`, fixed cover dimensions), `/calendar`, `/contact` (Server Action saving to `inquiries`), `not-found.tsx`.
  - Interactive Tier 1 components: `Turntable.tsx` (draggable pre-rendered Cycles frames, keyboard accessible), `BeforeAfter.tsx` (wireframe vs render comparison slider), `CopyEmail.tsx`.
  - Owner portrait uploaded to Payload `media` (linked to `Site.portrait`) and owner-stated Skills (9) & Tools (11) seeded via `src/payload/seed.ts`.
- **SEO & Deployment:** `src/app/sitemap.ts`, `src/app/robots.ts`, `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env.example`.

All prior scaffold gaps are resolved. Remaining manual verification: visual inspection in Chrome (Chrome remote debugging was unavailable during the automated check) and real-device performance testing once real assets are uploaded.

---

## 12. Open questions and missing assets

Strategy: primary audience (clients, employers, both); whether to adopt a more specific headline; personal name versus studio brand on the site.

3D: final renders at the largest size; turntables, animations, wireframe or clay views; source `.blend` files (for re-rendering against the backdrop color); which GLB models are web-ready, their sizes and licenses; client permission for each piece.

Software and AI: for the AR projects, native, WebAR or Unity, and the owner's exact contribution; live URLs, repos, screenshots or screen recordings; RAG agent architecture, safeguards and what can be shown publicly; CRM and event sites: consent and redactions.

Identity and logistics: what can be said publicly about Atarion and whether the co-founder must approve; portrait, bio, CV, social links, preferred contact; domain, and hosting preference (self-hosted VPS or managed); which calendar to sync and what is public; whether book ratings and notes are public; which work types at launch (suggested `3d`, `web`, `ai`).

---

## 13. Status

- Research, positioning, creative direction, information architecture, project strategy, technical architecture and roadmap: **agreed in discussion**.
- Full application platform (Payload CMS 3 + Postgres 17 schema, GLB optimization & admin poster capture pipeline, R3F `ModelStage` & capability fallbacks, all frontend routes & modules, SEO, and Docker Compose): **built, typechecked, production-built, and verified against local Postgres**.
- **Next step:** Owner signs in at `http://localhost:3000/admin` to create the first admin account, enters Site settings (email, bio, socials, headline), uploads first real assets (hero turntable frames, GLB models + poster captures, projects, Atarion experience, skills, books, ICS feed), and reviews visual polish on desktop and phone. Before production deploy, run `npm run migrate:create` and commit the initial Postgres migration.
- Blocked on the owner: items in section 12, especially real 3D/software assets, permissions, and final headline confirmation.

## 14. Decision log

| Date | Decision |
|---|---|
| 2026-12-09 | Positioning: 3D visualizer who builds what he renders; AI as a thread, not a pillar |
| 2026-12-09 | Concept: "The Studio Catalog" (objects with spec plates, light studio backdrop) |
| 2026-12-09 | Payload CMS 3 over a custom admin; FastAPI only where Python is natural |
| 2026-12-10 | Routes changed to `/work/[type]/[slug]`; `/models` removed |
| 2026-12-10 | R3F with capability-based fallbacks and a "Load it anyway" ribbon, instead of device-class detection |
| 2026-12-10 | `/shelf` renamed `/books`; `/now` approved on the condition it stays light and accessible |
| 2026-12-10 | Project root is `E:\hammadali.site` with no subdirectory; delivery via zip because the sandbox cannot write to the owner's drive |
| 2026-12-10 | Palette moved away from cream and vermilion to a cool studio grey with a teal accent, to avoid generic generated-design looks (tokens are placeholders) |
| 2026-12-10 | Upgraded to Next.js 16.5.1 + Payload CMS 3.95.0 (owner confirmed) with local PostgreSQL 17 database `hammadali_site`; pinned `three@~0.183.0` for peer compatibility with `@google/model-viewer@4.4.0` |
| 2026-12-10 | Frontend layout uses `force-dynamic` with `unstable_cache` + tag revalidation so Docker builds cleanly without a live DB while keeping cached reads and instant admin revalidation |
| 2026-12-10 | Owner feedback: added live Pakistan real-time clock (`Asia/Karachi`, PKT) in the header right after the owner's name; integrated owner portrait on Hero & About; removed Practice section from Home; added CMS-managed `Tools` collection and interactive category-filtered `Skills` and `Tools` sections on Home; installed `motion` for full-page choreographed animations, scroll progress rail, parallax media, and interactive `Model, Place, Ship` showcase |
| 2026-12-10 | Owner feedback (banner art style): added interactive watercolor smudge physics canvas (`WatercolorSmudges.tsx` with banner pigment palette, brush wake, smudge-to-smudge interaction/blending, and click-anywhere smudge blooms) and desktop futuristic paintbrush cursor (`PaintbrushCursor.tsx`, overriding earlier no-cursor-effects draft; respects `prefers-reduced-motion` and coarse touch devices, never active in `/admin`) |
| 2026-12-10 | Owner feedback: replaced portrait with higher-resolution photo (`hammad-ali-portrait-hq.jpg`); fixed `next/image` same-origin URL normalization & `remotePatterns`; rebuilt `Model, Place, Ship` as a full-page (`340vh` sticky `100vh`) uniform scroll-driven 3D canvas (`ScrollCubeStage.tsx`) transitioning continuously from 2D plane -> extruded cube -> anchored studio floor -> 360° interactive orbit with Shaded/Wireframe/X-Ray controls; added crisp icons (`StudioIcon.tsx` + `lucide-react`) for all Skills and Tools |
| 2026-12-10 | Owner polish: started `ScrollCubeStage` from intuitive top-down view (`+68°`) with natural left/right drag orbit; scaled down and unified watercolor smudges (ambient & click) across 5 distinct smooth shapes (cloud, striped brush bands, calligraphic ribbon, crescent wash, floral blot); upgraded Skills & Tools cards to top header (`01` left / type right) + full-height tinted left icon bay with larger colored icons |
| 2026-12-10 | Owner polish: added admin-editable `sections` headings, subtitles & closing CTA copy to `Home` global (including `"Bring your next idea off the canvas."`); added hero-grade one-time scroll entrance choreography across Featured Work, Skills, Tools, Now, and Contact (`HomeMotion.tsx`); replaced isolated Contact button with a framed two-column Studio Closing Contact Plate |
| 2026-12-10 | Added distinctive 3D extruded "H" monogram favicon (`src/app/icon.svg` + `src/app/apple-icon.png`) combining the studio ink badge, cerulean-teal 3D extrusion, and warm amber pigment accent |
| 2026-12-10 | Owner feedback: upgraded all Home section headers into explicit, hero-scale numbered chapters (`01 Selected work`, `02 The workflow`, `03 What I know`, `04 The tools`, `05 Right now`, `06 Let's talk`) with crisp artistic display headlines — all editable in Payload Admin under `Home -> Section headings & copy` |
| 2026-12-10 | Temporary launch gate for today's deploy: added `src/proxy.ts` redirecting secondary routes (`/work/*`, `/about`, `/books/*`, `/now`, `/calendar`, `/contact`) to `/work-in-progress` via 307 while keeping `/` and `/admin` live; all built routes remain intact to unlock next session |
