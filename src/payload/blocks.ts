import type { Block, Field } from "payload";
import { CAMERA_ANGLES, LIGHTING_PRESETS, SCENE_KEYS, toOptions } from "@/lib/types";

const caption: Field = { name: "caption", type: "text" };
const aspect: Field = {
  name: "aspect",
  type: "select",
  defaultValue: "4/3",
  options: [
    { label: "4:5 (portrait)", value: "4/5" },
    { label: "4:3", value: "4/3" },
    { label: "16:9", value: "16/9" },
    { label: "1:1", value: "1/1" },
  ],
};

export const stageOptionFields: Field[] = [
  {
    type: "row",
    fields: [
      { name: "sceneKey", type: "select", defaultValue: "generic", options: toOptions(SCENE_KEYS), admin: { width: "34%" } },
      { name: "lighting", type: "select", defaultValue: "studio", options: toOptions(LIGHTING_PRESETS), admin: { width: "33%" } },
      { name: "camera", type: "select", defaultValue: "three-quarter", options: toOptions(CAMERA_ANGLES), admin: { width: "33%" } },
    ],
  },
  { name: "autoRotate", type: "checkbox", defaultValue: false },
];

export const projectBlocks: Block[] = [
  {
    slug: "text",
    labels: { singular: "Text", plural: "Text" },
    fields: [
      {
        name: "kind",
        type: "select",
        defaultValue: "context",
        options: [
          { label: "Context", value: "context" },
          { label: "Process", value: "process" },
          { label: "What I would do differently", value: "reflection" },
          { label: "Other", value: "other" },
        ],
      },
      { name: "heading", type: "text", admin: { description: "Optional. Defaults to the kind's label." } },
      { name: "body", type: "richText", required: true },
    ],
  },
  {
    slug: "gallery",
    labels: { singular: "Render gallery", plural: "Render galleries" },
    fields: [{ name: "images", type: "upload", relationTo: "media", hasMany: true, required: true }, aspect, caption],
  },
  {
    slug: "turntable",
    labels: { singular: "Turntable", plural: "Turntables" },
    fields: [
      {
        name: "frames",
        type: "upload",
        relationTo: "media",
        hasMany: true,
        required: true,
        admin: { description: "Pre-rendered frames in order (24 to 72 is plenty). Visitors drag to rotate." },
      },
      caption,
    ],
  },
  {
    slug: "modelStage",
    labels: { singular: "Live model", plural: "Live models" },
    fields: [{ name: "model", type: "relationship", relationTo: "models", required: true }, ...stageOptionFields, caption],
  },
  {
    slug: "compare",
    labels: { singular: "Wireframe vs render", plural: "Comparisons" },
    fields: [
      {
        type: "row",
        fields: [
          { name: "before", type: "upload", relationTo: "media", required: true, admin: { width: "50%" } },
          { name: "after", type: "upload", relationTo: "media", required: true, admin: { width: "50%" } },
        ],
      },
      {
        type: "row",
        fields: [
          { name: "beforeLabel", type: "text", defaultValue: "Wireframe", admin: { width: "50%" } },
          { name: "afterLabel", type: "text", defaultValue: "Render", admin: { width: "50%" } },
        ],
      },
      caption,
    ],
  },
  {
    slug: "architecture",
    labels: { singular: "Architecture", plural: "Architecture" },
    fields: [
      { name: "diagram", type: "upload", relationTo: "media", required: true },
      { name: "notes", type: "richText" },
    ],
  },
  {
    slug: "screenshots",
    labels: { singular: "Screenshots", plural: "Screenshots" },
    fields: [{ name: "images", type: "upload", relationTo: "media", hasMany: true, required: true }, aspect, caption],
  },
  {
    slug: "video",
    labels: { singular: "Video", plural: "Videos" },
    fields: [
      { name: "file", type: "upload", relationTo: "media", required: true, admin: { description: "mp4 or webm" } },
      { name: "poster", type: "upload", relationTo: "media" },
      { name: "loop", type: "checkbox", defaultValue: true, admin: { description: "Muted loop. Untick for a normal player with sound." } },
      aspect,
      caption,
    ],
  },
  {
    slug: "demo",
    labels: { singular: "Live demo", plural: "Live demos" },
    fields: [
      { name: "url", type: "text", required: true },
      { name: "label", type: "text", defaultValue: "Open the demo" },
      { name: "embed", type: "checkbox", defaultValue: false, admin: { description: "Embed in the page, loaded only when the visitor asks." } },
      { name: "note", type: "text", admin: { description: "E.g. sample data, demo credentials, limitations." } },
    ],
  },
  {
    slug: "transcript",
    labels: { singular: "Scripted replay", plural: "Scripted replays" },
    fields: [
      {
        name: "disclaimer",
        type: "text",
        defaultValue: "Synthetic questions, replayed. Student work, not clinical advice.",
        required: true,
      },
      {
        name: "messages",
        type: "array",
        required: true,
        fields: [
          {
            name: "role",
            type: "select",
            required: true,
            defaultValue: "user",
            options: [
              { label: "Visitor", value: "user" },
              { label: "Agent", value: "agent" },
            ],
          },
          { name: "text", type: "textarea", required: true },
        ],
      },
    ],
  },
  {
    slug: "results",
    labels: { singular: "Results", plural: "Results" },
    admin: { disableBlockName: true },
    fields: [
      {
        name: "items",
        type: "array",
        required: true,
        admin: { description: "Only real, documented figures." },
        fields: [
          {
            type: "row",
            fields: [
              { name: "value", type: "text", required: true, admin: { width: "30%" } },
              { name: "label", type: "text", required: true, admin: { width: "70%" } },
            ],
          },
          { name: "source", type: "text", admin: { description: "Where the figure comes from." } },
        ],
      },
    ],
  },
];
