"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type TurntableFrame = {
  url: string;
  alt: string;
};

/**
 * Tier 1 signature interaction: draggable pre-rendered Cycles turntable.
 * Zero WebGL cost. Supports pointer drag and keyboard left/right arrows.
 */
export default function Turntable({
  frames,
  label,
  aspectClass = "aspect-square",
  priority = false,
}: {
  frames: TurntableFrame[];
  label: string;
  aspectClass?: string;
  priority?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const startIndex = useRef(0);
  const preloaded = useRef(false);

  const count = frames.length;

  const preloadAll = useCallback(() => {
    if (preloaded.current || count <= 1) return;
    preloaded.current = true;
    for (let i = 1; i < count; i++) {
      const img = new window.Image();
      img.src = frames[i].url;
    }
  }, [count, frames]);

  useEffect(() => {
    if (count <= 1) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    const id = window.setTimeout(preloadAll, 1200);
    return () => window.clearTimeout(id);
  }, [count, preloadAll]);

  const step = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      setIndex((curr) => (((curr + delta) % count) + count) % count);
    },
    [count],
  );

  if (count === 0) return null;
  const active = frames[index] ?? frames[0];

  return (
    <div
      role="slider"
      tabIndex={count > 1 ? 0 : undefined}
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={index + 1}
      aria-valuetext={`Frame ${index + 1} of ${count}`}
      onPointerDown={(e) => {
        if (count <= 1) return;
        preloadAll();
        setDragging(true);
        startX.current = e.clientX;
        startIndex.current = index;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging || count <= 1) return;
        const dx = e.clientX - startX.current;
        const sensitivity = Math.max(8, Math.round(360 / count));
        const delta = Math.round(dx / sensitivity);
        setIndex((((startIndex.current + delta) % count) + count) % count);
      }}
      onPointerUp={(e) => {
        if (!dragging) return;
        setDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        }
      }}
      className={`relative ${aspectClass} w-full select-none overflow-hidden border border-hair bg-sweep ${
        count > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
    >
      <Image
        src={active.url}
        alt={active.alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        priority={priority}
        draggable={false}
        className="pointer-events-none object-contain"
      />
      {count > 1 ? (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between text-xs text-graphite tabular">
          <span className="border border-hair bg-sweep/90 px-2 py-0.5">Drag to rotate</span>
          <span className="border border-hair bg-sweep/90 px-2 py-0.5">
            {index + 1} / {count}
          </span>
        </div>
      ) : null}
    </div>
  );
}
