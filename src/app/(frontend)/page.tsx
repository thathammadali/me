import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import { ClosingContactPlate, RevealBlock, SectionIntro } from "@/components/home/HomeMotion";
import SkillsExplorer, { type SkillItem } from "@/components/home/SkillsExplorer";
import ToolsExplorer, { type ToolItem } from "@/components/home/ToolsExplorer";
import WorkflowShowcase, { type WorkflowStep } from "@/components/home/WorkflowShowcase";
import Immersive from "@/components/Immersive";
import MediaImage from "@/components/MediaImage";
import ProjectCard from "@/components/ProjectCard";
import SpecPlate from "@/components/SpecPlate";
import { getHome, getNextPublicEvent, getNow, getProjects, getSite, getSkills, getTools } from "@/lib/content";
import { asMedia, asModel, formatBytes, formatDate, formatEventTime, mediaUrl, serverUrl } from "@/lib/format";
import { PROJECT_STATUS, SKILL_GROUPS, WORK_TYPES } from "@/lib/types";
import type { Book, Experience, Project } from "@/payload-types";

const STAGE_LABELS: Record<string, string> = {
  model: "Model",
  place: "Place",
  ship: "Ship",
  architecture: "Architecture",
};

function asProject(v: unknown): Project | null {
  return v && typeof v === "object" && "slug" in v && "type" in v ? (v as Project) : null;
}

function asBook(v: unknown): Book | null {
  return v && typeof v === "object" && "slug" in v && "status" in v ? (v as Book) : null;
}

function asExperience(v: unknown): Experience | null {
  return v && typeof v === "object" && "organization" in v ? (v as Experience) : null;
}

export default async function Home() {
  const [site, home, now, allProjects, skills, tools, nextEvent] = await Promise.all([
    getSite(),
    getHome(),
    getNow(),
    getProjects(),
    getSkills(),
    getTools(),
    getNextPublicEvent(),
  ]);

  const sections = home.sections;

  // Portrait & Hero signature object
  const portrait = asMedia(site.portrait);
  const portraitUrl = mediaUrl(portrait, "large") ?? "/images/hammad-ali-portrait.jpg";
  const cv = asMedia(site.cv);
  const cvUrl = mediaUrl(cv);

  const heroFrames = (home.hero?.frames ?? [])
    .map(asMedia)
    .map((m) => {
      const url = mediaUrl(m, "large");
      return m && url ? { url, alt: m.alt || home.hero?.label || "Signature object" } : null;
    })
    .filter((f): f is { url: string; alt: string } => Boolean(f));
  const heroPoster = asMedia(home.hero?.poster);
  const heroSpecs = (home.hero?.specs ?? []).map((s) => ({ label: s.label, value: s.value }));

  // Featured work
  const curatedFeatured = (home.featured ?? []).map(asProject).filter((p): p is Project => Boolean(p && p._status === "published"));
  const fallbackFeatured = allProjects.filter((p) => p.featured);
  const featured = (curatedFeatured.length ? curatedFeatured : fallbackFeatured.length ? fallbackFeatured : allProjects).slice(0, 4);
  const [leadProject, ...secondaryFeatured] = featured;

  // Object to product story steps
  const storyProject = asProject(home.story?.project);
  const customSteps = home.story?.steps ?? [];
  const workflowSteps: WorkflowStep[] =
    customSteps.length > 0
      ? customSteps.map((s, idx) => {
          const m = asMedia(s.media);
          return {
            id: s.id ?? `step-${idx}`,
            stage: s.stage,
            label: STAGE_LABELS[s.stage] ?? s.stage,
            text: s.text,
            mediaUrl: mediaUrl(m, "large"),
            mediaAlt: m?.alt,
          };
        })
      : [
          {
            id: "default-model",
            stage: "model",
            label: "Model",
            text: "Blender product modeling, studio lighting, materials and turntable rendering against a matched studio sweep.",
          },
          {
            id: "default-place",
            stage: "place",
            label: "Place",
            text: "glTF-Transform compression, Meshopt optimization and product-in-context augmented reality.",
          },
          {
            id: "default-ship",
            stage: "ship",
            label: "Ship",
            text: "Next.js, FastAPI, databases, RAG integration and Docker deployment built all the way to production.",
          },
        ];

  // Live viewer model (never auto-loaded on home; loads only when clicked)
  const viewerModel = asModel(home.viewer);
  const viewerPoster = asMedia(viewerModel?.poster);

  // Builds list
  const curatedBuilds = (home.builds ?? []).map(asProject).filter((p): p is Project => Boolean(p && p._status === "published"));
  const builds = (curatedBuilds.length ? curatedBuilds : allProjects.filter((p) => p.type === "web" || p.type === "ai")).slice(0, 6);

  // Map Skills & Tools for interactive explorers
  const skillItems: SkillItem[] = skills.map((s) => {
    const projectEvidence = (s.projects?.docs ?? [])
      .map(asProject)
      .filter((p): p is Project => Boolean(p && p._status === "published"))
      .map((p) => ({ label: p.title, href: `/work/${p.type}/${p.slug}` }));
    const expEvidence = (s.experience?.docs ?? [])
      .map(asExperience)
      .filter((e): e is Experience => Boolean(e))
      .map((e) => ({ label: e.organization, href: "/about#experience" }));
    return {
      id: s.id,
      slug: s.slug,
      name: s.name,
      group: s.group,
      groupLabel: SKILL_GROUPS[s.group],
      description: s.description,
      evidence: [...projectEvidence, ...expEvidence],
    };
  });

  const toolItems: ToolItem[] = tools.map((t) => ({
    id: t.id,
    name: t.name,
    category: t.category,
    categoryLabel: SKILL_GROUPS[t.category],
    purpose: t.purpose,
    links: t.links,
  }));

  // Now strip data
  const workingOnProject = asProject(now.workingOn);
  const readingBook = asBook(now.reading);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name || "Hammad Ali",
    url: serverUrl(),
    image: portraitUrl.startsWith("http") ? portraitUrl : `${serverUrl()}${portraitUrl}`,
    description: site.roleLine || undefined,
    email: site.email ? `mailto:${site.email}` : undefined,
    sameAs: (site.socials ?? []).map((s) => s.url).filter((u) => u.startsWith("http")),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

      {/* 1. Interactive choreographed Hero with portrait & draggable studio object */}
      <HeroSection
        headline={site.headline || "I model products, then build the software that ships them."}
        roleLine={site.roleLine}
        availability={site.availability}
        portraitUrl={portraitUrl}
        portraitAlt={portrait?.alt || "Portrait of Hammad Ali"}
        heroFrames={heroFrames}
        heroPosterUrl={mediaUrl(heroPoster, "large")}
        heroPosterAlt={heroPoster?.alt}
        heroLabel={home.hero?.label}
        heroSpecs={heroSpecs}
      />

      {/* 2. Featured work */}
      <section aria-labelledby="featured-heading" className="mt-8">
        <SectionIntro
          id="featured-heading"
          index="01"
          label={sections?.featuredLabel || "Selected work"}
          heading={sections?.featuredHeading || "Work shaped in 3D, shipped in production."}
          subtitle={
            sections?.featuredSubtitle ||
            "A curated look at the 3D visuals, AR experiences and production software I have delivered."
          }
          action={
            <Link href="/work" className="text-sm text-graphite underline-offset-4 hover:text-ink hover:underline">
              Explore full archive
            </Link>
          }
        />

        {leadProject ? (
          <div className="mt-8 space-y-6">
            <RevealBlock>
              <ProjectCard project={leadProject} lead priority={heroFrames.length === 0 && !heroPoster} />
            </RevealBlock>
            {secondaryFeatured.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">
                {secondaryFeatured.map((p, idx) => (
                  <RevealBlock key={p.id} delay={idx * 0.08}>
                    <ProjectCard project={p} />
                  </RevealBlock>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <RevealBlock className="mt-8">
            <div className="plate max-w-xl text-sm text-graphite">
              No published projects yet. Add and publish projects in the admin portal at{" "}
              <Link href="/admin" className="text-ink underline underline-offset-4">
                /admin
              </Link>
              .
            </div>
          </RevealBlock>
        )}
      </section>

      {/* 3. Full-page scroll-driven 3D showcase: Model, Place, Ship */}
      <WorkflowShowcase
        index="02"
        label={sections?.workflowLabel || "The workflow"}
        heading={sections?.workflowHeading || "How a flat plane becomes a live product."}
        intro={home.story?.intro || "Scroll through one continuous transformation from Blender mesh to anchored AR space and shipped interactive product."}
        steps={workflowSteps}
        storyProject={storyProject ? { title: storyProject.title, href: `/work/${storyProject.type}/${storyProject.slug}` } : null}
      />

      {/* 4. Interactive Skills section (CMS-managed, one-time hero-grade cascade) */}
      <SkillsExplorer
        skills={skillItems}
        index="03"
        label={sections?.skillsLabel || "What I know"}
        heading={sections?.skillsHeading || "What I know, from 3D topology to production systems."}
        subtitle={
          sections?.skillsSubtitle ||
          "Capabilities across 3D visualization, augmented reality, full-stack engineering and applied AI — each backed by real work."
        }
      />

      {/* 5. Interactive Tools section (CMS-managed, one-time hero-grade cascade) */}
      <ToolsExplorer
        tools={toolItems}
        index="04"
        label={sections?.toolsLabel || "The tools"}
        heading={sections?.toolsHeading || "The tools I sculpt, render, and ship with."}
        subtitle={
          sections?.toolsSubtitle ||
          "The modeling suites, rendering pipelines, web frameworks and containers I reach for daily."
        }
      />

      {/* 6. Live viewer: one featured model, loaded strictly on demand */}
      {viewerModel?.url ? (
        <section aria-labelledby="viewer-heading" className="mt-24">
          <SectionIntro
            id="viewer-heading"
            heading="Inspect a live 3D model"
            subtitle="Loaded only when you ask for it, so the rest of the page stays fast."
          />
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <RevealBlock className="md:col-span-4">
              <SpecPlate
                title={viewerModel.title}
                rows={[
                  { label: "File", value: formatBytes(viewerModel.filesize) },
                  { label: "Triangles", value: viewerModel.stats?.triangles?.toLocaleString() },
                  {
                    label: "Textures",
                    value: viewerModel.stats?.textures
                      ? `${viewerModel.stats.textures} (max ${viewerModel.stats.maxTextureSize}px)`
                      : null,
                  },
                  { label: "Notes", value: viewerModel.notes },
                ]}
                links={viewerModel.links}
              />
            </RevealBlock>

            <RevealBlock delay={0.1} className="md:col-span-8">
              <Immersive
                src={viewerModel.url}
                label={viewerModel.title}
                posterUrl={mediaUrl(viewerPoster, "large") ?? undefined}
                onDemand
                enableAR
                fallback={
                  viewerPoster ? (
                    <div className="relative h-full w-full">
                      <MediaImage media={viewerPoster} size="large" sizes="(max-width: 768px) 100vw, 65vw" className="object-contain" />
                    </div>
                  ) : (
                    <div className="grid h-full place-items-center p-6 text-sm text-graphite">
                      Capture a studio poster for {viewerModel.title} in Admin.
                    </div>
                  )
                }
              />
            </RevealBlock>
          </div>
        </section>
      ) : null}

      {/* 7. Builds: compact list of web, AI, infrastructure as spec plates */}
      {builds.length > 0 ? (
        <section aria-labelledby="builds-heading" className="mt-24">
          <SectionIntro
            id="builds-heading"
            heading="Software and AI builds"
            subtitle="Production web applications, backend systems and applied AI architecture."
            action={
              <div className="flex gap-5 text-sm text-graphite">
                <Link href="/work/web" className="underline-offset-4 hover:text-ink hover:underline">
                  Web
                </Link>
                <Link href="/work/ai" className="underline-offset-4 hover:text-ink hover:underline">
                  AI
                </Link>
              </div>
            }
          />

          <ul className="mt-8 divide-y divide-hair border-y border-hair">
            {builds.map((p, idx) => (
              <li key={p.id}>
                <RevealBlock delay={idx * 0.05} className="grid gap-3 py-4 md:grid-cols-12 md:items-baseline">
                  <div className="md:col-span-4">
                    <Link href={`/work/${p.type}/${p.slug}`} className="font-display text-lg font-medium text-ink underline-offset-4 hover:underline">
                      {p.title}
                    </Link>
                  </div>
                  <p className="text-sm text-graphite md:col-span-5">{p.summary}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-graphite tabular md:col-span-3 md:justify-end">
                    <span>{WORK_TYPES[p.type]}</span>
                    {p.status ? <span>{PROJECT_STATUS[p.status]}</span> : null}
                    {p.year ? <span>{p.year}</span> : null}
                  </div>
                </RevealBlock>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* 8. Now strip */}
      <section aria-labelledby="now-heading" className="mt-24">
        <SectionIntro
          id="now-heading"
          index="05"
          label={sections?.nowLabel || "Right now"}
          heading={sections?.nowHeading || "What I am building and reading right now."}
          action={
            <Link href="/now" className="text-sm text-graphite underline-offset-4 hover:text-ink hover:underline">
              Full now page
            </Link>
          }
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <RevealBlock delay={0}>
            <div className="plate h-full">
              <div className="text-xs text-graphite">Working on</div>
              <div className="mt-2 text-sm text-ink">
                {workingOnProject ? (
                  <Link href={`/work/${workingOnProject.type}/${workingOnProject.slug}`} className="underline underline-offset-4">
                    {workingOnProject.title}
                  </Link>
                ) : now.workingOnText ? (
                  now.workingOnText
                ) : (
                  <span className="text-graphite">Update in Admin under Now.</span>
                )}
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <div className="plate h-full">
              <div className="text-xs text-graphite">Reading</div>
              <div className="mt-2 text-sm text-ink">
                {readingBook ? (
                  <Link href={`/books/${readingBook.slug}`} className="underline underline-offset-4">
                    {readingBook.title}
                  </Link>
                ) : (
                  <span className="text-graphite">No current book selected.</span>
                )}
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.16}>
            <div className="plate h-full">
              <div className="text-xs text-graphite">{now.showNextEvent && nextEvent ? "Next public event" : "Updated"}</div>
              <div className="mt-2 text-sm text-ink tabular">
                {now.showNextEvent && nextEvent ? (
                  <>
                    <div>{nextEvent.title}</div>
                    <time dateTime={nextEvent.start} className="mt-1 block text-xs text-graphite">
                      {formatEventTime(nextEvent.start, nextEvent.end, nextEvent.allDay)}
                    </time>
                  </>
                ) : now.updatedAt ? (
                  <time dateTime={now.updatedAt}>{formatDate(now.updatedAt)}</time>
                ) : (
                  <span className="text-graphite">Not set yet.</span>
                )}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 9. Cohesive Studio Closing Contact Plate (editable from Admin under Home -> Section headings & copy) */}
      <ClosingContactPlate
        index="06"
        label={sections?.contactLabel || "Let's talk"}
        heading={sections?.contactHeading || "Let's talk. Bring your next product off the canvas."}
        note={
          sections?.contactNote ||
          site.contactIntro ||
          "Have a 3D product to visualize, an AR experience to prototype, or software to ship? Tell me what you are making."
        }
        buttonLabel={sections?.contactButtonLabel || "Start a project"}
        email={site.email}
        availability={site.availability}
        bookingUrl={site.bookingUrl}
        cvUrl={cvUrl}
      />
    </>
  );
}
