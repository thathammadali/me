import type { Metadata } from "next";
import Link from "next/link";
import MediaImage from "@/components/MediaImage";
import { getBooks, getSite } from "@/lib/content";
import { asMedia, formatDate } from "@/lib/format";
import { BOOK_STATUS, type BookStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Books",
  description: "Reading log, catalogued with ISBN metadata.",
};

export default async function BooksPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const activeStatus = status && Object.hasOwn(BOOK_STATUS, status) ? (status as BookStatus) : undefined;
  const [books, site] = await Promise.all([getBooks(activeStatus), getSite()]);
  const showRatings = Boolean(site.books?.showRatings);

  return (
    <>
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">Books</h1>
        <p className="mt-3 text-graphite">Books I am reading or have read, catalogued by ISBN.</p>
      </header>

      <nav aria-label="Filter books by status" className="mt-8 flex flex-wrap gap-3 border-y border-hair py-4 text-sm">
        <Link
          href="/books"
          aria-current={!activeStatus ? "page" : undefined}
          className={!activeStatus ? "border border-ink bg-ink px-3 py-1 font-medium text-sweep" : "border border-hair px-3 py-1 text-ink hover:border-ink"}
        >
          All
        </Link>
        {Object.entries(BOOK_STATUS).map(([k, label]) => (
          <Link
            key={k}
            href={`/books?status=${k}`}
            aria-current={activeStatus === k ? "page" : undefined}
            className={
              activeStatus === k
                ? "border border-ink bg-ink px-3 py-1 font-medium text-sweep"
                : "border border-hair px-3 py-1 text-ink hover:border-ink"
            }
          >
            {label}
          </Link>
        ))}
      </nav>

      {books.length === 0 ? (
        <div className="plate mt-10 max-w-xl text-sm text-graphite">
          No books catalogued yet. Enter an ISBN in Admin under Books to populate metadata and cover automatically.
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => {
            const cover = asMedia(book.cover);
            return (
              <li key={book.id} className="flex flex-col border border-hair">
                <Link
                  href={`/books/${book.slug}`}
                  className="relative block aspect-[2/3] w-full overflow-hidden border-b border-hair bg-sweep"
                >
                  {cover ? (
                    <MediaImage media={cover} size="card" sizes="(max-width: 640px) 100vw, 25vw" />
                  ) : (
                    <div className="grid h-full place-items-center p-4 text-center text-xs text-graphite">{book.title}</div>
                  )}
                </Link>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold leading-snug text-ink">
                      <Link href={`/books/${book.slug}`} className="underline-offset-4 hover:underline">
                        {book.title}
                      </Link>
                    </h2>
                    {book.authors ? <p className="mt-1 text-sm text-graphite">{book.authors}</p> : null}
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-hair pt-3 text-xs text-graphite tabular">
                    <span>{BOOK_STATUS[book.status]}</span>
                    {showRatings && book.rating ? <span>{book.rating} / 5</span> : book.finishedAt ? <time dateTime={book.finishedAt}>{formatDate(book.finishedAt)}</time> : book.year ? <span>{book.year}</span> : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
