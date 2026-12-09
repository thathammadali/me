import type { Metadata } from "next";
import { getPublicEvents, getSite } from "@/lib/content";
import { formatEventTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Calendar",
  description: "Public talks, releases and schedule.",
};

export default async function CalendarPage() {
  const [events, site] = await Promise.all([getPublicEvents(), getSite()]);
  const nowMs = Date.now();
  const upcoming = events.filter((e) => new Date(e.end || e.start).getTime() >= nowMs);
  const past = events.filter((e) => new Date(e.end || e.start).getTime() < nowMs).reverse();

  return (
    <div className="max-w-4xl">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">Calendar</h1>
          <p className="mt-3 text-graphite">
            Public events only. Synced read-only from my calendar; everything stays private unless explicitly marked public.
          </p>
        </div>
        {site.bookingUrl ? (
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="border border-ink bg-ink px-4 py-2 text-sm font-medium text-sweep"
          >
            Book a call
          </a>
        ) : null}
      </header>

      <section aria-labelledby="upcoming-heading" className="mt-12 border-t border-hair pt-8">
        <h2 id="upcoming-heading" className="font-display text-xl font-semibold text-ink">
          Upcoming
        </h2>
        {upcoming.length === 0 ? (
          <p className="mt-4 text-sm text-graphite">No upcoming public events right now.</p>
        ) : (
          <ol className="mt-6 divide-y divide-hair border-y border-hair">
            {upcoming.map((ev) => (
              <li key={ev.id} className="grid gap-3 py-5 md:grid-cols-12">
                <time dateTime={ev.start} className="text-sm text-graphite tabular md:col-span-5">
                  {formatEventTime(ev.start, ev.end, ev.allDay)}
                </time>
                <div className="space-y-1 md:col-span-7">
                  <div className="font-medium text-ink">
                    {ev.url ? (
                      <a href={ev.url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                        {ev.title}
                      </a>
                    ) : (
                      ev.title
                    )}
                  </div>
                  {ev.location ? <p className="text-sm text-graphite">{ev.location}</p> : null}
                  {ev.description ? <p className="max-w-prose text-sm text-graphite">{ev.description}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {past.length > 0 ? (
        <section aria-labelledby="past-heading" className="mt-16 border-t border-hair pt-8">
          <h2 id="past-heading" className="font-display text-xl font-semibold text-ink">
            Past
          </h2>
          <ol className="mt-6 divide-y divide-hair border-y border-hair">
            {past.map((ev) => (
              <li key={ev.id} className="grid gap-3 py-4 text-graphite md:grid-cols-12">
                <time dateTime={ev.start} className="text-sm tabular md:col-span-5">
                  {formatEventTime(ev.start, ev.end, ev.allDay)}
                </time>
                <div className="md:col-span-7">
                  <span className="text-sm text-ink">{ev.title}</span>
                  {ev.location ? <span className="ml-3 text-xs">{ev.location}</span> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
