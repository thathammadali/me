import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import Footer from "@/components/Footer";
import { MotionShell } from "@/components/motion/MotionShell";
import Nav from "@/components/Nav";
import PaintbrushCursor from "@/components/PaintbrushCursor";
import WatercolorSmudges from "@/components/WatercolorSmudges";
import { getSite } from "@/lib/content";
import { asMedia, mediaUrl, serverUrl } from "@/lib/format";
import "./globals.css";

export const dynamic = "force-dynamic";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const base = serverUrl();
  const og = asMedia(site.ogImage);
  const ogUrl = mediaUrl(og, "og");
  const name = site.name || "Hammad Ali";
  const description = site.metaDescription || site.roleLine || "3D product visualization and the software that ships it.";

  return {
    metadataBase: new URL(base),
    title: { default: name, template: `%s | ${name}` },
    description,
    openGraph: {
      type: "website",
      siteName: name,
      title: name,
      description,
      images: ogUrl ? [{ url: ogUrl, width: 1200, height: 630, alt: og?.alt || name }] : undefined,
    },
    twitter: {
      card: ogUrl ? "summary_large_image" : "summary",
      title: name,
      description,
      images: ogUrl ? [ogUrl] : undefined,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-sweep text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-ink focus:bg-sweep focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <WatercolorSmudges />
        <PaintbrushCursor />
        {/* Top ribbon slot for Immersive fallbacks: sits in document flow above the header so it never covers nav. */}
        <div id="ribbon-slot" className="relative z-50" />
        <MotionShell>
          <Nav name={site.name || "Hammad Ali"} email={site.email} />
          <main id="main" className="relative z-10 mx-auto max-w-7xl px-6 pt-10 pb-16 md:px-10">
            {children}
          </main>
          <Footer site={site} />
        </MotionShell>
      </body>
    </html>
  );
}
