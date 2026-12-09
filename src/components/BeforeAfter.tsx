"use client";
import Image from "next/image";
import { useState } from "react";

export default function BeforeAfter({
  beforeUrl,
  beforeAlt,
  beforeLabel = "Wireframe",
  afterUrl,
  afterAlt,
  afterLabel = "Render",
}: {
  beforeUrl: string;
  beforeAlt: string;
  beforeLabel?: string;
  afterUrl: string;
  afterAlt: string;
  afterLabel?: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="space-y-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-hair bg-sweep select-none">
        <Image src={afterUrl} alt={afterAlt} fill sizes="(max-width: 768px) 100vw, 80vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={beforeUrl} alt={beforeAlt} fill sizes="(max-width: 768px) 100vw, 80vw" className="object-cover" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-ink"
          style={{ left: `${pos}%` }}
        />
        <span className="pointer-events-none absolute top-3 left-3 border border-hair bg-sweep/90 px-2 py-0.5 text-xs text-ink">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 border border-hair bg-sweep/90 px-2 py-0.5 text-xs text-ink">
          {afterLabel}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="flex items-center justify-between text-xs text-graphite tabular">
        <span>{beforeLabel}</span>
        <span>{pos}%</span>
        <span>{afterLabel}</span>
      </div>
    </div>
  );
}
