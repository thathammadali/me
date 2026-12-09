import type { Metadata } from "next";
import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work in progress",
  description: "This section is currently being prepared in the studio.",
  robots: { index: false, follow: true },
};

const SECTION_NAMES: Record<string, string> = {
  work: "Work archive",
  about: "About & experience",
  books: "Books catalog",
  now: "Now",
  calendar: "Calendar",
  contact: "Contact",
};

export default async function WorkInProgressPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const [{ from }, site] = await Promise.all([searchParams, getSite()]);
  const sectionName = from && Object.hasOwn(SECTION_NAMES, from) ? SECTION_NAMES[from] : null;
  const socials = site.socials ?? [];

  return (
    <section className="flex min-h-[68vh] items-center justify-center py-10">
      <div className="w-full max-w-2xl border border-hair bg-sweep/80 p-8 backdrop-blur-md md:p-14">
        <div className="inline-flex items-center gap-2.5 border border-ink/25 bg-sweep/90 px-3 py-1 text-xs tabular">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="font-medium text-ink">Work in progress</span>
          {sectionName ? (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-hair" />
              <span className="text-graphite">{sectionName}</span>
            </>
          ) : null}
        </div>

        <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl">
          {sectionName ? `${sectionName} is on the studio bench.` : "This page is on the studio bench."}
        </h1>

        <p className="mt-4 max-w-lg text-base text-graphite">
          I am actively putting the finishing touches and real project assets into this section. Check back soon, or explore the main studio overview in the meantime.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-hair pt-6 text-sm">
          <Link
            href="/"
            className="border border-ink bg-ink px-5 py-2.5 font-medium text-sweep transition-colors duration-200 hover:border-signal hover:bg-signal"
          >
            Back to home
          </Link>
          {site.email ? <CopyEmail email={site.email} className="text-ink" /> : null}
          {socials.map((s) => (
            <a
              key={s.id ?? s.url}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel={s.url.startsWith("http") ? "noreferrer noopener" : undefined}
              className="text-graphite underline underline-offset-4 hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
