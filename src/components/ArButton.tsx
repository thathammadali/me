"use client";
import { createElement, useEffect, useRef, useState } from "react";

type ModelViewerElement = HTMLElement & { activateAR?: () => Promise<void> };

/**
 * Loads @google/model-viewer only when the visitor taps "View in AR".
 * WebXR is not available in iOS Safari, so model-viewer bridges Quick Look and Scene Viewer.
 */
export default function ArButton({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const viewerRef = useRef<ModelViewerElement | null>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    import("@google/model-viewer").then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-hair bg-sweep px-3 py-1.5 text-xs font-medium text-ink"
      >
        View in AR
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-sweep p-6 md:p-10" role="dialog" aria-modal="true" aria-label={`AR view for ${alt}`}>
      <div className="flex items-center justify-between border-b border-hair pb-4">
        <span className="text-sm font-medium">{alt}</span>
        <button type="button" onClick={() => setOpen(false)} className="border border-hair px-3 py-1.5 text-xs font-medium">
          Close
        </button>
      </div>
      <div className="relative mt-6 flex-1 border border-hair">
        {ready ? (
          createElement("model-viewer", {
            ref: viewerRef,
            src,
            poster,
            alt,
            ar: true,
            "ar-modes": "webxr scene-viewer quick-look",
            "camera-controls": true,
            "shadow-intensity": "0.8",
            style: { width: "100%", height: "100%", backgroundColor: "#e3e6e8" },
          })
        ) : (
          <div className="grid h-full place-items-center text-sm text-graphite">Preparing AR viewer...</div>
        )}
      </div>
      <p className="mt-3 text-xs text-graphite">On iOS or Android, use the AR icon inside the frame to place this model in your space.</p>
    </div>
  );
}
