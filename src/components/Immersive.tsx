"use client";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import ArButton from "@/components/ArButton";
import type { StageOptions } from "@/components/three/SceneCanvas";
import type { SceneKey } from "@/lib/types";
import { useCapability } from "./useCapability";

// Chunk downloads only when a live scene actually renders.
const ModelStage = lazy(() => import("./ModelStage"));

const DISMISS_KEY = "hammadali:immersive-ribbon-dismissed";

export type ImmersiveProps = StageOptions & {
  src?: string;
  label: string;
  posterUrl?: string;
  sceneKey?: SceneKey | null;
  enableAR?: boolean;
  /** When true (e.g. Home page), never auto-load WebGL; wait for explicit visitor click. */
  onDemand?: boolean;
  aspectClass?: string;
  fallback: ReactNode;
};

export default function Immersive({
  src,
  label,
  posterUrl,
  sceneKey,
  lighting,
  camera,
  autoRotate,
  enableAR = false,
  onDemand = false,
  aspectClass = "aspect-[4/3]",
  fallback,
}: ImmersiveProps) {
  const tier = useCapability();
  const [forced, setForced] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setSlot(document.getElementById("ribbon-slot"));
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") setDismissed(true);
    } catch {
      // Storage disabled; fall back to component state.
    }
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore private mode errors.
    }
  };

  const canRenderLive = Boolean(src) && !failed;
  const live = canRenderLive && (onDemand ? forced : tier === 2 || forced);
  const isFallbackTier = tier === 0 || tier === 1;
  const showRibbon = canRenderLive && !onDemand && isFallbackTier && !forced && !dismissed;

  const ribbon = showRibbon ? (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hair bg-ink px-6 py-2.5 text-sm text-sweep md:px-10"
    >
      <span>A fuller interactive version is available on a larger screen.</span>
      <span className="flex items-center gap-5">
        <button type="button" className="underline underline-offset-4" onClick={() => setForced(true)}>
          Load it anyway
        </button>
        <button type="button" className="underline underline-offset-4" onClick={dismiss} aria-label="Dismiss interactive viewer notice">
          Dismiss
        </button>
      </span>
    </div>
  ) : null;

  return (
    <>
      {ribbon && (slot ? createPortal(ribbon, slot) : ribbon)}
      <div className={`relative ${aspectClass} w-full overflow-hidden border border-hair bg-sweep`}>
        {live ? (
          <Suspense fallback={fallback}>
            <ModelStage
              src={src!}
              label={label}
              sceneKey={sceneKey}
              lighting={lighting}
              camera={camera}
              autoRotate={autoRotate}
              fallback={fallback}
              onError={() => setFailed(true)}
            />
          </Suspense>
        ) : (
          fallback
        )}

        <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2">
          {canRenderLive && !live && (onDemand || isFallbackTier) && (
            <button
              type="button"
              onClick={() => setForced(true)}
              className="border border-hair bg-sweep px-3 py-1.5 text-xs font-medium text-ink"
            >
              {onDemand ? "Inspect 3D model" : "Load interactive 3D"}
            </button>
          )}
          {src && enableAR && <ArButton src={src} poster={posterUrl} alt={label} />}
        </div>
      </div>
    </>
  );
}
