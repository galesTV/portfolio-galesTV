import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectGallery({ project }: { project: Project }) {
  if (project.gallery?.length) {
    return (
      <section className="border-b border-border py-12 md:py-16">
        <div className="grid gap-6">
          {project.gallery.map((item, idx) => (
            <figure key={idx}>
              <div className="relative overflow-hidden border border-border bg-surface">
                <Image src={item.url} alt={item.caption || `${project.title} — imagem ${idx + 1}`} width={1200} height={675} className="h-auto w-full object-cover" priority={idx === 0} />
              </div>
              {item.caption && <figcaption className="mt-3 flex gap-3 font-mono text-[11px] leading-5 text-text-muted"><span className="text-accent">0{idx + 1}</span><span>{item.caption}</span></figcaption>}
            </figure>
          ))}
        </div>
      </section>
    );
  }

  if (!project.imageUrl) return null;

  return (
    <section className="border-b border-border py-12 md:py-16">
      <div className="relative aspect-video overflow-hidden border border-border bg-surface">
        <Image src={project.imageUrl} alt={project.title} fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover object-top" priority />
      </div>
    </section>
  );
}
