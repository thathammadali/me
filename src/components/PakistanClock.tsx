"use client";
import { useEffect, useState } from "react";

function formatPakistanTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Live Pakistan Standard Time (Asia/Karachi) displayed in the header after the owner's name.
 * Uses tabular numerals and hydrates after mount to avoid SSR/client clock mismatch.
 */
export default function PakistanClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatPakistanTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className="inline-flex items-center gap-2 border-l border-hair pl-4 text-xs text-graphite tabular"
      title="Pakistan Standard Time (Asia/Karachi)"
      aria-label={time ? `Pakistan local time ${time} PKT` : "Pakistan local time"}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
      </span>
      <time suppressHydrationWarning>{time ? `${time} PKT` : "PKT"}</time>
    </span>
  );
}
