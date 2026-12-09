"use client";
import { useState } from "react";

export function EmbedDemo({ url, label, note }: { url: string; label: string; note?: string | null }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="plate space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="font-medium text-ink">{label}</p>
          {note ? <p className="mt-1 text-sm text-graphite">{note}</p> : null}
        </div>
        <div className="flex items-center gap-4 text-sm">
          {!loaded ? (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="border border-hair bg-sweep px-3 py-1.5 text-xs font-medium text-ink"
            >
              Load interactive demo
            </button>
          ) : null}
          <a href={url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
            Open in new tab
          </a>
        </div>
      </div>

      {loaded ? (
        <div className="aspect-video w-full border border-hair bg-sweep">
          <iframe src={url} title={label} className="h-full w-full" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms" />
        </div>
      ) : null}
    </div>
  );
}
