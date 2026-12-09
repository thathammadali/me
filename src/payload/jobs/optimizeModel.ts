import fs from "fs/promises";
import path from "path";
import type { TaskConfig } from "payload";
import { optimizeModel } from "@/lib/gltf";
import { expire, TAGS } from "../hooks";

async function readUpload(doc: { url?: string | null; filename?: string | null }) {
  if (doc.url?.startsWith("http")) {
    const res = await fetch(doc.url);
    if (!res.ok) throw new Error(`Could not download ${doc.url}: ${res.status}`);
    return new Uint8Array(await res.arrayBuffer());
  }
  if (!doc.filename) throw new Error("Model has no file");
  return new Uint8Array(await fs.readFile(path.resolve(process.cwd(), "uploads/models", doc.filename)));
}

export const optimizeModelTask: TaskConfig<{ input: { id: number }; output: { status: string } }> = {
  slug: "optimizeModel",
  label: "Optimise GLB model",
  retries: 1,
  inputSchema: [{ name: "id", type: "number", required: true }],
  outputSchema: [{ name: "status", type: "text" }],
  handler: async ({ input, req }) => {
    const { payload } = req;
    const doc = await payload.findByID({ collection: "models", id: input.id, depth: 0, req });
    const setProcessing = (processing: Record<string, unknown>, extra: Record<string, unknown> = {}, file?: Parameters<typeof payload.update>[0]["file"]) =>
      payload.update({
        collection: "models",
        id: input.id,
        data: { processing: { ...doc.processing, ...processing }, ...extra },
        file,
        context: { skipOptimize: true },
        req,
      });

    await setProcessing({ status: "processing" });
    try {
      const source = await readUpload(doc);
      const result = await optimizeModel(source, doc.filename ?? "model.glb");
      const base = (doc.filename ?? "model").replace(/\.(glb|gltf)$/i, "").replace(/-opt-[a-z0-9]+$/, "");
      const name = `${base}-opt-${Date.now().toString(36)}.glb`;
      await setProcessing(
        {
          status: "ready",
          budget: result.budget,
          originalSize: doc.processing?.originalSize ?? source.byteLength,
          optimizedSize: result.data.byteLength,
          log: result.log.join("\n"),
        },
        { stats: result.stats },
        { data: Buffer.from(result.data), mimetype: "model/gltf-binary", name, size: result.data.byteLength },
      );
      expire(TAGS.models, TAGS.projects, TAGS.home);
      return { output: { status: "ready" } };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      await setProcessing({ status: "failed", log: `Optimisation failed: ${message}` });
      payload.logger.error({ err }, `optimizeModel failed for model ${input.id}`);
      return { output: { status: "failed" } };
    }
  },
};
