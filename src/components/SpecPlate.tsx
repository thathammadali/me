import type { ReactNode } from "react";

export type SpecRow = {
  label: string;
  value: ReactNode;
};

/**
 * Specification plate: the visual anchor of "The Studio Catalog".
 * Hairline frame, tabular numerals, plain Geist typography.
 */
export default function SpecPlate({
  title,
  rows,
  links,
  className = "",
}: {
  title?: string;
  rows: SpecRow[];
  links?: { label: string; url: string; id?: string | null }[] | null;
  className?: string;
}) {
  const visibleRows = rows.filter((r) => r.value !== null && r.value !== undefined && r.value !== "");

  return (
    <div className={`plate ${className}`}>
      {title ? <div className="border-b border-hair pb-3 font-display text-sm font-semibold text-ink">{title}</div> : null}
      <dl className="divide-y divide-hair text-sm">
        {visibleRows.map((row) => (
          <div key={row.label} className="grid grid-cols-[minmax(6rem,8.5rem)_1fr] gap-4 py-2.5 first:pt-2 last:pb-0">
            <dt className="text-graphite">{row.label}</dt>
            <dd className="text-ink">{row.value}</dd>
          </div>
        ))}
        {links && links.length > 0 ? (
          <div className="grid grid-cols-[minmax(6rem,8.5rem)_1fr] gap-4 py-2.5 last:pb-0">
            <dt className="text-graphite">Links</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1">
              {links.map((l) => (
                <a
                  key={l.id ?? l.url}
                  href={l.url}
                  target={l.url.startsWith("http") ? "_blank" : undefined}
                  rel={l.url.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="text-ink underline decoration-hair underline-offset-4 hover:decoration-ink"
                >
                  {l.label}
                </a>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}
