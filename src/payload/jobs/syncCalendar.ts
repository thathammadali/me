import type { TaskConfig } from "payload";
import ical, { type VEvent } from "node-ical";
import { expire, TAGS } from "../hooks";

type Occurrence = { uid: string; title: string; start: Date; end?: Date; allDay: boolean; location?: string };

const DAY = 86_400_000;

/** Read-only, one-way sync from an ICS feed. New events are private; visibility is never overwritten. */
export const syncCalendarTask: TaskConfig<{ input: Record<string, never>; output: { imported: number; removed: number } }> = {
  slug: "syncCalendar",
  label: "Sync calendar feed",
  retries: 1,
  inputSchema: [],
  outputSchema: [
    { name: "imported", type: "number" },
    { name: "removed", type: "number" },
  ],
  schedule: [{ cron: "0 * * * *", queue: "calendar" }],
  handler: async ({ req }) => {
    const { payload } = req;
    const site = await payload.findGlobal({ slug: "site", depth: 0, req });
    const url = site.calendarFeedUrl?.trim();
    if (!url) return { output: { imported: 0, removed: 0 } };

    const text = await (await fetch(url, { signal: AbortSignal.timeout(20_000) })).text();
    const parsed = await ical.async.parseICS(text);
    const from = new Date(Date.now() - 30 * DAY);
    const to = new Date(Date.now() + 365 * DAY);
    const items: Occurrence[] = [];

    for (const entry of Object.values(parsed)) {
      if (!entry || entry.type !== "VEVENT") continue;
      const ev = entry as VEvent;
      const title = typeof ev.summary === "string" ? ev.summary : (ev.summary as { val?: string } | undefined)?.val ?? "Untitled";
      const allDay = (ev.datetype as string | undefined) === "date";
      const location = typeof ev.location === "string" ? ev.location : undefined;
      const duration = ev.end ? ev.end.getTime() - ev.start.getTime() : 0;
      if (ev.rrule) {
        for (const start of ev.rrule.between(from, to, true)) {
          items.push({ uid: `${ev.uid}:${start.toISOString()}`, title, start, end: duration ? new Date(start.getTime() + duration) : undefined, allDay, location });
        }
      } else if (ev.start >= from && ev.start <= to) {
        items.push({ uid: ev.uid, title, start: ev.start, end: ev.end, allDay, location });
      }
    }

    let imported = 0;
    const seen = new Set<string>();
    for (const item of items) {
      seen.add(item.uid);
      const data = {
        title: item.title,
        start: item.start.toISOString(),
        end: item.end?.toISOString(),
        allDay: item.allDay,
        location: item.location,
      };
      const existing = await payload.find({ collection: "events", where: { uid: { equals: item.uid } }, limit: 1, depth: 0, req });
      if (existing.docs[0]) {
        await payload.update({ collection: "events", id: existing.docs[0].id, data, context: { disableRevalidate: true }, req });
      } else {
        await payload.create({
          collection: "events",
          data: { ...data, uid: item.uid, source: "feed", visibility: "private" },
          context: { disableRevalidate: true },
          req,
        });
        imported++;
      }
    }

    // Remove upcoming feed events that disappeared from the feed (cancelled or moved).
    const stale = await payload.find({
      collection: "events",
      where: { and: [{ source: { equals: "feed" } }, { start: { greater_than: new Date().toISOString() } }] },
      limit: 1000,
      depth: 0,
      req,
    });
    let removed = 0;
    for (const doc of stale.docs) {
      if (doc.uid && !seen.has(doc.uid)) {
        await payload.delete({ collection: "events", id: doc.id, context: { disableRevalidate: true }, req });
        removed++;
      }
    }
    expire(TAGS.events, TAGS.now);
    return { output: { imported, removed } };
  },
};
