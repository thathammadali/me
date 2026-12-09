import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { SerializedEditorState } from "lexical";
import MediaImage from "@/components/MediaImage";
import RichText from "@/components/RichText";
import SpecPlate from "@/components/SpecPlate";
import { getBook, getSite } from "@/lib/content";
import { asMedia, formatDate } from "@/lib/format";
import { BOOK_STATUS } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return {};
  return {
    title: book.title,
    description: book.authors ? `${book.title} by ${book.authors}` : book.title,
  };
}

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [book, site] = await Promise.all([getBook(slug), getSite()]);
  if (!book) notFound();

  const cover = asMedia(book.cover);
  const showRatings = Boolean(site.books?.showRatings);
  const showNotes = Boolean(site.books?.showNotes);

  return (
    <article>
      <nav aria-label="Breadcrumb" className="text-sm text-graphite">
        <Link href="/books" className="underline-offset-4 hover:text-ink hover:underline">
          Books
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <div className="relative aspect-[2/3] w-full overflow-hidden border border-hair bg-sweep">
            {cover ? (
              <MediaImage media={cover} size="large" sizes="(max-width: 768px) 100vw, 33vw" priority />
            ) : (
              <div className="grid h-full place-items-center p-6 text-center text-sm text-graphite">{book.title}</div>
            )}
          </div>
        </div>

        <div className="space-y-8 md:col-span-8">
          <header>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">{book.title}</h1>
            {book.subtitle ? <p className="mt-2 text-lg text-graphite">{book.subtitle}</p> : null}
          </header>

          <SpecPlate
            title="Catalogue entry"
            rows={[
              { label: "Authors", value: book.authors },
              { label: "Published", value: book.year ? String(book.year) : null },
              { label: "ISBN", value: book.isbn },
              { label: "Status", value: BOOK_STATUS[book.status] },
              { label: "Started", value: book.startedAt ? <time dateTime={book.startedAt}>{formatDate(book.startedAt)}</time> : null },
              { label: "Finished", value: book.finishedAt ? <time dateTime={book.finishedAt}>{formatDate(book.finishedAt)}</time> : null },
              { label: "Rating", value: showRatings && book.rating ? `${book.rating} / 5` : null },
            ]}
            links={book.links}
          />

          {showNotes && book.notes ? (
            <section className="border-t border-hair pt-8">
              <h2 className="font-display text-xl font-semibold text-ink">Notes</h2>
              <div className="mt-4">
                <RichText data={book.notes as SerializedEditorState} />
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  );
}
