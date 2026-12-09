"use client";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], [role='tab'], [role='slider'], input, select, textarea, label";

/**
 * Precision futuristic paintbrush cursor for desktop mouse/trackpad devices.
 * Always mounts DOM refs immediately (no conditional ref race) and only hides
 * the native OS cursor once positioned on screen so the cursor never disappears.
 */
export default function PaintbrushCursor() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const brushRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  useEffect(() => {
    let lastX = -999;
    let tilt = 0;
    let targetTilt = 0;
    let raf = 0;
    let brushActive = false;

    const enableBrush = () => {
      if (!brushActive) {
        brushActive = true;
        document.documentElement.classList.add("has-brush-cursor");
      }
    };

    const disableBrush = () => {
      if (brushActive) {
        brushActive = false;
        document.documentElement.classList.remove("has-brush-cursor");
      }
    };

    const loop = () => {
      tilt += (targetTilt - tilt) * 0.18;
      targetTilt *= 0.85;
      if (brushRef.current) {
        brushRef.current.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMouseMove = (e: MouseEvent) => {
      if (hostRef.current) {
        hostRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (lastX > -900) {
        const dx = e.clientX - lastX;
        targetTilt = Math.max(-22, Math.min(22, dx * 0.95));
      }
      lastX = e.clientX;
      enableBrush();
      setVisible(true);

      const target = e.target as HTMLElement | null;
      setHoverInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 0) setPressed(true);
    };
    const onMouseUp = () => setPressed(false);
    const onTouchStart = () => {
      disableBrush();
      setVisible(false);
    };
    const onMouseLeave = () => {
      setVisible(false);
      setPressed(false);
    };
    const onMouseEnter = () => {
      if (brushActive) setVisible(true);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(raf);
      disableBrush();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{ transform: "translate3d(-120px, -120px, 0)", opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
    >
      {/* Precision pigment halo centered at exact bristle tip (0, 0) */}
      <span
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-100"
        style={{
          width: pressed ? 28 : hoverInteractive ? 22 : 12,
          height: pressed ? 28 : hoverInteractive ? 22 : 12,
          borderColor: "var(--brush-pigment, #0f766e)",
          backgroundColor: pressed ? "color-mix(in srgb, var(--brush-pigment, #0f766e) 32%, transparent)" : "transparent",
          opacity: pressed ? 1 : hoverInteractive ? 0.9 : 0.55,
        }}
      />

      {/* Futuristic Paintbrush SVG: bristle tip sits right at (0, 0) */}
      <div ref={brushRef} style={{ transformOrigin: "0px 0px" }} className="will-change-transform">
        <div
          className="transition-transform duration-75"
          style={{
            transform: pressed ? "translate(-1px, -1px) scale(0.9)" : hoverInteractive ? "scale(1.08)" : "scale(1)",
            transformOrigin: "0px 0px",
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: "drop-shadow(0 4px 8px rgba(17, 21, 26, 0.28))" }}
          >
            {/* Glowing cyber-bristle tip */}
            <path
              d="M 1 1 C 2.2 8.2, 6.8 12.8, 12.2 15 L 15 12.2 C 12.8 6.8, 8.2 2.2, 1 1 Z"
              fill="var(--brush-pigment, #0f766e)"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M 1 1 C 2.2 8.2, 6.8 12.8, 12.2 15 L 15 12.2 C 12.8 6.8, 8.2 2.2, 1 1 Z"
              stroke="#11151a"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            <path d="M 3.2 3.2 L 11.6 11.6" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />

            {/* Titanium tech ferrule collar */}
            <path
              d="M 12 15.2 L 15.2 12 L 21 17.2 L 17.2 21 Z"
              fill="#e3e6e8"
              stroke="#11151a"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Glowing pigment energy band */}
            <line
              x1="14.6"
              y1="17.8"
              x2="17.8"
              y2="14.6"
              stroke="var(--brush-pigment, #0f766e)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Anodized futuristic tapered handle with high-contrast studio edge */}
            <path
              d="M 17.4 21.2 L 21.2 17.4 L 43.2 38.2 C 45.2 40.1, 45.3 42.8, 43.9 44.1 C 42.5 45.4, 39.9 45.2, 38.0 43.2 Z"
              fill="#11151a"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Illuminated plasma channel along handle */}
            <line
              x1="23"
              y1="23"
              x2="37.8"
              y2="37.8"
              stroke="var(--brush-pigment, #0f766e)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Metallic end cap */}
            <circle cx="41.4" cy="41.4" r="1.8" fill="#e3e6e8" />
          </svg>
        </div>
      </div>
    </div>
  );
}
