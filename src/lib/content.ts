import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload, type Where } from "payload";
import type { Book, Event, Experience, Home, Now, Project, Site, Skill, Tool } from "@/payload-types";
import { TAGS } from "@/payload/hooks";
import type { BookStatus, WorkTag, WorkType } from "./types";

async function payloadClient() {
  return getPayload({ config });
}

export const getSite = unstable_cache(
  async (): Promise<Site> => {
    const payload = await payloadClient();
    return payload.findGlobal({ slug: "site", depth: 2 });
  },
  ["global:site"],
  { tags: [TAGS.site] },
);

export const getHome = unstable_cache(
  async (): Promise<Home> => {
    const payload = await payloadClient();
    return payload.findGlobal({ slug: "home", depth: 3 });
  },
  ["global:home"],
  { tags: [TAGS.home, TAGS.projects, TAGS.models] },
);

export const getNow = unstable_cache(
  async (): Promise<Now> => {
    const payload = await payloadClient();
    return payload.findGlobal({ slug: "now", depth: 2 });
  },
  ["global:now"],
  { tags: [TAGS.now, TAGS.projects, TAGS.books] },
);

/**
 * Curated project listing. Default order leads with 3D unless filtered by type,
 * preventing the archive from feeling like three disconnected portfolios.
 */
export const getProjects = unstable_cache(
  async (opts: { type?: WorkType; tag?: WorkTag; featuredOnly?: boolean } = {}): Promise<Project[]> => {
    const payload = await payloadClient();
    const conditions: Where[] = [{ _status: { equals: "published" } }];
    if (opts.type) conditions.push({ type: { equals: opts.type } });
    if (opts.tag) conditions.push({ tags: { contains: opts.tag } });
    if (opts.featuredOnly) conditions.push({ featured: { equals: true } });

    const res = await payload.find({
      collection: "projects",
      where: { and: conditions },
      sort: "order",
      depth: 2,
      limit: 100,
    });

    if (opts.type) return res.docs;
    // Curated default: 3D first, then web, then AI, preserving admin order within each group.
    const rank: Record<WorkType, number> = { "3d": 0, web: 1, ai: 2 };
    return [...res.docs].sort((a, b) => {
      if (rank[a.type] !== rank[b.type]) return rank[a.type] - rank[b.type];
      return (a.order ?? 100) - (b.order ?? 100);
    });
  },
  ["collection:projects"],
  { tags: [TAGS.projects, TAGS.models] },
);

export const getProject = unstable_cache(
  async (type: WorkType, slug: string): Promise<Project | null> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "projects",
      where: {
        and: [{ _status: { equals: "published" } }, { type: { equals: type } }, { slug: { equals: slug } }],
      },
      depth: 3,
      limit: 1,
    });
    return res.docs[0] ?? null;
  },
  ["collection:project:single"],
  { tags: [TAGS.projects, TAGS.models, TAGS.skills, TAGS.experience] },
);

export const findProjectRedirect = unstable_cache(
  async (oldPath: string): Promise<string | null> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "projects",
      where: {
        and: [{ _status: { equals: "published" } }, { "previousPaths.path": { equals: oldPath } }],
      },
      depth: 0,
      limit: 1,
    });
    const doc = res.docs[0];
    return doc ? `/work/${doc.type}/${doc.slug}` : null;
  },
  ["collection:project:redirect"],
  { tags: [TAGS.projects] },
);

export const getExperience = unstable_cache(
  async (): Promise<Experience[]> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "experience",
      sort: "order",
      depth: 2,
      limit: 50,
    });
    return res.docs;
  },
  ["collection:experience"],
  { tags: [TAGS.experience, TAGS.projects, TAGS.skills] },
);

export const getSkills = unstable_cache(
  async (): Promise<Skill[]> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "skills",
      sort: "order",
      depth: 2,
      limit: 100,
    });
    return res.docs;
  },
  ["collection:skills"],
  { tags: [TAGS.skills, TAGS.projects, TAGS.experience] },
);

export const getTools = unstable_cache(
  async (): Promise<Tool[]> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "tools",
      sort: "order",
      depth: 0,
      limit: 100,
    });
    return res.docs;
  },
  ["collection:tools"],
  { tags: [TAGS.tools] },
);

export const getBooks = unstable_cache(
  async (status?: BookStatus): Promise<Book[]> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "books",
      where: status ? { status: { equals: status } } : undefined,
      sort: "-finishedAt",
      depth: 2,
      limit: 200,
    });
    return res.docs;
  },
  ["collection:books"],
  { tags: [TAGS.books] },
);

export const getBook = unstable_cache(
  async (slug: string): Promise<Book | null> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "books",
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    });
    return res.docs[0] ?? null;
  },
  ["collection:book:single"],
  { tags: [TAGS.books] },
);

export const getPublicEvents = unstable_cache(
  async (): Promise<Event[]> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "events",
      where: { visibility: { equals: "public" } },
      sort: "start",
      depth: 0,
      limit: 200,
    });
    return res.docs;
  },
  ["collection:events:public"],
  { tags: [TAGS.events], revalidate: 3600 },
);

/** Next upcoming public event. Revalidated hourly so past events drop off automatically. */
export const getNextPublicEvent = unstable_cache(
  async (): Promise<Event | null> => {
    const payload = await payloadClient();
    const res = await payload.find({
      collection: "events",
      where: {
        and: [{ visibility: { equals: "public" } }, { start: { greater_than_equal: new Date().toISOString() } }],
      },
      sort: "start",
      depth: 0,
      limit: 1,
    });
    return res.docs[0] ?? null;
  },
  ["collection:events:next"],
  { tags: [TAGS.events, TAGS.now], revalidate: 3600 },
);
