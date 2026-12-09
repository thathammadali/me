import fs from "fs/promises";
import path from "path";
import { getPayload } from "payload";
import config from "@payload-config";
import { slugify } from "./fields";

const PORTRAIT_PATH = path.resolve(process.cwd(), "public/images/hammad-ali-portrait.jpg");

const SKILLS: { name: string; group: "3d" | "web" | "infra" | "ai"; description: string; order: number }[] = [
  { name: "Product Visualization", group: "3d", description: "Studio lighting, photorealistic materials and product-focused visual storytelling.", order: 10 },
  { name: "3D Modeling & Animation", group: "3d", description: "Hard-surface and product modeling, rendering and turntable animation in Blender.", order: 20 },
  { name: "3D for Augmented Reality", group: "3d", description: "Real-time asset optimization and product-in-context AR experiences.", order: 30 },
  { name: "3D Assets & Environments", group: "3d", description: "Scene composition, studio backdrops and production-ready 3D assets.", order: 40 },
  { name: "Full-Stack Web Development", group: "web", description: "End-to-end web products built with React, Next.js, TypeScript and relational databases.", order: 50 },
  { name: "Backend & API Architecture", group: "web", description: "Python and FastAPI services, data modeling and maintainable application architecture.", order: 60 },
  { name: "DevOps & Deployment Automation", group: "infra", description: "Containerized services, Docker workflows and production infrastructure.", order: 70 },
  { name: "LLM Applications & Agents", group: "ai", description: "Practical LLM integrations and agent workflows integrated into real software.", order: 80 },
  { name: "RAG Architecture", group: "ai", description: "Retrieval-augmented generation pipelines grounded in domain knowledge.", order: 90 },
];

const TOOLS: { name: string; category: "3d" | "web" | "infra" | "ai"; purpose: string; order: number }[] = [
  { name: "Blender", category: "3d", purpose: "Modeling, Cycles rendering, materials and animation", order: 10 },
  { name: "glTF / GLB Pipeline", category: "3d", purpose: "Web and AR real-time asset compression and delivery", order: 20 },
  { name: "React Three Fiber", category: "3d", purpose: "Interactive WebGL stages with capability fallbacks", order: 30 },
  { name: "Next.js", category: "web", purpose: "Full-stack React architecture and server-rendered web apps", order: 40 },
  { name: "React", category: "web", purpose: "Interactive interfaces and component architecture", order: 50 },
  { name: "TypeScript", category: "web", purpose: "Type-safe full-stack web engineering", order: 60 },
  { name: "FastAPI", category: "web", purpose: "Python APIs and ML/AI service backends", order: 70 },
  { name: "Python", category: "web", purpose: "Backend services, data workflows and AI integration", order: 80 },
  { name: "PostgreSQL", category: "web", purpose: "Relational data modeling and application storage", order: 90 },
  { name: "Docker", category: "infra", purpose: "Reproducible containers and self-hosted deployments", order: 100 },
  { name: "RAG & LLM Tooling", category: "ai", purpose: "Retrieval pipelines, embeddings and agent orchestration", order: 110 },
];

async function run() {
  const payload = await getPayload({ config });

  const site = await payload.findGlobal({ slug: "site", depth: 1 });
  const portraitData = await fs.readFile(PORTRAIT_PATH);
  const existingPortraitId =
    typeof site.portrait === "object" && site.portrait ? site.portrait.id : typeof site.portrait === "number" ? site.portrait : null;

  if (existingPortraitId) {
    await payload.update({
      collection: "media",
      id: existingPortraitId,
      data: { alt: "Portrait of Hammad Ali" },
      file: {
        data: portraitData,
        mimetype: "image/jpeg",
        name: "hammad-ali-portrait-hq.jpg",
        size: portraitData.length,
      },
      context: { disableRevalidate: true },
    });
    console.log("Portrait updated in place with high-res file, media id:", existingPortraitId);
  } else {
    const media = await payload.create({
      collection: "media",
      data: { alt: "Portrait of Hammad Ali" },
      file: {
        data: portraitData,
        mimetype: "image/jpeg",
        name: "hammad-ali-portrait-hq.jpg",
        size: portraitData.length,
      },
      context: { disableRevalidate: true },
    });
    await payload.updateGlobal({
      slug: "site",
      data: { portrait: media.id },
      context: { disableRevalidate: true },
    });
    console.log("Portrait uploaded & linked to Site.portrait, media id:", media.id);
  }

  const existingSkills = await payload.find({ collection: "skills", limit: 100 });
  const skillNames = new Set(existingSkills.docs.map((d) => d.name.toLowerCase()));
  let addedSkills = 0;
  for (const s of SKILLS) {
    if (!skillNames.has(s.name.toLowerCase())) {
      await payload.create({ collection: "skills", data: { ...s, slug: slugify(s.name) }, context: { disableRevalidate: true } });
      addedSkills++;
    }
  }
  console.log(`Skills seeded: ${addedSkills} added (${existingSkills.totalDocs} existed).`);

  const existingTools = await payload.find({ collection: "tools", limit: 100 });
  const toolNames = new Set(existingTools.docs.map((d) => d.name.toLowerCase()));
  let addedTools = 0;
  for (const t of TOOLS) {
    if (!toolNames.has(t.name.toLowerCase())) {
      await payload.create({ collection: "tools", data: { ...t, slug: slugify(t.name) }, context: { disableRevalidate: true } });
      addedTools++;
    }
  }
  console.log(`Tools seeded: ${addedTools} added (${existingTools.totalDocs} existed).`);
  await payload.destroy();
}

await run();
