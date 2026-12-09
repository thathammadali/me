import { APIError, type CollectionConfig } from "payload";
import { PROJECT_STATUS, WORK_TAGS, WORK_TYPES, toOptions } from "@/lib/types";
import { projectBlocks, stageOptionFields } from "../blocks";
import { linksField, orderField, slugField } from "../fields";
import { authenticated, publishedOrAuthenticated, revalidateCollection, revalidateOnDelete, TAGS } from "../hooks";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    group: "Portfolio",
    useAsTitle: "title",
    defaultColumns: ["title", "type", "status", "featured", "_status", "updatedAt"],
    listSearchableFields: ["title", "summary"],
    preview: (doc) => `/work/${doc.type}/${doc.slug}`,
  },
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: publishedOrAuthenticated, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "summary",
      type: "textarea",
      required: true,
      maxLength: 240,
      admin: { description: "One or two sentences. Shown on cards and in search results." },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Specification",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "type",
                  type: "select",
                  required: true,
                  options: toOptions(WORK_TYPES),
                  admin: { width: "33%", description: "Primary type, used in the URL." },
                },
                { name: "status", type: "select", options: toOptions(PROJECT_STATUS), admin: { width: "33%" } },
                { name: "year", type: "number", admin: { width: "33%" } },
              ],
            },
            { name: "tags", type: "select", hasMany: true, options: toOptions(WORK_TAGS), admin: { description: "Secondary tags for filtering." } },
            { name: "role", type: "text", admin: { description: "Your exact contribution, e.g. Modelling, lighting, React front end." } },
            { name: "tools", type: "text", hasMany: true, admin: { description: "Press enter after each tool." } },
            {
              name: "specs",
              type: "array",
              admin: { initCollapsed: true, description: "Extra rows for the spec plate, e.g. Platform: Android, iOS." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", required: true, admin: { width: "40%" } },
                    { name: "value", type: "text", required: true, admin: { width: "60%" } },
                  ],
                },
              ],
            },
            linksField(),
          ],
        },
        {
          label: "Hero and 3D",
          fields: [
            {
              name: "hero",
              type: "upload",
              relationTo: "media",
              admin: { description: "Hero image. Required to publish a 3D project unless its model has a poster." },
            },
            { name: "heroVideo", type: "upload", relationTo: "media", admin: { description: "Optional short muted loop (mp4/webm)." } },
            { name: "model", type: "relationship", relationTo: "models", admin: { description: "Live model for the hero stage (3D projects)." } },
            { name: "stage", type: "group", admin: { condition: (_, s) => Boolean(s?.model) }, fields: stageOptionFields },
            {
              name: "enableAR",
              type: "checkbox",
              defaultValue: false,
              admin: { condition: (_, s) => Boolean(s?.model), description: "Show a View in AR button on supported phones." },
            },
          ],
        },
        {
          label: "Story",
          fields: [{ name: "layout", type: "blocks", blocks: projectBlocks, admin: { initCollapsed: false } }],
        },
        {
          label: "Relations",
          fields: [
            { name: "skills", type: "relationship", relationTo: "skills", hasMany: true, admin: { description: "This project becomes evidence for these skills." } },
            { name: "experience", type: "relationship", relationTo: "experience", hasMany: true },
            { name: "related", type: "relationship", relationTo: "projects", hasMany: true },
          ],
        },
        {
          label: "SEO",
          fields: [
            { name: "metaTitle", type: "text" },
            { name: "metaDescription", type: "textarea", maxLength: 180 },
          ],
        },
      ],
    },
    slugField(),
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    orderField,
    {
      name: "previousPaths",
      type: "array",
      admin: { position: "sidebar", readOnly: true, description: "Old URLs, redirected automatically.", initCollapsed: true },
      fields: [{ name: "path", type: "text" }],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        // Keep old URLs working when type or slug changes.
        if (originalDoc?.slug && originalDoc?.type && (originalDoc.slug !== data.slug || originalDoc.type !== data.type)) {
          const old = `/work/${originalDoc.type}/${originalDoc.slug}`;
          const list: { path: string }[] = data.previousPaths ?? originalDoc.previousPaths ?? [];
          if (!list.some((p) => p.path === old)) data.previousPaths = [...list, { path: old }];
        }
        // Publishing rule: a 3D project needs a static fallback, and its model must be within the hard cap.
        if (data._status === "published" && data.type === "3d") {
          const modelId = typeof data.model === "object" && data.model ? data.model.id : data.model;
          const model = modelId ? await req.payload.findByID({ collection: "models", id: modelId, depth: 0, req }) : null;
          if (!data.hero && !model?.poster) {
            throw new APIError("A 3D project needs a hero image or a model with a poster before it can be published.", 400, null, true);
          }
          if (model?.processing?.budget === "hard") {
            throw new APIError("The linked model is over the 10 MB hard cap. Reduce it before publishing.", 400, null, true);
          }
        }
        return data;
      },
    ],
    afterChange: [revalidateCollection(TAGS.projects, TAGS.skills, TAGS.experience, TAGS.home, TAGS.now)],
    afterDelete: [revalidateOnDelete(TAGS.projects, TAGS.skills, TAGS.home)],
  },
};
