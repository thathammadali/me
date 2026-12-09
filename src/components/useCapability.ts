"use client";
import { useEffect, useState } from "react";

/**
 * Capability tiers (never device-class UA sniffing):
 * - 0: static only (reduced motion, data-saver, no WebGL2, or software-only renderer)
 * - 1: static + top ribbon (coarse pointer with narrow screen, or low memory / few cores)
 * - 2: full interactive R3F scene
 */
export type Tier = "pending" | 0 | 1 | 2;

function hasUsableWebGL2(): { supported: boolean; software: boolean } {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return { supported: false, software: false };
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : "";
    const software = /swiftshader|llvmpipe|software|microsoft basic render/i.test(renderer);
    const maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 0);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return { supported: maxTex >= 2048, software };
  } catch {
    return { supported: false, software: false };
  }
}

export function detectTier(): 0 | 1 | 2 {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) return 0;

  const gl = hasUsableWebGL2();
  if (!gl.supported || gl.software) return 0;

  const narrowTouch = matchMedia("(pointer: coarse)").matches && innerWidth < 900;
  const lowResources = (nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4;
  return narrowTouch || lowResources ? 1 : 2;
}

export function useCapability(): Tier {
  const [tier, setTier] = useState<Tier>("pending");
  useEffect(() => {
    setTier(detectTier());
  }, []);
  return tier;
}
