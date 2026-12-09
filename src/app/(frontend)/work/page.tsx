import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/content";
import { WORK_TAGS, WORK_TYPES, type WorkTag } from "@/lib/types";

export const metadata: Metadata = {
  title: "Work",
  description: "3D visualization, augmented reality, web software and AI builds.",
};

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const activeTag = tag && Object.hasOwn(WORK_TAGS, tag) ? (tag as WorkTag) : undefined;
  const projects = await getProjects({ tag: activeTag });

  // Only show secondary tag filters that exist across published work (or the active tag).
  const allProjects = activeTag ? await getProjects() : projects;
  const usedTags = new Set<string>();
  for (const p of allProjects) {
    for (const t of p.tags ?? []) usedTags.add(t);
  }
  const tagEntries = Object.entries(WORK_TAGS).filter(([k]) => usedTags.has(k) || k === activeTag);

  return (
    <>
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">Work</h1>
        <p className="mt-3 text-graphite">
          One catalog across 3D visualization, augmented reality and production software, ordered to lead with 3D.
        </p>
      </header>

      <nav aria-label="Filter by discipline" className="mt-8 flex flex-wrap gap-3 border-y border-hair py-4 text-sm">
        <Link
          href="/work"
          aria-current={!activeTag ? "page" : undefined}
          className="border border-ink bg-ink px-3 py-1 font-medium text-sweep"
        >
          All
        </Link>
        {Object.entries(WORK_TYPES).map(([k, label]) => (
          <Link
            key={k}
            href={`/work/${k}`}
            className="border border-hair px-3 py-1 text-ink hover:border-ink"
          >
            {label}
          </Link>
        ))}
      </nav>

      {tagEntries.length > 0 ? (
        <nav aria-label="Filter by tag" className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="mr-1 text-graphite">Tags:</span>
          {activeTag ? (
            <Link href="/work" className="border border-hair px-2.5 py-1 text-graphite hover:text-ink">
              Clear
            </Link>
          ) : null}
          {tagEntries.map(([k, label]) => (
            <Link
              key={k}
              href={activeTag === k ? "/work" : `/work?tag=${k}`}
              aria-current={activeTag === k ? "true" : undefined}
              className={
                activeTag === k
                  ? "border border-signal bg-signal px-2.5 py-1 text-sweep"
                  : "border border-hair px-2.5 py-1 text-graphite hover:border-ink hover:text-ink"
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      ) : null}

      {projects.length === 0 ? (
        <div className="plate mt-10 max-w-xl text-sm text-graphite">
          No published entries match this filter yet.
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <ProjectCard key={p.id} project={p} priority={idx < 2} />
          ))}
        </div>
      )}
    </>
  );
}
