"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { resolveScene } from "@/components/scenes";
import type { StageOptions } from "@/components/three/SceneCanvas";
import type { SceneKey } from "@/lib/types";

export type ModelStageProps = StageOptions & {
  src: string;
  label: string;
  sceneKey?: SceneKey | null;
  fallback: ReactNode;
  onError?: () => void;
};

/**
 * Live 3D model stage. Pauses rendering automatically when scrolled out of view
 * or when the browser tab is hidden.
 */
export default function ModelStage({ src, label, sceneKey, lighting, camera, autoRotate, fallback, onError }: ModelStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const Scene = resolveScene(sceneKey);

  return (
    <div ref={hostRef} className="relative h-full w-full bg-sweep">
      <Scene
        src={src}
        label={label}
        lighting={lighting}
        camera={camera}
        autoRotate={autoRotate}
        active={inView && tabVisible}
        fallback={fallback}
        onLoaded={() => setLoaded(true)}
        onError={onError}
      />
      {!loaded && (
        <div className="pointer-events-none absolute inset-0">
          {fallback}
          <span className="absolute bottom-3 left-3 border border-hair bg-sweep px-2.5 py-1 text-xs text-graphite">Loading 3D scene...</span>
        </div>
      )}
      {loaded && (
        <span className="pointer-events-none absolute bottom-3 left-3 border border-hair bg-sweep/90 px-2.5 py-1 text-xs text-graphite">
          Drag to orbit, scroll to zoom
        </span>
      )}
    </div>
  );
}
