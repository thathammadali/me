import Link from "next/link";
import type { Site } from "@/payload-types";
import CopyEmail from "./CopyEmail";

export default function Footer({ site }: { site: Site }) {
  const socials = site.socials ?? [];
  return (
    <footer className="relative z-10 mt-24 border-t border-hair bg-sweep/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-graphite md:flex-row md:items-baseline md:justify-between md:px-10">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <span className="font-display font-medium text-ink">{site.name}</span>
          {site.email ? <CopyEmail email={site.email} /> : null}
          {site.availability ? <span>{site.availability}</span> : null}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          {socials.map((s) => (
            <a
              key={s.id ?? s.url}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel={s.url.startsWith("http") ? "noreferrer noopener" : undefined}
              className="underline-offset-4 hover:text-ink hover:underline"
            >
              {s.label}
            </a>
          ))}
          <Link href="/now" className="underline-offset-4 hover:text-ink hover:underline">
            Now
          </Link>
          <Link href="/contact" className="underline-offset-4 hover:text-ink hover:underline">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
