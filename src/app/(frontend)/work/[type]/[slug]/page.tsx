import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Immersive from "@/components/Immersive";
import MediaImage from "@/components/MediaImage";
import ProjectBlocks from "@/components/ProjectBlocks";
import SpecPlate, { type SpecRow } from "@/components/SpecPlate";
import { findProjectRedirect, getProject, getProjects, getSite } from "@/lib/content";
import { asMedia, asModel, formatBytes, mediaUrl, serverUrl } from "@/lib/format";
import { isWorkType, PROJECT_STATUS, WORK_TAGS, WORK_TYPES } from "@/lib/types";
import type { Experience, Skill } from "@/payload-types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}): Promise<Metadata> {
  const { type, slug } = await params;
  if (!isWorkType(type)) return {};
  const project = await getProject(type, slug);
  if (!project) return {};

  const model = asModel(project.model);
  const poster = asMedia(project.hero) ?? asMedia(model?.poster);
  const ogUrl = mediaUrl(poster, "og") ?? mediaUrl(poster, "large");
  const title = project.metaTitle || project.title;
  const description = project.metaDescription || project.summary;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: ogUrl ? [{ url: ogUrl, width: 1200, height: 630, alt: poster?.alt || project.title }] : undefined,
    },
    twitter: {
      card: ogUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: ogUrl ? [ogUrl] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug } = await params;
  if (!isWorkType(type)) notFound();

  const project = await getProject(type, slug);
  if (!project) {
    const moved = await findProjectRedirect(`/work/${type}/${slug}`);
    if (moved) permanentRedirect(moved);
    notFound();
  }

  const [allProjects, site] = await Promise.all([getProjects(), getSite()]);
  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects.length > 1 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  const model = asModel(project.model);
  const heroImage = asMedia(project.hero) ?? asMedia(model?.poster);
  const heroVideo = asMedia(project.heroVideo);
  const posterUrl = mediaUrl(heroImage, "large") ?? undefined;

  const skills = (project.skills ?? []).filter((s): s is Skill => typeof s === "object" && s !== null && "slug" in s);
  const experiences = (project.experience ?? []).filter(
    (e): e is Experience => typeof e === "object" && e !== null && "organization" in e,
  );

  const specRows: SpecRow[] = [
    {
      label: "Discipline",
      value: (
        <Link href={`/work/${project.type}`} className="underline underline-offset-4">
          {WORK_TYPES[project.type]}
        </Link>
      ),
    },
    { label: "Role", value: project.role },
    { label: "Status", value: project.status ? PROJECT_STATUS[project.status] : null },
    { label: "Year", value: project.year ? String(project.year) : null },
    { label: "Tools", value: project.tools?.length ? project.tools.join(", ") : null },
    {
      label: "Tags",
      value: project.tags?.length ? project.tags.map((t) => WORK_TAGS[t]).join(", ") : null,
    },
    ...(project.specs ?? []).map((s) => ({ label: s.label, value: s.value })),
  ];

  if (model) {
    if (model.stats?.triangles) {
      specRows.push({ label: "Geometry", value: `${model.stats.triangles.toLocaleString()} triangles` });
    }
    if (model.filesize) {
      specRows.push({ label: "GLB size", value: formatBytes(model.filesize) });
    }
  }

  if (skills.length > 0) {
    specRows.push({
      label: "Skills",
      value: (
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {skills.map((s) => (
            <Link key={s.id} href={`/about#skill-${s.slug}`} className="underline decoration-hair underline-offset-4 hover:decoration-ink">
              {s.name}
            </Link>
          ))}
        </span>
      ),
    });
  }

  if (experiences.length > 0) {
    specRows.push({
      label: "Context",
      value: (
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {experiences.map((e) => (
            <Link key={e.id} href="/about#experience" className="underline decoration-hair underline-offset-4 hover:decoration-ink">
              {e.organization}
            </Link>
          ))}
        </span>
      ),
    });
  }

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${serverUrl()}/work/${project.type}/${project.slug}`,
    image: posterUrl ? (posterUrl.startsWith("http") ? posterUrl : `${serverUrl()}${posterUrl}`) : undefined,
    author: { "@type": "Person", name: site.name || "Hammad Ali" },
    datePublished: project.year ? `${project.year}-01-01` : undefined,
  };

  const staticFallback = heroImage ? (
    <div className="relative h-full w-full">
      <MediaImage
        media={heroImage}
        size="large"
        sizes="(max-width: 768px) 100vw, 90vw"
        priority
        className={project.type === "3d" ? "object-contain" : "object-cover"}
      />
    </div>
  ) : (
    <div className="grid h-full place-items-center p-6 text-sm text-graphite">Poster image pending.</div>
  );

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-graphite">
        <Link href="/work" className="underline-offset-4 hover:text-ink hover:underline">
          Work
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <Link href={`/work/${project.type}`} className="underline-offset-4 hover:text-ink hover:underline">
          {WORK_TYPES[project.type]}
        </Link>
      </nav>

      <header className="mt-6 grid gap-8 md:grid-cols-12 md:items-start">
        <div className="md:col-span-7">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ink md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-prose text-base text-graphite md:text-lg">{project.summary}</p>
        </div>

        <div className="md:col-span-5">
          <SpecPlate title="Specification" rows={specRows} links={project.links} />
        </div>
      </header>

      {/* Type-specific hero stage */}
      <div className="mt-10">
        {project.type === "3d" && model?.url ? (
          <Immersive
            src={model.url}
            label={project.title}
            posterUrl={posterUrl}
            sceneKey={project.stage?.sceneKey}
            lighting={project.stage?.lighting}
            camera={project.stage?.camera}
            autoRotate={project.stage?.autoRotate}
            enableAR={Boolean(project.enableAR)}
            aspectClass="aspect-[4/3] md:aspect-[16/10]"
            fallback={staticFallback}
          />
        ) : heroVideo?.url ? (
          <div className="relative aspect-video w-full overflow-hidden border border-hair bg-sweep">
            <video
              src={heroVideo.url}
              poster={posterUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-hair bg-sweep">
            {staticFallback}
          </div>
        )}
      </div>

      {/* Admin-editable story blocks */}
      <ProjectBlocks blocks={project.layout} />

      {/* Next project */}
      {nextProject ? (
        <nav aria-label="Next project" className="mt-20 border-t border-hair pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="text-sm text-graphite">Next project</span>
            <Link
              href={`/work/${nextProject.type}/${nextProject.slug}`}
              className="font-display text-2xl font-semibold text-ink underline-offset-4 hover:underline md:text-3xl"
            >
              {nextProject.title}
            </Link>
          </div>
        </nav>
      ) : null}
    </article>
  );
}
