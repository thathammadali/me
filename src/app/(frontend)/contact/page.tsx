import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import SpecPlate from "@/components/SpecPlate";
import { getSite } from "@/lib/content";
import { asMedia, mediaUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact",
  description: "Direct email, CV and project brief form.",
};

export default async function ContactPage() {
  const site = await getSite();
  const cv = asMedia(site.cv);
  const cvUrl = mediaUrl(cv);

  return (
    <div className="grid gap-12 md:grid-cols-12 md:items-start">
      <div className="space-y-8 md:col-span-7">
        <header>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">Contact</h1>
          <p className="mt-3 max-w-prose text-graphite">
            {site.contactIntro || "Tell me what you are making. I reply to every message."}
          </p>
        </header>
        <ContactForm />
      </div>

      <aside className="space-y-6 md:col-span-5">
        <SpecPlate
          title="Direct"
          rows={[
            { label: "Email", value: site.email ? <CopyEmail email={site.email} className="text-ink" /> : "Set in Admin under Site settings" },
            { label: "Availability", value: site.availability },
            {
              label: "Call",
              value: site.bookingUrl ? (
                <a href={site.bookingUrl} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                  Book a time
                </a>
              ) : null,
            },
            {
              label: "CV",
              value: cvUrl ? (
                <a href={cvUrl} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                  Download PDF
                </a>
              ) : null,
            },
          ]}
          links={site.socials}
        />
      </aside>
    </div>
  );
}
