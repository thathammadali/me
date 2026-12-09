"use client";
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { STUDIO_EASE } from "@/components/motion/Primitives";
import ScrollCubeStage, { type RenderStyle, type TelemetrySnapshot } from "./ScrollCubeStage";

export type WorkflowStep = {
  id: string;
  stage: string;
  label: string;
  text: string;
  mediaUrl?: string | null;
  mediaAlt?: string | null;
};

const PHASE_META = [
  { num: "01", label: "Model", targetFraction: 0.22 },
  { num: "02", label: "Place", targetFraction: 0.56 },
  { num: "03", label: "Ship", targetFraction: 0.92 },
] as const;

export default function WorkflowShowcase({
  index = "02",
  label = "The workflow",
  heading = "How a flat plane becomes a live product.",
  intro,
  steps,
  storyProject,
}: {
  index?: string;
  label?: string;
  heading?: string;
  intro: string;
  steps: WorkflowStep[];
  storyProject?: { title: string; href: string } | null;
}) {
  const trackRef = useRef<HTMLElement | null>(null);
  const inView = useInView(trackRef, { once: true, amount: "some" });
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 95, damping: 24, mass: 0.35 });
  const barScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>({
    phase: 0,
    extrusion: 0,
    floor: 0,
    elevation: 0.58,
    yawDeg: 26,
    pitchDeg: 68,
    interactive: false,
  });

  const [renderStyle, setRenderStyle] = useState<RenderStyle>("shaded");
  const [autoSpin, setAutoSpin] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [resetNonce, setResetNonce] = useState(0);

  const jumpToPhase = useCallback((targetFraction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + scrollable * targetFraction, behavior: "smooth" });
  }, []);

  const currentStep = steps[telemetry.phase] ?? steps[0];
  const currentMeta = PHASE_META[telemetry.phase];

  const words = heading.trim().split(/\s+/);
  const mid = Math.ceil(words.length / 2);
  const headingLines = words.length <= 4 ? [heading] : [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];

  return (
    <section
      ref={trackRef}
      aria-labelledby="story-heading"
      className="relative left-1/2 mt-24 h-[340vh] w-screen -translate-x-1/2"
    >
      {/* Unified full-viewport sticky stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden border-y border-hair bg-sweep/75 backdrop-blur-[2px]">
        {/* Full-bleed 3D canvas */}
        <div className="absolute inset-0">
          <ScrollCubeStage
            progress={smoothProgress}
            renderStyle={renderStyle}
            autoSpin={autoSpin}
            zoom={zoom}
            resetNonce={resetNonce}
            onTelemetry={setTelemetry}
          />
        </div>

        {/* Floating editorial HUD */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-20 pb-7 md:px-10 md:pt-24 md:pb-9">
          {/* Top row: chapter heading cleanly kept in upper-left + quiet mode cue on right */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-xl space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2.5 border border-ink/25 bg-sweep/90 px-3 py-1 text-xs tabular backdrop-blur-sm"
              >
                <span className="font-semibold text-signal">{index}</span>
                <span aria-hidden="true" className="h-3 w-px bg-hair" />
                <span className="font-medium text-ink">{label}</span>
              </motion.div>

              <h2
                id="story-heading"
                className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-6xl"
              >
                {headingLines.map((line, i) => (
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
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={autoSpin}
                onClick={() => setAutoSpin((s) => !s)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs tabular backdrop-blur-sm transition-all duration-200 ${
                  telemetry.interactive ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-35"
                } ${autoSpin ? "border-signal bg-signal text-sweep" : "border-hair bg-sweep/85 text-ink hover:border-ink"}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${autoSpin ? "bg-sweep" : "bg-graphite/60"}`}
                />
                <span>Auto-spin</span>
              </button>

              <span className="border border-hair bg-sweep/85 px-3 py-1.5 text-xs text-graphite tabular backdrop-blur-sm">
                {telemetry.interactive ? "Drag to rotate" : "Scroll to transform"}
              </span>
            </div>
          </div>

          {/* Middle left: clean, uncluttered stage explanation */}
          <div className="max-w-sm space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={telemetry.phase}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: STUDIO_EASE }}
                className="space-y-2 border-l-2 border-signal bg-sweep/78 py-2 pr-4 pl-4 backdrop-blur-sm"
              >
                <div className="font-display text-2xl font-semibold leading-tight text-ink">
                  {currentStep?.label || currentMeta.label}
                </div>
                <p className="text-sm leading-relaxed text-graphite">
                  {currentStep?.text || intro}
                </p>
              </motion.div>
            </AnimatePresence>

            {storyProject ? (
              <div className="pointer-events-auto">
                <Link href={storyProject.href} className="text-sm text-ink underline underline-offset-4 hover:text-signal">
                  Read {storyProject.title}
                </Link>
              </div>
            ) : null}
          </div>

          {/* Bottom bar: [Left: Model/Place/Ship]  [Center: Extrusion/Floor/Orbit]  [Right: Ship Controls] */}
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3 md:items-end">
              {/* Left: phase switcher directly above progress bar */}
              <div className="pointer-events-auto flex flex-wrap items-center gap-2" role="tablist" aria-label="Workflow stage">
                {PHASE_META.map((m, idx) => {
                  const active = telemetry.phase === idx;
                  return (
                    <button
                      key={m.num}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => jumpToPhase(m.targetFraction)}
                      className={`relative border px-3.5 py-1.5 text-xs tabular transition-colors duration-200 ${
                        active ? "border-ink text-sweep" : "border-hair bg-sweep/85 text-ink hover:border-ink"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="mps-phase-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 bg-ink"
                        />
                      ) : null}
                      <span className="relative z-10 flex items-baseline gap-2">
                        <span className={active ? "text-sweep/75" : "text-graphite"}>{m.num}</span>
                        <span className="font-medium">{m.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center: Extrusion / Floor / Orbit stats */}
              <dl className="flex flex-wrap justify-start gap-x-6 gap-y-1 border border-hair bg-sweep/85 px-4 py-2 text-xs tabular backdrop-blur-sm md:justify-center md:justify-self-center">
                <div>
                  <dt className="text-graphite">Extrusion</dt>
                  <dd className="font-medium text-ink">{Math.round(telemetry.extrusion * 100)}%</dd>
                </div>
                <div>
                  <dt className="text-graphite">Floor</dt>
                  <dd className="font-medium text-ink">
                    {telemetry.floor < 0.05 ? "Off" : telemetry.elevation < 0.03 ? "Anchored" : `${Math.round(telemetry.floor * 100)}%`}
                  </dd>
                </div>
                <div>
                  <dt className="text-graphite">Orbit</dt>
                  <dd className="font-medium text-ink">
                    {telemetry.yawDeg}° / {telemetry.pitchDeg}°
                  </dd>
                </div>
              </dl>

              {/* Right: Ship interactive controls (single row, no wrapping) */}
              <motion.div
                initial={false}
                animate={{
                  opacity: telemetry.interactive ? 1 : 0.35,
                  y: telemetry.interactive ? 0 : 6,
                }}
                transition={{ duration: 0.3 }}
                className={`flex flex-nowrap items-center gap-1 whitespace-nowrap border border-hair bg-sweep/90 p-1.5 text-xs backdrop-blur-sm md:justify-self-end ${
                  telemetry.interactive ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                {(["shaded", "wireframe", "xray"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setRenderStyle(mode)}
                    className={`px-2.5 py-1 capitalize ${
                      renderStyle === mode ? "bg-ink text-sweep" : "text-ink hover:bg-hair/40"
                    }`}
                  >
                    {mode === "xray" ? "X-Ray" : mode}
                  </button>
                ))}
                <span aria-hidden="true" className="mx-1 h-4 w-px bg-hair" />
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out"
                  className="p-1.5 text-ink hover:bg-hair/40"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in"
                  className="p-1.5 text-ink hover:bg-hair/40"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setAutoSpin(false);
                    setResetNonce((n) => n + 1);
                  }}
                  aria-label="Reset rotation and zoom"
                  className="p-1.5 text-ink hover:bg-hair/40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </div>

            <div className="relative h-[2px] w-full bg-hair">
              <motion.div style={{ scaleX: barScaleX }} className="h-full w-full origin-left bg-signal" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
