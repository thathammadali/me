import type { Media, Model } from "@/payload-types";

export function asMedia(value: unknown): Media | null {
  if (value && typeof value === "object" && "url" in value) return value as Media;
  return null;
}

export function asModel(value: unknown): Model | null {
  if (value && typeof value === "object" && "filename" in value) return value as Model;
  return null;
}

export function mediaUrl(media: Media | null | undefined, size?: "thumb" | "card" | "large" | "og"): string | null {
  if (!media) return null;
  const raw = (size && media.sizes?.[size]?.url) || media.url || null;
  if (!raw) return null;
  // Normalize same-origin Payload media URLs to relative paths so next/image serves them locally without loopback HTTP.
  const origin = serverUrl();
  if (raw.startsWith(`${origin}/`)) return raw.slice(origin.length);
  return raw;
}

export function formatMonthYear(value?: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(d);
}

export function formatDate(value?: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(d);
}

export function formatEventTime(start?: string | null, end?: string | null, allDay?: boolean | null): string {
  if (!start) return "";
  const s = new Date(start);
  if (Number.isNaN(s.getTime())) return "";
  const datePart = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(s);
  if (allDay) return datePart;
  const timeFmt = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false });
  if (end) {
    const e = new Date(end);
    if (!Number.isNaN(e.getTime())) {
      const sameDay = s.toDateString() === e.toDateString();
      if (sameDay) return `${datePart}, ${timeFmt.format(s)}–${timeFmt.format(e)}`;
    }
  }
  return `${datePart}, ${timeFmt.format(s)}`;
}

export function formatBytes(bytes?: number | null): string {
  if (!bytes || !Number.isFinite(bytes)) return "";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function aspectClass(aspect?: string | null): string {
  switch (aspect) {
    case "4/5":
      return "aspect-[4/5]";
    case "16/9":
      return "aspect-video";
    case "1/1":
      return "aspect-square";
    default:
      return "aspect-[4/3]";
  }
}

export function serverUrl(): string {
  return (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000").replace(/\/$/, "");
}
