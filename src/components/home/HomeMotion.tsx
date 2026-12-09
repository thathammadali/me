"use client";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import CopyEmail from "@/components/CopyEmail";
import { HairlineRule, STUDIO_EASE } from "@/components/motion/Primitives";

function splitDisplayLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 4) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")].filter(Boolean);
}

/**
 * Hero-grade one-time section intro: observes the outer untransformed container
 * with `useInView` (so masked inner lines are NEVER missed by IntersectionObserver)
 * and renders a bold hero-scale kinetic heading.
 */
export function SectionIntro({
  id,
  index,
  label,
  heading,
  subtitle,
  action,
}: {
  id: string;
  index?: string;
  label?: string | null;
  heading: string;
  subtitle?: string | null;
  action?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const lines = splitDisplayLines(heading);

  return (
    <div ref={ref}>
      <HairlineRule />
      <div className="flex flex-wrap items-end justify-between gap-6 pt-14">
        <div className="max-w-4xl">
          {index || label ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, ease: STUDIO_EASE }}
              className="mb-4 inline-flex items-center gap-2.5 border border-ink/25 bg-sweep/90 px-3 py-1 text-xs tabular backdrop-blur-sm"
            >
              {index ? <span className="font-semibold text-signal">{index}</span> : null}
              {index && label ? <span aria-hidden="true" className="h-3 w-px bg-hair" /> : null}
              {label ? <span className="font-medium text-ink">{label}</span> : null}
            </motion.div>
          ) : null}

          <h2
            id={id}
            className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                  transition={{ duration: 0.72, delay: 0.05 + i * 0.1, ease: STUDIO_EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.22, ease: STUDIO_EASE }}
              className="mt-4 max-w-2xl text-base text-graphite sm:text-lg"
            >
              {subtitle}
            </motion.p>
          ) : null}
        </div>

        {action ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.55, delay: 0.24, ease: STUDIO_EASE }}
          >
            {action}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

/** One-time staggered reveal wrapper for cards, plates, and list items. */
export function RevealBlock({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        transition={{ duration: 0.62, delay, ease: STUDIO_EASE }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Cohesive Studio Closing Contact Plate: replaces an isolated button with a framed,
 * balanced two-column closing panel driven by admin-editable headline and copy.
 */
export function ClosingContactPlate({
  index = "06",
  label = "Let's talk",
  heading,
  note,
  buttonLabel,
  email,
  availability,
  bookingUrl,
  cvUrl,
}: {
  index?: string;
  label?: string | null;
  heading: string;
  note: string;
  buttonLabel: string;
  email?: string | null;
  availability?: string | null;
  bookingUrl?: string | null;
  cvUrl?: string | null;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const lines = splitDisplayLines(heading);

  return (
    <section ref={ref} aria-labelledby="contact-heading" className="mt-24">
      <HairlineRule />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.68, ease: STUDIO_EASE }}
        className="mt-14 overflow-hidden border border-hair bg-sweep/78 backdrop-blur-md"
      >
        <div className="grid md:grid-cols-12">
          {/* Left editorial statement */}
          <div className="flex flex-col justify-between gap-6 border-b border-hair p-8 md:col-span-7 md:border-r md:border-b-0 md:p-12">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                {index || label ? (
                  <div className="inline-flex items-center gap-2.5 border border-ink/25 bg-sweep/90 px-3 py-1 text-xs tabular backdrop-blur-sm">
                    {index ? <span className="font-semibold text-signal">{index}</span> : null}
                    {index && label ? <span aria-hidden="true" className="h-3 w-px bg-hair" /> : null}
                    {label ? <span className="font-medium text-ink">{label}</span> : null}
                  </div>
                ) : null}
                {availability ? (
                  <div className="inline-flex items-center gap-2 border border-hair bg-sweep/90 px-3 py-1 text-xs text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    <span>{availability}</span>
                  </div>
                ) : null}
              </div>

              <h2
                id="contact-heading"
                className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-6xl"
              >
                {lines.map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      initial={{ y: "105%", opacity: 0 }}
                      animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                      transition={{ duration: 0.72, delay: 0.08 + i * 0.1, ease: STUDIO_EASE }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.6, delay: 0.24, ease: STUDIO_EASE }}
                className="max-w-lg text-base leading-relaxed text-graphite"
              >
                {note}
              </motion.p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-graphite">
              <span>3D product visualization</span>
              <span>Augmented reality</span>
              <span>Full-stack web & AI</span>
            </div>
          </div>

          {/* Right structured action column */}
          <div className="flex flex-col justify-between gap-6 p-8 md:col-span-5 md:p-12">
            <div className="space-y-4">
              <div className="text-xs text-graphite">Direct path</div>
              <Link
                href="/contact"
                className="flex w-full items-center justify-between border border-ink bg-ink px-6 py-4 font-display text-base font-medium text-sweep transition-colors duration-200 hover:border-signal hover:bg-signal"
              >
                <span>{buttonLabel}</span>
                <span className="text-xs opacity-80">Brief form</span>
              </Link>

              {bookingUrl ? (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex w-full items-center justify-between border border-hair bg-sweep/90 px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink"
                >
                  <span>Book a call</span>
                  <span className="text-xs text-graphite">Schedule</span>
                </a>
              ) : null}
            </div>

            <div className="space-y-3 border-t border-hair pt-5 text-sm">
              {email ? (
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs text-graphite">Email</span>
                  <CopyEmail email={email} className="text-ink" />
                </div>
              ) : null}
              <div className="flex flex-wrap items-baseline justify-between gap-4 text-xs">
                <Link href="/about" className="text-graphite underline underline-offset-4 hover:text-ink">
                  Experience & background
                </Link>
                {cvUrl ? (
                  <a href={cvUrl} target="_blank" rel="noreferrer noopener" className="text-graphite underline underline-offset-4 hover:text-ink">
                    Download CV
                  </a>
                ) : (
                  <Link href="/work" className="text-graphite underline underline-offset-4 hover:text-ink">
                    Browse all work
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
