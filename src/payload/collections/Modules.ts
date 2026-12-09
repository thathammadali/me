import type { CollectionConfig, PayloadRequest } from "payload";
import { BOOK_STATUS, toOptions } from "@/lib/types";
import { linksField, slugField } from "../fields";
import { anyone, authenticated, revalidateCollection, revalidateOnDelete, TAGS } from "../hooks";

type OpenLibraryBook = {
  title?: string;
  subtitle?: string;
  authors?: { name: string }[];
  publish_date?: string;
  number_of_pages?: number;
  cover?: { large?: string; medium?: string };
  url?: string;
};

const cleanIsbn = (v: string) => v.replace(/[^0-9Xx]/g, "").toUpperCase();

async function fetchOpenLibrary(isbn: string): Promise<OpenLibraryBook | null> {
  const res = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`, {
    headers: { "User-Agent": "hammadali.site books module" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) return null;
  const json = (await res.json()) as Record<string, OpenLibraryBook>;
  return json[`ISBN:${isbn}`] ?? null;
}

async function importCover(req: PayloadRequest, isbn: string, title: string, url?: string) {
  const src = url ?? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;
  const res = await fetch(src, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) return null;
  const data = Buffer.from(await res.arrayBuffer());
  if (data.length < 1024) return null; // Open Library returns a 1x1 placeholder for missing covers.
  const media = await req.payload.create({
    collection: "media",
    data: { alt: `Cover of ${title}` },
    file: { data, mimetype: res.headers.get("content-type") ?? "image/jpeg", name: `cover-${isbn}.jpg`, size: data.length },
    req,
  });
  return media.id;
}

export const Books: CollectionConfig = {
  slug: "books",
  admin: {
    group: "Modules",
    useAsTitle: "title",
    defaultColumns: ["title", "authors", "status", "finishedAt"],
    description: "Enter an ISBN and save: title, authors, year and cover are filled in from Open Library.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: "-finishedAt",
  fields: [
    {
      type: "row",
      fields: [
        { name: "isbn", type: "text", label: "ISBN", admin: { width: "50%" } },
        {
          name: "fetchMetadata",
          type: "checkbox",
          defaultValue: true,
          label: "Fill empty fields from Open Library on save",
          admin: { width: "50%" },
        },
      ],
    },
    { name: "title", type: "text", required: true },
    { name: "subtitle", type: "text" },
    {
      type: "row",
      fields: [
        { name: "authors", type: "text", admin: { width: "70%" } },
        { name: "year", type: "number", admin: { width: "30%" } },
      ],
    },
    { name: "cover", type: "upload", relationTo: "media" },
    {
      type: "row",
      fields: [
        { name: "status", type: "select", required: true, defaultValue: "reading", options: toOptions(BOOK_STATUS), admin: { width: "34%" } },
        { name: "startedAt", type: "date", admin: { width: "33%", date: { pickerAppearance: "dayOnly" } } },
        { name: "finishedAt", type: "date", admin: { width: "33%", date: { pickerAppearance: "dayOnly" } } },
      ],
    },
    { name: "rating", type: "number", min: 1, max: 5, admin: { description: "1 to 5. Shown only if enabled in Site settings." } },
    { name: "notes", type: "richText", admin: { description: "Shown only if enabled in Site settings." } },
    linksField(),
    slugField(),
  ],
  hooks: {
    beforeValidate: [
      async ({ data, req }) => {
        if (!data?.isbn) return data;
        data.isbn = cleanIsbn(data.isbn);
        if (!data.fetchMetadata) return data;
        try {
          const book = await fetchOpenLibrary(data.isbn);
          if (book) {
            data.title ||= book.title;
            data.subtitle ||= book.subtitle;
            data.authors ||= book.authors?.map((a) => a.name).join(", ");
            const year = book.publish_date?.match(/\d{4}/)?.[0];
            if (!data.year && year) data.year = Number(year);
            if (!data.cover && data.title) data.cover = (await importCover(req, data.isbn, data.title, book.cover?.large)) ?? undefined;
          }
        } catch (err) {
          req.payload.logger.warn({ err }, `Open Library lookup failed for ISBN ${data.isbn}`);
        }
        data.fetchMetadata = false;
        return data;
      },
    ],
    afterChange: [revalidateCollection(TAGS.books, TAGS.now)],
    afterDelete: [revalidateOnDelete(TAGS.books, TAGS.now)],
  },
};

export const Events: CollectionConfig = {
  slug: "events",
  admin: {
    group: "Modules",
    useAsTitle: "title",
    defaultColumns: ["title", "start", "visibility", "source"],
    description: "Events synced from your calendar feed arrive as Private. Only events you mark Public appear on the site.",
  },
  access: {
    read: ({ req }) => (req.user ? true : { visibility: { equals: "public" } }),
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  defaultSort: "start",
  fields: [
    { name: "title", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "start", type: "date", required: true, index: true, admin: { width: "40%", date: { pickerAppearance: "dayAndTime" } } },
        { name: "end", type: "date", admin: { width: "40%", date: { pickerAppearance: "dayAndTime" } } },
        { name: "allDay", type: "checkbox", defaultValue: false, admin: { width: "20%" } },
      ],
    },
    { name: "location", type: "text" },
    { name: "url", type: "text", admin: { description: "Public link, e.g. talk page or tickets." } },
    { name: "description", type: "textarea" },
    {
      name: "visibility",
      type: "select",
      required: true,
      defaultValue: "private",
      index: true,
      options: [
        { label: "Private", value: "private" },
        { label: "Public", value: "public" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "source",
      type: "select",
      defaultValue: "manual",
      options: [
        { label: "Manual", value: "manual" },
        { label: "Calendar feed", value: "feed" },
      ],
      admin: { position: "sidebar", readOnly: true },
    },
    { name: "uid", type: "text", unique: true, index: true, admin: { position: "sidebar", readOnly: true, description: "Feed event id" } },
  ],
  hooks: {
    afterChange: [revalidateCollection(TAGS.events, TAGS.now)],
    afterDelete: [revalidateOnDelete(TAGS.events, TAGS.now)],
  },
};
