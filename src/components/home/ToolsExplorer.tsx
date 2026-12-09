"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { STUDIO_EASE } from "@/components/motion/Primitives";
import { getIconAccent, StudioIcon } from "@/components/StudioIcon";
import { SectionIntro } from "./HomeMotion";

export type ToolItem = {
  id: number;
  name: string;
  category: string;
  categoryLabel: string;
  purpose?: string | null;
  links?: { label: string; url: string; id?: string | null }[] | null;
};

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "3d", label: "3D" },
  { key: "web", label: "Web" },
  { key: "infra", label: "Infrastructure" },
  { key: "ai", label: "AI" },
] as const;

export default function ToolsExplorer({
  tools,
  index = "04",
  label = "What I build with",
  heading = "The studio bench behind every frame and deploy.",
  subtitle = "The modeling suites, rendering pipelines, frameworks and containers I reach for daily.",
}: {
  tools: ToolItem[];
  index?: string;
  label?: string | null;
  heading?: string;
  subtitle?: string | null;
}) {
  const [active, setActive] = useState<string>("all");
  const [hasFiltered, setHasFiltered] = useState(false);

  const availableTabs = CATEGORY_TABS.filter(
    (t) => t.key === "all" || tools.some((tool) => tool.category === t.key),
  );
  const filtered = active === "all" ? tools : tools.filter((t) => t.category === active);

  return (
    <section aria-labelledby="tools-home-heading" className="mt-24">
      <SectionIntro id="tools-home-heading" index={index} label={label} heading={heading} subtitle={subtitle} />

      <motion.div
        role="tablist"
        aria-label="Filter tools by category"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: 0.16, ease: STUDIO_EASE }}
        className="mt-8 flex flex-wrap gap-2 border-y border-hair py-3.5 text-sm"
      >
        {availableTabs.map((tab) => {
          const count = tab.key === "all" ? tools.length : tools.filter((t) => t.category === tab.key).length;
          const isSelected = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setHasFiltered(true);
                setActive(tab.key);
              }}
              className={`relative border px-3.5 py-1.5 tabular transition-colors duration-200 ${
                isSelected ? "border-ink text-sweep" : "border-hair text-ink hover:border-ink/60"
              }`}
            >
              {isSelected ? (
                <motion.span
                  layoutId="tools-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-ink"
                />
              ) : null}
              <span className="relative z-10 flex items-baseline gap-2">
                <span>{tab.label}</span>
                <span className={`text-xs ${isSelected ? "text-sweep/75" : "text-graphite"}`}>{count}</span>
              </span>
            </button>
          );
        })}
      </motion.div>

      {filtered.length === 0 ? (
        <div className="plate mt-8 max-w-xl text-sm text-graphite">
          No tools added yet. Add tools in Admin under Tools.
        </div>
      ) : (
        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((tool, index) => {
              const accent = getIconAccent(tool.name, tool.category);
              return (
                <motion.li
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  animate={hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: hasFiltered ? 0.28 : 0.62,
                    delay: hasFiltered ? 0 : Math.min(index * 0.05, 0.35),
                    ease: STUDIO_EASE,
                  }}
                  className="flex flex-col overflow-hidden border border-hair bg-sweep/70 backdrop-blur-sm transition-colors duration-200 hover:border-ink"
                >
                  {/* Top row: number left-aligned, type/category right-aligned */}
                  <div className="flex items-center justify-between border-b border-hair px-4 py-2 text-xs tabular">
                    <span className="font-medium text-ink">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-graphite">{tool.categoryLabel}</span>
                  </div>

                  {/* Body: full-height colored icon bay on the left + name & description on the right */}
                  <div className="grid flex-1 grid-cols-[5.25rem_1fr]">
                    <div
                      className="flex items-center justify-center border-r border-hair p-4"
                      style={{ backgroundColor: `color-mix(in srgb, ${accent} 10%, transparent)` }}
                    >
                      <StudioIcon name={tool.name} category={tool.category} className="h-9 w-9" />
                    </div>

                    <div className="flex flex-col justify-between gap-3 p-4">
                      <div>
                        <h3 className="font-display text-base font-semibold leading-snug text-ink">{tool.name}</h3>
                        {tool.purpose ? (
                          <p className="mt-1.5 text-xs leading-relaxed text-graphite">{tool.purpose}</p>
                        ) : null}
                      </div>

                      {tool.links && tool.links.length > 0 ? (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-hair pt-2.5 text-xs">
                          {tool.links.map((l) => (
                            <a
                              key={l.id ?? l.url}
                              href={l.url}
                              target={l.url.startsWith("http") ? "_blank" : undefined}
                              rel={l.url.startsWith("http") ? "noreferrer noopener" : undefined}
                              className="text-ink underline decoration-hair underline-offset-4 hover:decoration-signal"
                            >
                              {l.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}
    </section>
  );
}
