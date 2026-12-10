import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Inquiries, Media, Users } from "./payload/collections/basic";
import { Books, Events } from "./payload/collections/Modules";
import { Models } from "./payload/collections/Models";
import { Experience, Skills, Tools } from "./payload/collections/People";
import { Projects } from "./payload/collections/Projects";
import { Home, Now, Site } from "./payload/globals";
import { optimizeModelTask } from "./payload/jobs/optimizeModel";
import { syncCalendarTask } from "./payload/jobs/syncCalendar";
import { migrations } from "./migrations";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const useS3 = Boolean(process.env.S3_BUCKET);
const autoRun = process.env.JOBS_AUTORUN !== "false";

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || undefined,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | hammadali.site admin" },
  },
  collections: [Projects, Models, Media, Experience, Skills, Tools, Books, Events, Inquiries, Users],
  globals: [Site, Home, Now],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "" },
    // Dev pushes schema changes automatically. Production applies `src/migrations` via `npm run migrate` (or on startup).
    push: process.env.NODE_ENV !== "production",
    prodMigrations: migrations,
  }),
  sharp,
  upload: { limits: { fileSize: 100 * 1024 * 1024 } }, // Source GLBs can be large; optimised output is budgeted.
  jobs: {
    tasks: [optimizeModelTask, syncCalendarTask],
    access: { run: ({ req }) => Boolean(req.user) },
    autoRun: autoRun
      ? [
          { cron: "*/10 * * * * *", queue: "models", limit: 2 },
          { cron: "*/5 * * * *", queue: "calendar", limit: 1 },
        ]
      : [],
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      admin: { ...defaultJobsCollection.admin, hidden: false, group: "System" },
    }),
  },
  plugins: useS3
    ? [
        s3Storage({
          collections: {
            media: { prefix: "media", generateFileURL: ({ filename, prefix }) => `${process.env.S3_PUBLIC_URL}/${prefix}/${filename}` },
            models: { prefix: "models", generateFileURL: ({ filename, prefix }) => `${process.env.S3_PUBLIC_URL}/${prefix}/${filename}` },
          },
          bucket: process.env.S3_BUCKET as string,
          clientUploads: true, // Browser uploads straight to the bucket; large GLBs never pass through the server body.
          config: {
            endpoint: process.env.S3_ENDPOINT,
            region: process.env.S3_REGION || "auto",
            forcePathStyle: true,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
            },
          },
        }),
      ]
    : [],
});
