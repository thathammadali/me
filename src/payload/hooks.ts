import type { Access, CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import { revalidateTag } from "next/cache";

/** Cache tags used by the content layer (src/lib/content.ts). */
export const TAGS = {
  projects: "projects",
  models: "models",
  media: "media",
  experience: "experience",
  skills: "skills",
  tools: "tools",
  books: "books",
  events: "events",
  now: "now",
  site: "site",
  home: "home",
} as const;

/** Expire cache tags immediately. Safe to call outside a Next request (jobs, scripts). */
export function expire(...tags: string[]) {
  for (const tag of tags) {
    try {
      revalidateTag(tag, { expire: 0 });
    } catch {
      // No Next.js request context (CLI, job runner before server start). Nothing is cached there.
    }
  }
}

export const revalidateCollection =
  (...tags: string[]): CollectionAfterChangeHook =>
  ({ doc, context }) => {
    if (!context?.disableRevalidate) expire(...tags);
    return doc;
  };

export const revalidateOnDelete =
  (...tags: string[]): CollectionAfterDeleteHook =>
  ({ doc }) => {
    expire(...tags);
    return doc;
  };

export const revalidateGlobal =
  (...tags: string[]): GlobalAfterChangeHook =>
  ({ doc }) => {
    expire(...tags);
    return doc;
  };

export const authenticated: Access = ({ req }) => Boolean(req.user);
export const anyone: Access = () => true;
/** Visitors see published documents; signed-in editors see drafts too. */
export const publishedOrAuthenticated: Access = ({ req }) =>
  req.user ? true : { _status: { equals: "published" } };
