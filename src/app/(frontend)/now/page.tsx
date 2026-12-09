import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNextPublicEvent, getNow } from "@/lib/content";
import { asMedia, formatDate, formatEventTime, mediaUrl } from "@/lib/format";
import type { Book, Project } from "@/payload-types";

export const metadata: Metadata = {
  title: "Now",
  description: "What I am currently working on, reading and available for.",
};

function asProject(v: unknown): Project | null {
  return v && typeof v === "object" && "slug" in v && "type" in v ? (v as Project) : null;
}

function asBook(v: unknown): Book | null {
  return v && typeof v === "object" && "slug" in v && "status" in v ? (v as Book) : null;
}

/**
 * Intentionally pure server-rendered markup with zero client JavaScript.
 * Cached by tag (`now`), rebuilt on admin save; next event revalidates hourly.
 */
export default async function NowPage() {
  const [now, nextEvent] = await Promise.all([getNow(), getNextPublicEvent()]);
  const project = asProject(now.workingOn);
  const book = asBook(now.reading);
  const cover = asMedia(book?.cover);
  const coverUrl = mediaUrl(cover, "thumb");

  return (
    <article className="max-w-3xl">
      <header className="border-b border-hair pb-6">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">Now</h1>
        {now.updatedAt ? (
          <p className="mt-3 text-sm text-graphite tabular">
            Last updated <time dateTime={now.updatedAt}>{formatDate(now.updatedAt)}</time>
          </p>
        ) : (
          <p className="mt-3 text-sm text-graphite">Updated whenever priorities change.</p>
        )}
      </header>

      <dl className="divide-y divide-hair border-b border-hair">
        <div className="grid gap-3 py-6 sm:grid-cols-12">
          <dt className="text-sm text-graphite sm:col-span-4">Working on</dt>
          <dd className="space-y-2 text-base text-ink sm:col-span-8">
            {project ? (
              <div>
                <Link href={`/work/${project.type}/${project.slug}`} className="font-medium underline underline-offset-4">
                  {project.title}
                </Link>
              </div>
            ) : null}
            {now.workingOnText ? <p className="max-w-prose">{now.workingOnText}</p> : null}
            {!project && !now.workingOnText ? <p className="text-sm text-graphite">Nothing listed yet.</p> : null}
          </dd>
        </div>

        <div className="grid gap-3 py-6 sm:grid-cols-12">
          <dt className="text-sm text-graphite sm:col-span-4">Reading</dt>
          <dd className="sm:col-span-8">
            {book ? (
              <div className="flex items-start gap-4">
                {cover && coverUrl ? (
                  <Image
                    src={coverUrl}
                    alt={cover.alt || `Cover of ${book.title}`}
                    width={64}
                    height={96}
                    className="h-24 w-16 shrink-0 border border-hair object-cover"
                  />
                ) : null}
                <div>
                  <Link href={`/books/${book.slug}`} className="font-medium text-ink underline underline-offset-4">
                    {book.title}
                  </Link>
                  {book.authors ? <p className="mt-1 text-sm text-graphite">{book.authors}</p> : null}
                </div>
              </div>
            ) : (
              <p className="text-sm text-graphite">No book marked as currently reading.</p>
            )}
          </dd>
        </div>

        {now.availability ? (
          <div className="grid gap-3 py-6 sm:grid-cols-12">
            <dt className="text-sm text-graphite sm:col-span-4">Availability</dt>
            <dd className="text-base text-ink sm:col-span-8">{now.availability}</dd>
          </div>
        ) : null}

        {now.showNextEvent && nextEvent ? (
          <div className="grid gap-3 py-6 sm:grid-cols-12">
            <dt className="text-sm text-graphite sm:col-span-4">Next public event</dt>
            <dd className="space-y-1 sm:col-span-8">
              <div className="font-medium text-ink">
                {nextEvent.url ? (
                  <a href={nextEvent.url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                    {nextEvent.title}
                  </a>
                ) : (
                  nextEvent.title
                )}
              </div>
              <time dateTime={nextEvent.start} className="block text-sm text-graphite tabular">
                {formatEventTime(nextEvent.start, nextEvent.end, nextEvent.allDay)}
              </time>
              {nextEvent.location ? <p className="text-sm text-graphite">{nextEvent.location}</p> : null}
            </dd>
          </div>
        ) : null}

        {now.note ? (
          <div className="grid gap-3 py-6 sm:grid-cols-12">
            <dt className="text-sm text-graphite sm:col-span-4">Note</dt>
            <dd className="max-w-prose whitespace-pre-line text-base text-ink sm:col-span-8">{now.note}</dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}
