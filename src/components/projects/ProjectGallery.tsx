import Image from "next/image";
import type { Project, ProjectGalleryItem, ProjectGalleryKind } from "@/data/projects";

const kindWidthClasses: Record<ProjectGalleryKind, string> = {
  "horizontal-web": "max-w-[1000px]",
  "vertical-mobile": "max-w-[420px]",
  "multi-screen": "max-w-[1000px]",
  "terminal-evidence": "max-w-[880px]",
  "documentary-photo": "max-w-[520px]",
  "design-prototype": "max-w-[920px]",
  "experimental-cv": "max-w-[920px]",
};

function kindOf(item: ProjectGalleryItem): ProjectGalleryKind {
  return item.kind ?? "horizontal-web";
}

function dimensionsOf(item: ProjectGalleryItem) {
  return {
    width: item.width ?? 1200,
    height: item.height ?? 675,
  };
}

function sizesFor(kind: ProjectGalleryKind, compact = false) {
  if (compact) {
    return "(max-width: 767px) calc(100vw - 5rem), (max-width: 1023px) 42vw, 520px";
  }

  switch (kind) {
    case "vertical-mobile":
      return "(max-width: 500px) calc(100vw - 3rem), 320px";
    case "terminal-evidence":
      return "(max-width: 880px) 720px, 880px";
    case "documentary-photo":
      return "(max-width: 520px) calc(100vw - 3rem), 520px";
    case "design-prototype":
    case "experimental-cv":
      return "(max-width: 920px) calc(100vw - 3rem), 920px";
    default:
      return "(max-width: 1000px) calc(100vw - 3rem), 1000px";
  }
}

function TextAlternativeDisclosure({ item }: { item: ProjectGalleryItem }) {
  if (!item.textAlternative) return null;

  const typeLabel = item.textAlternative.type === "transcript" ? "Transcrição literal" : "Descrição textual equivalente";

  return (
    <details className="border-t border-border">
      <summary className="cursor-pointer px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        {item.textAlternative.summary}
      </summary>
      <div className="border-t border-border px-3 py-4 md:px-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">{typeLabel}</p>
        <div className="mt-4 grid gap-5">
          {item.textAlternative.sections.map((section) => (
            <div key={section.title} className="min-w-0">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary">{section.title}</h4>
              <pre className="mt-2 max-w-full whitespace-pre-wrap break-words font-mono text-[11px] leading-[1.55] text-text-secondary">
                {section.content}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

function GalleryFigure({
  item,
  index,
  project,
  compact = false,
}: {
  item: ProjectGalleryItem;
  index: number;
  project: Project;
  compact?: boolean;
}) {
  const kind = kindOf(item);
  const { width, height } = dimensionsOf(item);
  const alt = item.alt ?? item.caption ?? `${project.title} — imagem ${index + 1}`;
  const isTerminalEvidence = kind === "terminal-evidence";
  const shouldLoadEagerly = index === 0 && project.galleryPlacement !== "afterSolution";

  const image = (
    <Image
      src={item.url}
      alt={alt}
      width={width}
      height={height}
      sizes={sizesFor(kind, compact)}
      className={`h-auto w-full ${item.fit === "cover" ? "object-cover" : "object-contain"}`}
      loading={shouldLoadEagerly ? "eager" : "lazy"}
      fetchPriority={shouldLoadEagerly ? "high" : "auto"}
      unoptimized={isTerminalEvidence}
    />
  );

  return (
    <figure className={`w-full min-w-0 ${compact ? "" : `mx-auto ${kindWidthClasses[kind]}`}`}>
      {isTerminalEvidence ? (
        <div className="border border-border bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            <span className="text-text-primary">{item.eyebrow ?? "Evidência técnica"}</span>
            <span>rolagem interna em telas estreitas</span>
          </div>
          <div
            className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            role="group"
            aria-label={`${item.eyebrow ?? "Evidência técnica"} ${index + 1} de ${project.title}; use rolagem horizontal em viewports estreitas`}
            tabIndex={0}
          >
            <div className="min-w-[720px]">{image}</div>
          </div>
          <TextAlternativeDisclosure item={item} />
        </div>
      ) : (
        <div className={`overflow-hidden border border-border bg-surface ${kind === "vertical-mobile" ? "mx-auto max-w-[320px]" : ""}`}>
          {image}
        </div>
      )}

      {(item.caption || item.evidenceNote) && (
        <figcaption className="mt-3 flex gap-3 font-mono text-[11px] leading-[1.55] text-text-secondary">
          <span className="shrink-0 text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span>
            {item.caption && <span>{item.caption}</span>}
            {item.evidenceNote && (
              <span className="mt-1 block text-text-secondary">
                <span className="text-text-primary">Nota de evidência:</span> {item.evidenceNote}
              </span>
            )}
            {isTerminalEvidence && (
              <span className="mt-1 block text-text-secondary lg:hidden">
                Role horizontalmente dentro do quadro para ler a evidência sem reduzir a escala.
              </span>
            )}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

function GroupHeader({
  title,
  note,
}: {
  title?: string;
  note?: string;
}) {
  if (!title && !note) return null;

  return (
    <div className="max-w-3xl">
      {title && (
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-text-primary">{title}</h3>
      )}
      {note && <p className="mt-3 text-sm leading-6 text-text-secondary">{note}</p>}
    </div>
  );
}

type GalleryEntry =
  | { type: "item"; item: ProjectGalleryItem; index: number }
  | {
      type: "group";
      key: string;
      items: Array<{ item: ProjectGalleryItem; index: number }>;
    };

function entriesFor(gallery: ProjectGalleryItem[]): GalleryEntry[] {
  const entries: GalleryEntry[] = [];

  gallery.forEach((item, index) => {
    const previous = entries[entries.length - 1];
    if (item.group && previous?.type === "group" && previous.key === item.group) {
      previous.items.push({ item, index });
      return;
    }

    if (item.group) {
      entries.push({ type: "group", key: item.group, items: [{ item, index }] });
      return;
    }

    entries.push({ type: "item", item, index });
  });

  return entries;
}

function EditorialGroup({
  entry,
  project,
}: {
  entry: Extract<GalleryEntry, { type: "group" }>;
  project: Project;
}) {
  const first = entry.items[0].item;
  const layout = first.layout ?? "stack";

  if (layout === "media-context") {
    return (
      <div className="border border-border bg-surface/40 p-4 md:p-6">
        <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center">
          {entry.items.map(({ item, index }) => (
            <GalleryFigure key={`${item.url}-${index}`} item={item} index={index} project={project} />
          ))}
          <div className="border-l border-border pl-5 lg:pl-8">
            <GroupHeader title={first.groupTitle} note={first.groupNote} />
            <p className="mt-5 font-mono text-[11px] leading-[1.55] text-text-muted">
              A captura preserva a proporção mobile e o contexto editorial evita isolá-la como uma peça decorativa.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border bg-surface/40 p-4 md:p-6">
      <GroupHeader title={first.groupTitle} note={first.groupNote} />
      <div
        className={`mt-7 grid gap-8 ${
          layout === "grid" ? "md:grid-cols-2 md:gap-x-5" : "md:gap-10"
        }`}
      >
        {entry.items.map(({ item, index }, position) => (
          <div
            key={`${item.url}-${index}`}
            className={`min-w-0 ${layout === "grid" && position === 2 ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[520px]" : ""}`}
          >
            <GalleryFigure item={item} index={index} project={project} compact={layout === "grid"} />
          </div>
        ))}
      </div>
    </div>
  );
}

function LegacyProjectGallery({ project }: { project: Project }) {
  if (!project.gallery?.length) return null;

  return (
    <section className="border-b border-border py-12 md:py-16">
      <div className="grid gap-6">
        {project.gallery.map((item, idx) => (
          <figure key={idx}>
            <div className="relative overflow-hidden border border-border bg-surface">
              <Image
                src={item.url}
                alt={item.caption || `${project.title} — imagem ${idx + 1}`}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
              />
            </div>
            {item.caption && (
              <figcaption className="mt-3 flex gap-3 font-mono text-[11px] leading-5 text-text-muted">
                <span className="text-accent">0{idx + 1}</span>
                <span>{item.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  if (project.gallery?.length) {
    if (!project.gallery.some((item) => item.kind)) {
      return <LegacyProjectGallery project={project} />;
    }

    const headingId = `${project.slug}-gallery-heading`;

    return (
      <section aria-labelledby={headingId} className="border-b border-border py-12 md:py-16">
        <h2 id={headingId} className="sr-only">Galeria de evidências de {project.title}</h2>
        <div className="grid gap-10 md:gap-12">
          {entriesFor(project.gallery).map((entry) =>
            entry.type === "group" ? (
              <EditorialGroup key={entry.key} entry={entry} project={project} />
            ) : (
              <GalleryFigure key={`${entry.item.url}-${entry.index}`} item={entry.item} index={entry.index} project={project} />
            ),
          )}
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
