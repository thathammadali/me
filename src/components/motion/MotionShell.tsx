"use client";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

export function MotionShell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}

/** Hairline scroll progress track attached to the bottom edge of the sticky header. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-signal"
    />
  );
}
