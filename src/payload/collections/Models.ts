import type { CollectionConfig } from "payload";
import { linksField } from "../fields";
import { anyone, authenticated, revalidateCollection, revalidateOnDelete, TAGS } from "../hooks";

/**
 * GLB/glTF models. Uploading a new file queues the `optimizeModel` job
 * (glTF-Transform: dedup, prune, weld, WebP textures at 2K max, Meshopt) which
 * replaces the file with the optimised build and records stats and budget status.
 */
export const Models: CollectionConfig = {
  slug: "models",
  admin: {
    group: "Library",
    useAsTitle: "title",
    defaultColumns: ["title", "filename", "filesize", "processing.status", "updatedAt"],
    description:
      "Upload a single .glb (preferred) or a self-contained .gltf. Keep your source files; the uploaded file is replaced by an optimised build.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  upload: {
    staticDir: "uploads/models",
    mimeTypes: ["model/gltf-binary", "model/gltf+json", "application/octet-stream", "application/json"],
  },
  fields: [
    {
      name: "preview",
      type: "ui",
      admin: { components: { Field: "/components/admin/ModelPreviewField#ModelPreviewField" } },
    },
    { name: "title", type: "text", required: true },
    {
      name: "poster",
      type: "upload",
      relationTo: "media",
      admin: {
        description:
          "Static fallback shown before (or instead of) the live scene. Use the capture button above or upload a Blender render on the studio backdrop (#e3e6e8).",
      },
    },
    { name: "notes", type: "textarea" },
    {
      type: "row",
      fields: [
        { name: "source", type: "text", admin: { width: "50%", description: "Own work, client work, kit-bashed…" } },
        { name: "license", type: "text", admin: { width: "50%" } },
      ],
    },
    linksField(),
    {
      name: "reoptimize",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Tick and save to run the optimiser again." },
    },
    {
      name: "processing",
      type: "group",
      admin: { position: "sidebar", readOnly: true },
      fields: [
        {
          name: "status",
          type: "select",
          defaultValue: "queued",
          options: [
            { label: "Queued", value: "queued" },
            { label: "Processing", value: "processing" },
            { label: "Ready", value: "ready" },
            { label: "Failed", value: "failed" },
          ],
        },
        {
          name: "budget",
          type: "select",
          options: [
            { label: "Within budget", value: "ok" },
            { label: "Over soft budget (5 MB)", value: "soft" },
            { label: "Over hard cap (10 MB), cannot publish", value: "hard" },
          ],
        },
        { name: "originalSize", type: "number", admin: { description: "Bytes before optimisation" } },
        { name: "optimizedSize", type: "number", admin: { description: "Bytes after optimisation" } },
        { name: "log", type: "textarea" },
      ],
    },
    {
      name: "stats",
      type: "group",
      admin: { position: "sidebar", readOnly: true },
      fields: [
        { name: "vertices", type: "number" },
        { name: "triangles", type: "number" },
        { name: "meshes", type: "number" },
        { name: "materials", type: "number" },
        { name: "textures", type: "number" },
        { name: "maxTextureSize", type: "number" },
        { name: "animations", type: "number" },
      ],
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        const name = req.file?.name ?? (data?.filename as string | undefined);
        if (name && !/\.(glb|gltf)$/i.test(name)) throw new Error("Only .glb or .gltf files can be uploaded as models.");
        return data;
      },
    ],
    beforeChange: [
      ({ data, originalDoc, context }) => {
        if (context?.skipOptimize) return data;
        const newFile = !originalDoc || (data.filename && data.filename !== originalDoc.filename);
        if (newFile || data.reoptimize) {
          data.processing = { ...(data.processing ?? {}), status: "queued", log: "" };
          if (newFile) data.processing.originalSize = data.filesize;
        }
        data.reoptimize = false;
        return data;
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, operation, req, context }) => {
        if (context?.skipOptimize) return doc;
        const fileChanged = operation === "create" || doc.filename !== previousDoc?.filename;
        const requeued = doc.processing?.status === "queued" && previousDoc?.processing?.status !== "queued";
        if (fileChanged || requeued) {
          await req.payload.jobs.queue({ task: "optimizeModel", queue: "models", input: { id: doc.id }, req });
        }
        return doc;
      },
      revalidateCollection(TAGS.models, TAGS.projects, TAGS.home),
    ],
    afterDelete: [revalidateOnDelete(TAGS.models, TAGS.projects, TAGS.home)],
  },
};
