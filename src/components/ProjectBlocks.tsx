import type { SerializedEditorState } from "lexical";
import type { Project } from "@/payload-types";
import { aspectClass, asMedia, asModel, mediaUrl } from "@/lib/format";
import BeforeAfter from "./BeforeAfter";
import { EmbedDemo } from "./EmbedDemo";
import Immersive from "./Immersive";
import MediaImage from "./MediaImage";
import RichText from "./RichText";
import Turntable from "./Turntable";

const TEXT_HEADINGS: Record<string, string> = {
  context: "Context",
  process: "Process",
  reflection: "What I would do differently",
  other: "",
};

export default function ProjectBlocks({ blocks }: { blocks?: Project["layout"] }) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="mt-16 space-y-16">
      {blocks.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`;

        switch (block.blockType) {
          case "text": {
            const heading = block.heading || TEXT_HEADINGS[block.kind ?? "context"];
            return (
              <section key={key} className="grid gap-4 border-t border-hair pt-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  {heading ? <h2 className="font-display text-xl font-semibold text-ink">{heading}</h2> : null}
                </div>
                <div className="md:col-span-8">
                  <RichText data={block.body as SerializedEditorState} />
                </div>
              </section>
            );
          }

          case "gallery":
          case "screenshots": {
            const images = (block.images ?? []).map(asMedia).filter((m): m is NonNullable<typeof m> => Boolean(m));
            if (images.length === 0) return null;
            const ratio = aspectClass(block.aspect);
            return (
              <figure key={key} className="space-y-3">
                <div className={`grid gap-4 ${images.length === 1 ? "grid-cols-1" : "md:grid-cols-2"}`}>
                  {images.map((img) => (
                    <div key={img.id} className={`relative ${ratio} w-full overflow-hidden border border-hair bg-sweep`}>
                      <MediaImage
                        media={img}
                        size={images.length === 1 ? "large" : "card"}
                        sizes={images.length === 1 ? "(max-width: 768px) 100vw, 90vw" : "(max-width: 768px) 100vw, 45vw"}
                      />
                    </div>
                  ))}
                </div>
                {block.caption ? <figcaption className="text-sm text-graphite">{block.caption}</figcaption> : null}
              </figure>
            );
          }

          case "turntable": {
            const frames = (block.frames ?? [])
              .map(asMedia)
              .map((m) => {
                const url = mediaUrl(m, "large");
                return m && url ? { url, alt: m.alt || "Turntable frame" } : null;
              })
              .filter((f): f is { url: string; alt: string } => Boolean(f));
            if (frames.length === 0) return null;
            return (
              <figure key={key} className="space-y-3">
                <Turntable frames={frames} label={block.caption || "Interactive turntable"} aspectClass="aspect-[4/3]" />
                {block.caption ? <figcaption className="text-sm text-graphite">{block.caption}</figcaption> : null}
              </figure>
            );
          }

          case "modelStage": {
            const model = asModel(block.model);
            if (!model?.url) return null;
            const poster = asMedia(model.poster);
            const posterUrl = mediaUrl(poster, "large") ?? undefined;
            return (
              <figure key={key} className="space-y-3">
                <Immersive
                  src={model.url}
                  label={model.title || "3D model"}
                  posterUrl={posterUrl}
                  sceneKey={block.sceneKey}
                  lighting={block.lighting}
                  camera={block.camera}
                  autoRotate={block.autoRotate}
                  onDemand
                  fallback={
                    poster ? (
                      <div className="relative h-full w-full">
                        <MediaImage media={poster} size="large" sizes="(max-width: 768px) 100vw, 90vw" className="object-contain" />
                      </div>
                    ) : (
                      <div className="grid h-full place-items-center p-6 text-sm text-graphite">
                        Static poster pending for {model.title}.
                      </div>
                    )
                  }
                />
                {block.caption ? <figcaption className="text-sm text-graphite">{block.caption}</figcaption> : null}
              </figure>
            );
          }

          case "compare": {
            const before = asMedia(block.before);
            const after = asMedia(block.after);
            const beforeUrl = mediaUrl(before, "large");
            const afterUrl = mediaUrl(after, "large");
            if (!beforeUrl || !afterUrl) return null;
            return (
              <figure key={key} className="space-y-3">
                <BeforeAfter
                  beforeUrl={beforeUrl}
                  beforeAlt={before?.alt || block.beforeLabel || "Before"}
                  beforeLabel={block.beforeLabel || "Wireframe"}
                  afterUrl={afterUrl}
                  afterAlt={after?.alt || block.afterLabel || "After"}
                  afterLabel={block.afterLabel || "Render"}
                />
                {block.caption ? <figcaption className="text-sm text-graphite">{block.caption}</figcaption> : null}
              </figure>
            );
          }

          case "architecture": {
            const diagram = asMedia(block.diagram);
            if (!diagram) return null;
            return (
              <section key={key} className="space-y-6 border-t border-hair pt-8">
                <h2 className="font-display text-xl font-semibold text-ink">Architecture</h2>
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-hair bg-sweep">
                  <MediaImage media={diagram} size="large" sizes="(max-width: 768px) 100vw, 90vw" className="object-contain p-4" />
                </div>
                {block.notes ? <RichText data={block.notes as SerializedEditorState} /> : null}
              </section>
            );
          }

          case "video": {
            const file = asMedia(block.file);
            if (!file?.url) return null;
            const poster = asMedia(block.poster);
            const ratio = aspectClass(block.aspect);
            return (
              <figure key={key} className="space-y-3">
                <div className={`relative ${ratio} w-full overflow-hidden border border-hair bg-sweep`}>
                  <video
                    src={file.url}
                    poster={mediaUrl(poster, "large") ?? undefined}
                    autoPlay={Boolean(block.loop)}
                    loop={Boolean(block.loop)}
                    muted={Boolean(block.loop)}
                    playsInline
                    controls={!block.loop}
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                {block.caption ? <figcaption className="text-sm text-graphite">{block.caption}</figcaption> : null}
              </figure>
            );
          }

          case "demo": {
            if (block.embed) {
              return <EmbedDemo key={key} url={block.url} label={block.label || "Live demo"} note={block.note} />;
            }
            return (
              <div key={key} className="plate flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="font-medium text-ink">{block.label || "Live demo"}</p>
                  {block.note ? <p className="mt-1 text-sm text-graphite">{block.note}</p> : null}
                </div>
                <a href={block.url} target="_blank" rel="noreferrer noopener" className="text-sm underline underline-offset-4">
                  Open demo
                </a>
              </div>
            );
          }

          case "transcript": {
            return (
              <section key={key} className="border-t border-hair pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-ink">Scripted replay</h2>
                  <p className="text-xs text-graphite">{block.disclaimer}</p>
                </div>
                <ol className="mt-6 space-y-4">
                  {(block.messages ?? []).map((m, idx) => (
                    <li key={m.id ?? idx} className="plate">
                      <div className="text-xs font-medium text-graphite">{m.role === "user" ? "Visitor" : "Agent"}</div>
                      <p className="mt-2 max-w-prose whitespace-pre-line text-sm text-ink">{m.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          }

          case "results": {
            const items = block.items ?? [];
            if (items.length === 0) return null;
            return (
              <section key={key} className="border-t border-hair pt-8">
                <h2 className="font-display text-xl font-semibold text-ink">Measured results</h2>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, idx) => (
                    <div key={item.id ?? idx} className="plate">
                      <dt className="text-sm text-graphite">{item.label}</dt>
                      <dd className="mt-2 font-display text-3xl font-semibold text-ink tabular">{item.value}</dd>
                      {item.source ? <dd className="mt-2 text-xs text-graphite">{item.source}</dd> : null}
                    </div>
                  ))}
                </dl>
              </section>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
