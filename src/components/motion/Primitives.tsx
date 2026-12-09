"use client";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

/** Architectural masked reveal for headings and key editorial blocks. */
export function MaskReveal({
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
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Drawing hairline divider that expands left-to-right on scroll into view. */
export function HairlineRule({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  return (
    <div ref={ref} aria-hidden="true" className={`h-px w-full ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, ease: STUDIO_EASE }}
        className="h-full w-full origin-left bg-hair"
      />
    </div>
  );
}

/** Scroll-linked subtle depth parallax for featured project frames and studio media. */
export function ParallaxMedia({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.02, 1.06]);

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="relative h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Pointer-reactive studio frame with gentle 3D perspective tilt and live spatial readout.
 * Respects reduced-motion via MotionConfig and falls back cleanly on touch devices.
 */
export function StudioTiltFrame({
  children,
  className = "",
  showCoords = false,
}: {
  children: ReactNode;
  className?: string;
  showCoords?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 22 });
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(nx);
    my.set(ny);
    if (showCoords) {
      setCoords({ x: Math.round(nx * 100), y: Math.round(-ny * 100) });
    }
  }

  function onLeave() {
    setHovering(false);
    mx.set(0);
    my.set(0);
    setCoords({ x: 0, y: 0 });
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        {showCoords ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 border border-hair bg-sweep/90 px-2 py-0.5 text-[11px] text-graphite tabular transition-opacity duration-200"
            style={{ opacity: hovering ? 1 : 0.72 }}
          >
            X {coords.x >= 0 ? `+${coords.x}` : coords.x} / Y {coords.y >= 0 ? `+${coords.y}` : coords.y}
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
