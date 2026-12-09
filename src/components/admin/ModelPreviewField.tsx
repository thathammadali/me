"use client";
import { useDocumentInfo, useField } from "@payloadcms/ui";
import type { RootState } from "@react-three/fiber";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { SWEEP, type CameraAngle, type LightingPreset } from "@/lib/types";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), { ssr: false });

type ProcessingInfo = {
  status?: string;
  budget?: string;
  originalSize?: number;
  optimizedSize?: number;
  log?: string;
};

type ModelStatsInfo = {
  vertices?: number;
  triangles?: number;
  meshes?: number;
  materials?: number;
  textures?: number;
  maxTextureSize?: number;
  animations?: number;
};

function fmtBytes(bytes?: number) {
  if (!bytes || !Number.isFinite(bytes)) return "—";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

/**
 * Custom Payload admin field for the Models collection.
 * Renders the uploaded GLB on the studio backdrop (#e3e6e8) and captures the
 * current camera angle directly into the Media collection as the model's poster.
 */
export function ModelPreviewField() {
  const { initialData, savedDocumentData } = useDocumentInfo();
  const posterField = useField<number | string | null>({ path: "poster" });
  const titleField = useField<string>({ path: "title" });

  const doc = (savedDocumentData ?? initialData) as
    | {
        url?: string;
        filename?: string;
        filesize?: number;
        processing?: ProcessingInfo;
        stats?: ModelStatsInfo;
      }
    | undefined;

  const stateRef = useRef<RootState | null>(null);
  const [lighting, setLighting] = useState<LightingPreset>("studio");
  const [camera, setCamera] = useState<CameraAngle>("three-quarter");
  const [capturing, setCapturing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  const src = doc?.url;
  const processing = doc?.processing;
  const stats = doc?.stats;

  const capturePoster = useCallback(async () => {
    const state = stateRef.current;
    if (!state) {
      setMessage("Wait for the 3D preview to finish loading before capturing.");
      return;
    }
    setCapturing(true);
    setMessage(null);
    try {
      // Force a fresh render pass so preserveDrawingBuffer holds the exact frame.
      state.gl.render(state.scene, state.camera);
      const blob = await new Promise<Blob | null>((resolve) =>
        state.gl.domElement.toBlob((b) => resolve(b), "image/webp", 0.9),
      );
      if (!blob) throw new Error("Canvas capture returned an empty image.");

      const base = (doc?.filename ?? "model").replace(/\.(glb|gltf)$/i, "");
      const alt = `${titleField.value || base} studio poster`;
      const form = new FormData();
      form.append("file", blob, `${base}-poster.webp`);
      form.append("_payload", JSON.stringify({ alt }));

      const res = await fetch("/api/media", { method: "POST", body: form, credentials: "include" });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Upload failed (${res.status}): ${text.slice(0, 160)}`);
      }
      const json = (await res.json()) as { doc?: { id: number | string } };
      if (!json.doc?.id) throw new Error("Media upload succeeded without returning a document id.");

      posterField.setValue(json.doc.id);
      setMessage("Poster captured and linked. Save this model to keep the link.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not capture poster.");
    } finally {
      setCapturing(false);
    }
  }, [doc?.filename, posterField, titleField.value]);

  if (!src) {
    return (
      <div style={{ border: "1px solid var(--theme-elevation-200)", padding: "16px", marginBottom: "20px", fontSize: "13px" }}>
        Upload and save a <code>.glb</code> or <code>.gltf</code> file to inspect it here and capture a studio poster.
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid var(--theme-elevation-200)", marginBottom: "24px" }}>
      <div style={{ position: "relative", height: "380px", background: SWEEP }}>
        <SceneCanvas
          src={src}
          label={titleField.value || doc?.filename || "3D model preview"}
          lighting={lighting}
          camera={camera}
          preserveDrawingBuffer
          onCreated={(s) => {
            stateRef.current = s;
          }}
          onLoaded={() => setLoaded(true)}
          fallback={
            <div style={{ display: "grid", placeItems: "center", height: "100%", color: "#11151a", fontSize: "13px" }}>
              Could not render WebGL preview in this browser.
            </div>
          }
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "12px 16px",
          borderTop: "1px solid var(--theme-elevation-200)",
          fontSize: "13px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
          <label style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <span>Lighting</span>
            <select
              value={lighting}
              onChange={(e) => setLighting(e.target.value as LightingPreset)}
              style={{ padding: "4px 8px", border: "1px solid var(--theme-elevation-250)", background: "var(--theme-input-bg)" }}
            >
              <option value="studio">Studio</option>
              <option value="soft">Soft</option>
              <option value="contrast">Contrast</option>
            </select>
          </label>
          <label style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <span>Camera</span>
            <select
              value={camera}
              onChange={(e) => setCamera(e.target.value as CameraAngle)}
              style={{ padding: "4px 8px", border: "1px solid var(--theme-elevation-250)", background: "var(--theme-input-bg)" }}
            >
              <option value="three-quarter">Three-quarter</option>
              <option value="front">Front</option>
              <option value="top">High angle</option>
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={capturePoster}
          disabled={capturing || !loaded}
          style={{
            padding: "6px 14px",
            border: "1px solid var(--theme-elevation-400)",
            background: "var(--theme-elevation-100)",
            cursor: capturing || !loaded ? "wait" : "pointer",
            fontWeight: 500,
          }}
        >
          {capturing ? "Capturing..." : "Capture poster"}
        </button>
      </div>

      {(processing?.status || stats?.triangles || message) && (
        <div
          style={{
            padding: "10px 16px",
            borderTop: "1px solid var(--theme-elevation-150)",
            fontSize: "12px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span>Pipeline: {processing?.status ?? "pending"}</span>
          {processing?.budget && <span>Budget: {processing.budget}</span>}
          <span>File: {fmtBytes(doc?.filesize)}</span>
          {stats?.triangles ? <span>Triangles: {stats.triangles.toLocaleString()}</span> : null}
          {stats?.textures ? <span>Textures: {stats.textures} (max {stats.maxTextureSize}px)</span> : null}
          {message && <span style={{ fontWeight: 500 }}>{message}</span>}
        </div>
      )}
    </div>
  );
}
