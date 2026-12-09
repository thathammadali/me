"use client";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { STUDIO_EASE, StudioTiltFrame } from "@/components/motion/Primitives";
import SpecPlate, { type SpecRow } from "@/components/SpecPlate";
import Turntable, { type TurntableFrame } from "@/components/Turntable";

function InteractiveCadRig() {
  const [rot, setRot] = useState({ x: -22, y: 34 });
  const [dragging, setDragging] = useState(false);
  const last = useRef({ x: 0, y: 0 });

  return (
    <div
      role="img"
      aria-label="Interactive draggable wireframe cube"
      onPointerDown={(e) => {
        setDragging(true);
        last.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        const dx = e.clientX - last.current.x;
        const dy = e.clientY - last.current.y;
        last.current = { x: e.clientX, y: e.clientY };
        setRot((r) => ({ x: Math.max(-75, Math.min(75, r.x - dy * 0.45)), y: r.y + dx * 0.55 }));
      }}
      onPointerUp={(e) => {
        setDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => setDragging(false)}
      className={`relative grid aspect-square w-full select-none place-items-center overflow-hidden border border-hair bg-sweep ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(17 21 26 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgb(17 21 26 / 0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Pure CSS 3D draggable isometric studio cube (zero WebGL cost) */}
      <div style={{ perspective: 900 }} className="relative h-44 w-44">
        <motion.div
          animate={{ rotateX: rot.x, rotateY: rot.y }}
          transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {[
            { t: "translateZ(88px)", label: "FRONT" },
            { t: "rotateY(180deg) translateZ(88px)", label: "BACK" },
            { t: "rotateY(90deg) translateZ(88px)", label: "RIGHT" },
            { t: "rotateY(-90deg) translateZ(88px)", label: "LEFT" },
            { t: "rotateX(90deg) translateZ(88px)", label: "TOP" },
            { t: "rotateX(-90deg) translateZ(88px)", label: "BASE" },
          ].map((face) => (
            <div
              key={face.label}
              style={{ transform: face.t }}
              className="absolute inset-0 grid place-items-center border border-ink/55 bg-sweep/45 text-[11px] tracking-wider text-graphite backdrop-blur-[1px]"
            >
              <span className="border border-hair bg-sweep/85 px-1.5 py-0.5">{face.label}</span>
            </div>
          ))}
          {/* Inner accent core */}
          <div
            style={{ transform: "translateZ(0px)" }}
            className="absolute inset-10 border border-signal/70 bg-signal/10"
          />
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between text-xs text-graphite tabular">
        <span className="border border-hair bg-sweep/90 px-2 py-0.5">Drag to orbit geometry</span>
        <span className="border border-hair bg-sweep/90 px-2 py-0.5">
          {Math.round(rot.x)}° / {Math.round(((rot.y % 360) + 360) % 360)}°
        </span>
      </div>
    </div>
  );
}

export type HeroSectionProps = {
  headline: string;
  roleLine?: string | null;
  availability?: string | null;
  portraitUrl?: string | null;
  portraitAlt?: string | null;
  heroFrames: TurntableFrame[];
  heroPosterUrl?: string | null;
  heroPosterAlt?: string | null;
  heroLabel?: string | null;
  heroSpecs: SpecRow[];
};

const DISCIPLINES = [
  { id: "3d", num: "01", title: "Model", detail: "Blender visualization, lighting & animation", href: "/work/3d" },
  { id: "ar", num: "02", title: "Place", detail: "Optimized GLB & augmented reality", href: "/work/3d?tag=ar" },
  { id: "web", num: "03", title: "Ship", detail: "Next.js, FastAPI, Docker & RAG", href: "/work/web" },
] as const;

export default function HeroSection({
  headline,
  roleLine,
  availability,
  portraitUrl,
  portraitAlt,
  heroFrames,
  heroPosterUrl,
  heroPosterAlt,
  heroLabel,
  heroSpecs,
}: HeroSectionProps) {
  const hasTurntable = heroFrames.length > 0;
  const hasPortrait = Boolean(portraitUrl);
  const [view, setView] = useState<"portrait" | "object">(hasTurntable ? "object" : hasPortrait ? "portrait" : "object");

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  // Split headline into visual phrases for staggered architectural reveal
  const words = headline.split(" ");
  const mid = Math.ceil(words.length / 2);
  const lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")].filter(Boolean);

  return (
    <section ref={sectionRef} className="grid items-end gap-10 pb-16 md:min-h-[76vh] md:grid-cols-12">
      <div className="space-y-8 md:col-span-7">
        <div className="space-y-5">
          <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-7xl">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%", opacity: 0.001 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.06 + i * 0.12, ease: STUDIO_EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {roleLine ? (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: STUDIO_EASE }}
              className="max-w-xl text-base text-graphite sm:text-lg"
            >
              {roleLine}
            </motion.p>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center gap-6 pt-1 text-sm"
          >
            <Link
              href="/work"
              className="border border-ink bg-ink px-5 py-2.5 font-medium text-sweep transition-colors duration-200 hover:bg-signal hover:border-signal"
            >
              View work
            </Link>
            <Link href="/contact" className="underline underline-offset-4 hover:text-signal">
              Start a conversation
            </Link>
            {availability ? <span className="text-graphite">{availability}</span> : null}
          </motion.div>
        </div>

        {/* Interactive three-stage narrative strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: STUDIO_EASE }}
          className="grid gap-3 border-t border-hair pt-6 sm:grid-cols-3"
        >
          {DISCIPLINES.map((d) => (
            <Link
              key={d.id}
              href={d.href}
              className="group border border-hair p-3.5 transition-colors duration-200 hover:border-ink"
            >
              <div className="flex items-baseline justify-between text-xs tabular">
                <span className="font-display text-sm font-semibold text-ink group-hover:text-signal">{d.title}</span>
                <span className="text-graphite">{d.num}</span>
              </div>
              <p className="mt-1.5 text-xs text-graphite">{d.detail}</p>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Right studio showcase: Portrait + Interactive 3D Object / Turntable switcher */}
      <motion.div
        style={{ y: stageY }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.16, ease: STUDIO_EASE }}
        className="space-y-3 md:col-span-5"
      >
        <div className="flex items-center justify-between border border-hair px-3 py-2 text-xs">
          <span className="font-medium text-ink">
            {view === "portrait" ? "Hammad Ali" : heroLabel || "Interactive studio rig"}
          </span>
          <div className="flex items-center gap-1" role="tablist" aria-label="Hero stage mode">
            {hasPortrait ? (
              <button
                type="button"
                role="tab"
                aria-selected={view === "portrait"}
                onClick={() => setView("portrait")}
                className={`relative px-2.5 py-1 ${view === "portrait" ? "text-sweep" : "text-graphite hover:text-ink"}`}
              >
                {view === "portrait" ? (
                  <motion.span
                    layoutId="hero-stage-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-ink"
                  />
                ) : null}
                <span className="relative z-10">Portrait</span>
              </button>
            ) : null}
            <button
              type="button"
              role="tab"
              aria-selected={view === "object"}
              onClick={() => setView("object")}
              className={`relative px-2.5 py-1 ${view === "object" ? "text-sweep" : "text-graphite hover:text-ink"}`}
            >
              {view === "object" ? (
                <motion.span
                  layoutId="hero-stage-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 bg-ink"
                />
              ) : null}
              <span className="relative z-10">{hasTurntable ? "Turntable" : "3D Rig"}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "portrait" && portraitUrl ? (
            <motion.div
              key="portrait"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: STUDIO_EASE }}
            >
              <StudioTiltFrame showCoords className="aspect-square w-full">
                <div className="relative h-full w-full overflow-hidden border border-hair bg-sweep">
                  <Image
                    src={portraitUrl}
                    alt={portraitAlt || "Portrait of Hammad Ali"}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    priority
                    className="object-cover object-top"
                  />
                  {/* Hairline studio corner reticles */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-ink/50" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-ink/50" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-ink/50" />
                  <div className="pointer-events-none absolute bottom-3 left-3 border border-hair bg-sweep/92 px-2.5 py-1 text-xs text-ink tabular">
                    Pakistan (UTC+5)
                  </div>
                </div>
              </StudioTiltFrame>
            </motion.div>
          ) : (
            <motion.div
              key="object"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: STUDIO_EASE }}
            >
              {hasTurntable ? (
                <Turntable frames={heroFrames} label={heroLabel || "Signature studio object"} aspectClass="aspect-square" priority />
              ) : heroPosterUrl ? (
                <StudioTiltFrame showCoords className="aspect-square w-full">
                  <div className="relative h-full w-full overflow-hidden border border-hair bg-sweep">
                    <Image
                      src={heroPosterUrl}
                      alt={heroPosterAlt || heroLabel || "Signature object"}
                      fill
                      sizes="(max-width: 768px) 100vw, 42vw"
                      priority
                      className="object-contain"
                    />
                  </div>
                </StudioTiltFrame>
              ) : (
                <InteractiveCadRig />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {heroLabel || heroSpecs.length > 0 ? (
          <SpecPlate title={heroLabel || undefined} rows={heroSpecs} />
        ) : null}
      </motion.div>
    </section>
  );
}
