import type { CollectionConfig } from "payload";
import { anyone, authenticated, revalidateCollection, revalidateOnDelete, TAGS } from "../hooks";

export const Users: CollectionConfig = {
  slug: "users",
  admin: { useAsTitle: "email", group: "System" },
  auth: true,
  fields: [{ name: "name", type: "text" }],
};

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Library", useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  upload: {
    staticDir: "uploads/media",
    mimeTypes: ["image/*", "video/mp4", "video/webm", "application/pdf"],
    focalPoint: true,
    adminThumbnail: "thumb",
    imageSizes: [
      { name: "thumb", width: 480, formatOptions: { format: "webp", options: { quality: 78 } } },
      { name: "card", width: 1080, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "large", width: 2048, formatOptions: { format: "webp", options: { quality: 82 } } },
      { name: "og", width: 1200, height: 630, position: "centre", formatOptions: { format: "jpeg", options: { quality: 82 } } },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: "Describe what is shown for screen reader users. Required." },
    },
    { name: "caption", type: "text" },
  ],
  hooks: {
    afterChange: [revalidateCollection(TAGS.media, TAGS.projects, TAGS.books, TAGS.home, TAGS.site, TAGS.now)],
    afterDelete: [revalidateOnDelete(TAGS.media, TAGS.projects, TAGS.books, TAGS.home)],
  },
};

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  admin: { group: "Inbox", useAsTitle: "name", defaultColumns: ["name", "email", "reason", "createdAt"] },
  // Written only by the contact form server action (Local API). Never public.
  access: { read: authenticated, create: () => false, update: authenticated, delete: authenticated },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    {
      name: "reason",
      type: "select",
      options: [
        { label: "A project", value: "project" },
        { label: "A role", value: "role" },
        { label: "Something else", value: "other" },
      ],
    },
    { name: "projectType", type: "text" },
    { name: "message", type: "textarea", required: true },
    { name: "handled", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
  ],
};
