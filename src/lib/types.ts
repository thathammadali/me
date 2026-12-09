/**
 * Static vocabularies shared by the CMS schema and the routes.
 * Adding a work type is one line here; the admin select and `/work/[type]` pick it up.
 */
export const WORK_TYPES = { "3d": "3D", web: "Web", ai: "AI" } as const;
export type WorkType = keyof typeof WORK_TYPES;
export const isWorkType = (v: string): v is WorkType => Object.hasOwn(WORK_TYPES, v);

/** Secondary tags for filtering. A project has one primary type and any number of tags. */
export const WORK_TAGS = {
  visualization: "Product visualization",
  animation: "Animation",
  ar: "Augmented reality",
  environment: "Environments",
  frontend: "Front end",
  backend: "Back end",
  infra: "Infrastructure",
  llm: "LLM apps",
  rag: "RAG",
  ml: "Machine learning",
} as const;
export type WorkTag = keyof typeof WORK_TAGS;

export const PROJECT_STATUS = {
  shipped: "Shipped",
  live: "Live",
  "in-progress": "In progress",
  thesis: "Thesis work",
  concept: "Concept",
  archived: "Archived",
} as const;

/** Bespoke R3F scenes registered in code (src/components/scenes). The admin picks one by key. */
export const SCENE_KEYS = { generic: "Generic model stage" } as const;
export type SceneKey = keyof typeof SCENE_KEYS;

export const LIGHTING_PRESETS = { studio: "Studio", soft: "Soft", contrast: "Contrast" } as const;
export type LightingPreset = keyof typeof LIGHTING_PRESETS;
export const CAMERA_ANGLES = { front: "Front", "three-quarter": "Three-quarter", top: "High angle" } as const;
export type CameraAngle = keyof typeof CAMERA_ANGLES;

export const SKILL_GROUPS = { "3d": "3D and visualization", web: "Web and software", infra: "Infrastructure", ai: "AI" } as const;

export const BOOK_STATUS = { reading: "Reading", finished: "Finished", want: "Want to read", abandoned: "Set aside" } as const;
export type BookStatus = keyof typeof BOOK_STATUS;

/** Studio backdrop. Render Blender scenes and capture posters against this exact value. */
export const SWEEP = "#e3e6e8";

/** Model budgets after optimisation (bytes). Tune once real assets arrive. */
export const MODEL_BUDGET = { soft: 5 * 1024 * 1024, hard: 10 * 1024 * 1024, maxTexture: 2048 } as const;

export const toOptions = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));
