import Image from "next/image";
import type { Media } from "@/payload-types";
import { mediaUrl } from "@/lib/format";

export default function MediaImage({
  media,
  size = "card",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "object-cover",
}: {
  media: Media | null | undefined;
  size?: "thumb" | "card" | "large" | "og";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const src = mediaUrl(media, size);
  if (!media || !src) return null;

  return (
    <Image
      src={src}
      alt={media.alt || ""}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
