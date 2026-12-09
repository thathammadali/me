import type { CollectionConfig } from "payload";
import { SKILL_GROUPS, toOptions } from "@/lib/types";
import { linksField, orderField, slugField } from "../fields";
import { anyone, authenticated, revalidateCollection, revalidateOnDelete, TAGS } from "../hooks";

export const Experience: CollectionConfig = {
  slug: "experience",
  labels: { singular: "Experience", plural: "Experience" },
  admin: { group: "Portfolio", useAsTitle: "label", defaultColumns: ["role", "organization", "start", "end", "order"] },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: "order",
  fields: [
    {
      type: "row",
      fields: [
        { name: "role", type: "text", required: true, admin: { width: "50%" } },
        { name: "organization", type: "text", required: true, admin: { width: "50%" } },
      ],
    },
    {
      name: "label",
      type: "text",
      admin: { hidden: true },
      hooks: { beforeChange: [({ siblingData }) => `${siblingData.role ?? ""}, ${siblingData.organization ?? ""}`] },
    },
    {
      type: "row",
      fields: [
        {
          name: "kind",
          type: "select",
          defaultValue: "work",
          options: [
            { label: "Work", value: "work" },
            { label: "Founder", value: "founder" },
            { label: "Freelance", value: "freelance" },
            { label: "Education", value: "education" },
          ],
          admin: { width: "25%" },
        },
        { name: "start", type: "date", admin: { width: "25%", date: { pickerAppearance: "monthOnly", displayFormat: "MMM yyyy" } } },
        {
          name: "end",
          type: "date",
          admin: {
            width: "25%",
            date: { pickerAppearance: "monthOnly", displayFormat: "MMM yyyy" },
            condition: (_, s) => !s?.current,
          },
        },
        { name: "current", type: "checkbox", defaultValue: false, admin: { width: "25%" } },
      ],
    },
    { name: "location", type: "text" },
    {
      name: "summary",
      type: "textarea",
      admin: { description: "One public-safe sentence. No figures you cannot back up." },
    },
    { name: "body", type: "richText" },
    { name: "skills", type: "relationship", relationTo: "skills", hasMany: true },
    { name: "projects", type: "join", collection: "projects", on: "experience" },
    linksField(),
    orderField,
  ],
  hooks: {
    afterChange: [revalidateCollection(TAGS.experience, TAGS.skills, TAGS.home)],
    afterDelete: [revalidateOnDelete(TAGS.experience, TAGS.skills, TAGS.home)],
  },
};

export const Skills: CollectionConfig = {
  slug: "skills",
  admin: {
    group: "Portfolio",
    useAsTitle: "name",
    defaultColumns: ["name", "group", "order"],
    description: "No levels or percentages. A skill's evidence is the projects and experience that link to it.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    { name: "group", type: "select", required: true, options: toOptions(SKILL_GROUPS) },
    { name: "description", type: "textarea", maxLength: 200 },
    { name: "projects", type: "join", collection: "projects", on: "skills", admin: { description: "Evidence (set on each project)." } },
    { name: "experience", type: "join", collection: "experience", on: "skills" },
    slugField("name"),
    orderField,
    linksField(),
  ],
  hooks: {
    afterChange: [revalidateCollection(TAGS.skills, TAGS.home)],
    afterDelete: [revalidateOnDelete(TAGS.skills, TAGS.home)],
  },
};

export const Tools: CollectionConfig = {
  slug: "tools",
  admin: {
    group: "Portfolio",
    useAsTitle: "name",
    defaultColumns: ["name", "category", "purpose", "order"],
    description: "Software, engines and platforms you work with, grouped by discipline.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: "order",
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        { name: "category", type: "select", required: true, options: toOptions(SKILL_GROUPS), admin: { width: "50%" } },
      ],
    },
    { name: "purpose", type: "text", maxLength: 160, admin: { description: "Short phrase on what you use it for, e.g. Modeling, Cycles lighting, animation." } },
    linksField(),
    slugField("name"),
    orderField,
  ],
  hooks: {
    afterChange: [revalidateCollection(TAGS.tools, TAGS.home)],
    afterDelete: [revalidateOnDelete(TAGS.tools, TAGS.home)],
  },
};
