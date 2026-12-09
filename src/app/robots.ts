import type { MetadataRoute } from "next";
import { serverUrl } from "@/lib/format";

export default function robots(): MetadataRoute.Robots {
  const base = serverUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
