import { Document, NodeIO, type Primitive } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, meshopt, prune, resample, textureCompress, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import { MODEL_BUDGET } from "./types";

export type ModelStats = {
  vertices: number;
  triangles: number;
  meshes: number;
  materials: number;
  textures: number;
  maxTextureSize: number;
  animations: number;
};

export type OptimizeResult = {
  data: Uint8Array;
  stats: ModelStats;
  budget: "ok" | "soft" | "hard";
  log: string[];
};

async function createIO() {
  await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
  return new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });
}

function triangleCount(p: Primitive) {
  const count = p.getIndices()?.getCount() ?? p.getAttribute("POSITION")?.getCount() ?? 0;
  switch (p.getMode()) {
    case 4: return count / 3; // TRIANGLES
    case 5: case 6: return Math.max(0, count - 2); // STRIP, FAN
    default: return 0;
  }
}

export function collectStats(doc: Document): ModelStats {
  const root = doc.getRoot();
  let vertices = 0;
  let triangles = 0;
  for (const mesh of root.listMeshes()) {
    for (const p of mesh.listPrimitives()) {
      vertices += p.getAttribute("POSITION")?.getCount() ?? 0;
      triangles += triangleCount(p);
    }
  }
  let maxTextureSize = 0;
  for (const t of root.listTextures()) {
    const size = t.getSize();
    if (size) maxTextureSize = Math.max(maxTextureSize, size[0], size[1]);
  }
  return {
    vertices,
    triangles: Math.round(triangles),
    meshes: root.listMeshes().length,
    materials: root.listMaterials().length,
    textures: root.listTextures().length,
    maxTextureSize,
    animations: root.listAnimations().length,
  };
}

/**
 * Optimise a GLB or self-contained glTF for the web. Conservative on purpose: node names and
 * hierarchy are kept (bespoke scenes may address nodes), meshes are not joined or simplified.
 */
export async function optimizeModel(input: Uint8Array, filename: string): Promise<OptimizeResult> {
  const io = await createIO();
  const log: string[] = [];
  const doc = filename.toLowerCase().endsWith(".gltf")
    ? await io.readJSON({ json: JSON.parse(new TextDecoder().decode(input)), resources: {} })
    : await io.readBinary(input);

  const before = collectStats(doc);
  log.push(`Input: ${(input.byteLength / 1024 / 1024).toFixed(2)} MB, ${before.triangles} triangles, ${before.textures} textures (max ${before.maxTextureSize}px)`);

  await doc.transform(
    dedup(),
    prune(),
    weld(),
    resample(),
    textureCompress({
      encoder: sharp,
      targetFormat: "webp",
      resize: [MODEL_BUDGET.maxTexture, MODEL_BUDGET.maxTexture],
      quality: 85,
    }),
    meshopt({ encoder: MeshoptEncoder, level: "medium" }),
  );

  const data = await io.writeBinary(doc);
  const stats = collectStats(doc);
  const size = data.byteLength;
  const budget = size > MODEL_BUDGET.hard ? "hard" : size > MODEL_BUDGET.soft ? "soft" : "ok";
  log.push(`Output: ${(size / 1024 / 1024).toFixed(2)} MB (${Math.round((1 - size / input.byteLength) * 100)}% smaller), budget: ${budget}`);
  if (budget !== "ok") log.push("Reduce polygon count or texture count in Blender, then upload again.");
  return { data, stats, budget, log };
}
