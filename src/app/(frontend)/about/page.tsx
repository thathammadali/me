import type { Metadata } from "next";
import Link from "next/link";
import type { SerializedEditorState } from "lexical";
import MediaImage from "@/components/MediaImage";
import { StudioTiltFrame } from "@/components/motion/Primitives";
import RichText from "@/components/RichText";
import { getIconAccent, StudioIcon } from "@/components/StudioIcon";
import { getExperience, getSite, getSkills } from "@/lib/content";
import { asMedia, formatMonthYear, mediaUrl } from "@/lib/format";
import { SKILL_GROUPS } from "@/lib/types";
import type { Experience, Project } from "@/payload-types";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience and evidence-linked skills.",
};

const KIND_LABELS: Record<string, string> = {
  work: "Work",
  founder: "Founder",
  freelance: "Freelance",
  education: "Education",
};

function joinedProjects(join?: { docs?: (number | Project)[] | null } | null): Project[] {
  return (join?.docs ?? []).filter(
    (d): d is Project => typeof d === "object" && d !== null && "slug" in d && d._status === "published",
  );
}

function joinedExperience(join?: { docs?: (number | Experience)[] | null } | null): Experience[] {
  return (join?.docs ?? []).filter(
    (d): d is Experience => typeof d === "object" && d !== null && "organization" in d,
  );
}

export default async function AboutPage() {
  const [site, experience, skills] = await Promise.all([getSite(), getExperience(), getSkills()]);
  const portrait = asMedia(site.portrait);
  const cv = asMedia(site.cv);
  const cvUrl = mediaUrl(cv);

  const groupedSkills = Object.entries(SKILL_GROUPS)
    .map(([key, label]) => ({
      key,
      label,
      items: skills.filter((s) => s.group === key),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <header className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="space-y-6 md:col-span-7">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">About</h1>
          {site.roleLine ? <p className="max-w-prose text-lg text-graphite">{site.roleLine}</p> : null}
          {site.intro ? (
            <RichText data={site.intro as SerializedEditorState} />
          ) : (
            <p className="max-w-prose text-graphite">
              Computer science undergraduate working across 3D product visualization, augmented reality and full-stack software.
              Add your biography in Admin under Site settings.
            </p>
          )}
          <div className="flex flex-wrap gap-6 pt-2 text-sm">
            {cvUrl ? (
              <a href={cvUrl} target="_blank" rel="noreferrer noopener" className="border border-ink bg-ink px-4 py-2 font-medium text-sweep">
                Download CV
              </a>
            ) : null}
            <Link href="/contact" className="self-center underline underline-offset-4">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          {portrait ? (
            <StudioTiltFrame showCoords className="aspect-[4/5] w-full">
              <div className="relative h-full w-full overflow-hidden border border-hair bg-sweep">
                <MediaImage media={portrait} size="large" sizes="(max-width: 768px) 100vw, 40vw" priority className="object-cover object-top" />
              </div>
            </StudioTiltFrame>
          ) : null}
        </div>
      </header>

      {/* Experience */}
      <section id="experience" aria-labelledby="experience-heading" className="mt-20 border-t border-hair pt-14">
        <h2 id="experience-heading" className="font-display text-2xl font-semibold text-ink md:text-3xl">
          Experience
        </h2>

        {experience.length === 0 ? (
          <div className="plate mt-8 max-w-xl text-sm text-graphite">
            No experience entries added yet. Add roles (including Atarion Solutions) in Admin under Experience.
          </div>
        ) : (
          <ol className="mt-8 divide-y divide-hair border-y border-hair">
            {experience.map((entry) => {
              const projects = joinedProjects(entry.projects);
              const start = formatMonthYear(entry.start);
              const end = entry.current ? "Present" : formatMonthYear(entry.end);
              const range = start ? (end ? `${start} – ${end}` : start) : "";

              return (
                <li key={entry.id} className="grid gap-4 py-7 md:grid-cols-12">
                  <div className="text-sm text-graphite tabular md:col-span-4">
                    {range ? <div>{range}</div> : null}
                    <div className="mt-1 flex flex-wrap gap-x-3 text-xs">
                      {entry.kind ? <span>{KIND_LABELS[entry.kind] ?? entry.kind}</span> : null}
                      {entry.location ? <span>{entry.location}</span> : null}
                    </div>
                  </div>

                  <div className="space-y-3 md:col-span-8">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{entry.role}</h3>
                      <p className="text-sm text-graphite">{entry.organization}</p>
                    </div>
                    {entry.summary ? <p className="max-w-prose text-sm text-ink">{entry.summary}</p> : null}
                    {entry.body ? <RichText data={entry.body as SerializedEditorState} className="text-sm" /> : null}

                    {projects.length > 0 ? (
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-1 text-xs">
                        <span className="text-graphite">Related work:</span>
                        {projects.map((p) => (
                          <Link key={p.id} href={`/work/${p.type}/${p.slug}`} className="text-ink underline underline-offset-4">
                            {p.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}

                    {entry.links && entry.links.length > 0 ? (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs">
                        {entry.links.map((l) => (
                          <a
                            key={l.id ?? l.url}
                            href={l.url}
                            target={l.url.startsWith("http") ? "_blank" : undefined}
                            rel={l.url.startsWith("http") ? "noreferrer noopener" : undefined}
                            className="text-ink underline decoration-hair underline-offset-4 hover:decoration-ink"
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* Skills: no percentage bars; each skill links directly to its evidence */}
      <section id="skills" aria-labelledby="skills-heading" className="mt-20 border-t border-hair pt-14">
        <div className="max-w-2xl">
          <h2 id="skills-heading" className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Skills and evidence
          </h2>
          <p className="mt-2 text-sm text-graphite">
            Every skill listed here links back to the projects and experience where it was used.
          </p>
        </div>

        {groupedSkills.length === 0 ? (
          <div className="plate mt-8 max-w-xl text-sm text-graphite">
            No skills added yet. Add skills in Admin under Skills and link them from projects or experience.
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {groupedSkills.map((group) => (
              <div key={group.key}>
                <h3 className="font-display text-lg font-semibold text-ink">{group.label}</h3>
                <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((skill, idx) => {
                    const evidenceProjects = joinedProjects(skill.projects);
                    const evidenceExperience = joinedExperience(skill.experience);
                    const accent = getIconAccent(skill.name, skill.group);

                    return (
                      <li
                        key={skill.id}
                        id={`skill-${skill.slug}`}
                        className="flex flex-col overflow-hidden border border-hair bg-sweep/70 backdrop-blur-sm"
                      >
                        <div className="flex items-center justify-between border-b border-hair px-4 py-2 text-xs tabular">
                          <span className="font-medium text-ink">{String(idx + 1).padStart(2, "0")}</span>
                          <span className="text-graphite">{group.label}</span>
                        </div>

                        <div className="grid flex-1 grid-cols-[5rem_1fr]">
                          <div
                            className="flex items-center justify-center border-r border-hair p-4"
                            style={{ backgroundColor: `color-mix(in srgb, ${accent} 10%, transparent)` }}
                          >
                            <StudioIcon name={skill.name} category={skill.group} className="h-9 w-9" />
                          </div>

                          <div className="flex flex-col justify-between gap-3 p-4">
                            <div>
                              <div className="font-display text-base font-semibold text-ink">{skill.name}</div>
                              {skill.description ? <p className="mt-1.5 text-xs leading-relaxed text-graphite">{skill.description}</p> : null}
                            </div>

                            <div className="space-y-2 border-t border-hair pt-2.5 text-xs">
                              {evidenceProjects.length > 0 || evidenceExperience.length > 0 ? (
                                <div className="flex flex-wrap gap-x-3 gap-y-1">
                                  {evidenceProjects.map((p) => (
                                    <Link
                                      key={p.id}
                                      href={`/work/${p.type}/${p.slug}`}
                                      className="text-ink underline decoration-hair underline-offset-4 hover:decoration-ink"
                                    >
                                      {p.title}
                                    </Link>
                                  ))}
                                  {evidenceExperience.map((e) => (
                                    <a
                                      key={e.id}
                                      href="#experience"
                                      className="text-graphite underline decoration-hair underline-offset-4 hover:text-ink"
                                    >
                                      {e.organization}
                                    </a>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-graphite">No linked evidence yet</span>
                              )}

                              {skill.links && skill.links.length > 0 ? (
                                <div className="flex flex-wrap gap-x-3 gap-y-1">
                                  {skill.links.map((l) => (
                                    <a
                                      key={l.id ?? l.url}
                                      href={l.url}
                                      target={l.url.startsWith("http") ? "_blank" : undefined}
                                      rel={l.url.startsWith("http") ? "noreferrer noopener" : undefined}
                                      className="text-graphite underline underline-offset-4 hover:text-ink"
                                    >
                                      {l.label}
                                    </a>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
