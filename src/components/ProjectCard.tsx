import Link from "next/link";
import type { Project } from "@/payload-types";
import { asMedia, asModel } from "@/lib/format";
import { PROJECT_STATUS, WORK_TYPES } from "@/lib/types";
import MediaImage from "./MediaImage";
import { ParallaxMedia } from "./motion/Primitives";

export default function ProjectCard({
  project,
  lead = false,
  priority = false,
}: {
  project: Project;
  lead?: boolean;
  priority?: boolean;
}) {
  const model = asModel(project.model);
  const image = asMedia(project.hero) ?? asMedia(model?.poster);
  const href = `/work/${project.type}/${project.slug}`;

  return (
    <article className={`border border-hair ${lead ? "grid md:grid-cols-12" : "flex flex-col"}`}>
      <Link
        href={href}
        className={`relative block overflow-hidden bg-sweep ${
          lead ? "aspect-[4/3] border-b border-hair md:col-span-7 md:aspect-[16/10] md:border-r md:border-b-0" : "aspect-[4/3] border-b border-hair"
        }`}
      >
        {image ? (
          <ParallaxMedia>
            <MediaImage
              media={image}
              size={lead ? "large" : "card"}
              sizes={lead ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 33vw"}
              priority={priority}
            />
          </ParallaxMedia>
        ) : (
          <div className="grid h-full place-items-center p-6 text-xs text-graphite">Media pending</div>
        )}
      </Link>

      <div className={`flex flex-col justify-between p-5 ${lead ? "md:col-span-5 md:p-7" : ""}`}>
        <div>
          <div className="flex items-baseline justify-between gap-4 text-xs text-graphite tabular">
            <span>{WORK_TYPES[project.type]}</span>
            <span>{project.year ?? (project.status ? PROJECT_STATUS[project.status] : "")}</span>
          </div>
          <h3 className={`mt-2 font-display font-semibold text-ink ${lead ? "text-2xl md:text-3xl" : "text-xl"}`}>
            <Link href={href} className="underline-offset-4 hover:underline">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-prose text-sm text-graphite">{project.summary}</p>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-hair pt-3 text-xs tabular">
          {project.role ? (
            <div>
              <dt className="text-graphite">Role</dt>
              <dd className="text-ink">{project.role}</dd>
            </div>
          ) : null}
          {project.status ? (
            <div>
              <dt className="text-graphite">Status</dt>
              <dd className="text-ink">{PROJECT_STATUS[project.status]}</dd>
            </div>
          ) : null}
          {model?.stats?.triangles ? (
            <div>
              <dt className="text-graphite">Geometry</dt>
              <dd className="text-ink">{model.stats.triangles.toLocaleString()} tris</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </article>
  );
}
