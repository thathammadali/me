import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/content";
import { isWorkType, WORK_TAGS, WORK_TYPES, type WorkTag } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  if (!isWorkType(type)) return { title: "Work" };
  return {
    title: `${WORK_TYPES[type]} work`,
    description: `Published ${WORK_TYPES[type]} entries.`,
  };
}

export default async function TypeIndex({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ tag?: string }>;
}) {
  const { type } = await params;
  if (!isWorkType(type)) notFound();

  const { tag } = await searchParams;
  const activeTag = tag && Object.hasOwn(WORK_TAGS, tag) ? (tag as WorkTag) : undefined;
  const projects = await getProjects({ type, tag: activeTag });

  const allInType = activeTag ? await getProjects({ type }) : projects;
  const usedTags = new Set<string>();
  for (const p of allInType) {
    for (const t of p.tags ?? []) usedTags.add(t);
  }
  const tagEntries = Object.entries(WORK_TAGS).filter(([k]) => usedTags.has(k) || k === activeTag);

  return (
    <>
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          {WORK_TYPES[type]} work
        </h1>
      </header>

      <nav aria-label="Filter by discipline" className="mt-8 flex flex-wrap gap-3 border-y border-hair py-4 text-sm">
        <Link href="/work" className="border border-hair px-3 py-1 text-ink hover:border-ink">
          All
        </Link>
        {Object.entries(WORK_TYPES).map(([k, label]) => (
          <Link
            key={k}
            href={`/work/${k}`}
            aria-current={k === type ? "page" : undefined}
            className={
              k === type
                ? "border border-ink bg-ink px-3 py-1 font-medium text-sweep"
                : "border border-hair px-3 py-1 text-ink hover:border-ink"
            }
          >
            {label}
          </Link>
        ))}
      </nav>

      {tagEntries.length > 0 ? (
        <nav aria-label="Filter by tag" className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="mr-1 text-graphite">Tags:</span>
          {activeTag ? (
            <Link href={`/work/${type}`} className="border border-hair px-2.5 py-1 text-graphite hover:text-ink">
              Clear
            </Link>
          ) : null}
          {tagEntries.map(([k, label]) => (
            <Link
              key={k}
              href={activeTag === k ? `/work/${type}` : `/work/${type}?tag=${k}`}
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
        <div className="plate mt-10 max-w-xl text-sm text-graphite">Nothing published under {WORK_TYPES[type]} yet.</div>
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
