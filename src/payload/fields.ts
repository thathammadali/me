import type { ArrayField, Field, TextField } from "payload";

/** Reusable optional links: every collection gets the same shape (owner requirement 3). */
export const linksField = (overrides: Partial<ArrayField> = {}): ArrayField => ({
  name: "links",
  type: "array",
  labels: { singular: "Link", plural: "Links" },
  admin: { initCollapsed: true, description: "Optional. Live site, repository, video, write-up and so on." },
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", type: "text", required: true, admin: { width: "30%" } },
        {
          name: "url",
          type: "text",
          required: true,
          admin: { width: "50%" },
          validate: (value: unknown) => {
            if (typeof value !== "string" || !value) return "Required";
            if (value.startsWith("/") || value.startsWith("mailto:")) return true;
            try {
              const u = new URL(value);
              return u.protocol === "https:" || u.protocol === "http:" ? true : "Use an http(s) URL";
            } catch {
              return "Enter a full URL, e.g. https://example.com";
            }
          },
        },
        {
          name: "kind",
          type: "select",
          defaultValue: "other",
          admin: { width: "20%" },
          options: [
            { label: "Live", value: "live" },
            { label: "Repository", value: "repo" },
            { label: "Video", value: "video" },
            { label: "Write-up", value: "writeup" },
            { label: "Press", value: "press" },
            { label: "Other", value: "other" },
          ],
        },
      ],
    },
  ],
  ...overrides,
});

export const slugify = (input: string) =>
  input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Hyphenated slug auto-generated from another field when left empty. */
export const slugField = (from = "title"): TextField => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: "Leave empty to generate from the title. Used in the URL." },
  hooks: {
    beforeValidate: [
      ({ value, data, originalDoc }) => {
        if (typeof value === "string" && value.trim()) return slugify(value);
        const source = (data?.[from] ?? originalDoc?.[from]) as string | undefined;
        return source ? slugify(source) : value;
      },
    ],
  },
});

/** Manual ordering, lower first. */
export const orderField: Field = {
  name: "order",
  type: "number",
  defaultValue: 100,
  admin: { position: "sidebar", description: "Lower numbers appear first." },
};
