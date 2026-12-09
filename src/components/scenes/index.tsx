"use client";
import type { ComponentType } from "react";
import type { SceneKey } from "@/lib/types";
import SceneCanvas, { type SceneCanvasProps } from "@/components/three/SceneCanvas";

/**
 * Registry of bespoke 3D scenes selectable by key in the admin portal.
 * Add a custom scene here and add its key to SCENE_KEYS in src/lib/types.ts.
 */
export const SCENES: Record<SceneKey, ComponentType<SceneCanvasProps>> = {
  generic: SceneCanvas,
};

export function resolveScene(key?: string | null): ComponentType<SceneCanvasProps> {
  if (key && Object.hasOwn(SCENES, key)) return SCENES[key as SceneKey];
  return SceneCanvas;
}
