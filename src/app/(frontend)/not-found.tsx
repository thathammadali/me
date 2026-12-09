import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-xl py-16">
      <p className="text-sm text-graphite tabular">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">Page not found</h1>
      <p className="mt-4 text-graphite">
        The entry you asked for is not here or has not been published yet.
      </p>
      <div className="mt-8 flex flex-wrap gap-6 text-sm">
        <Link href="/" className="underline underline-offset-4">
          Home
        </Link>
        <Link href="/work" className="underline underline-offset-4">
          Work archive
        </Link>
      </div>
    </section>
  );
}
