import Image from "next/image";
import type { EditorialProjectMedia as EditorialProjectMediaType } from "@/data/projects";

export function EditorialProjectMedia({
  media,
  sizes,
}: {
  media: EditorialProjectMediaType;
  sizes: string;
}) {
  const presentation = media.presentation;
  const [ratioWidth, ratioHeight] =
    presentation.mode === "natural"
      ? [media.width, media.height]
      : presentation.aspectRatio;
  const fitClass =
    presentation.mode === "cover" ? "object-cover" : "object-contain";
  const positionClass =
    presentation.mode !== "natural" && presentation.position === "top"
      ? "object-top"
      : "object-center";

  return (
    <figure className="min-w-0">
      <div
        className="relative overflow-hidden border border-border bg-surface"
        style={{ aspectRatio: `${ratioWidth} / ${ratioHeight}` }}
      >
        <Image
          src={media.url}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          className={`h-full w-full ${fitClass} ${positionClass}`}
        />
      </div>
      <figcaption className="mt-3">
        <span className="block text-xs leading-5 text-text-secondary">
          {media.caption}
        </span>
        <span className="mt-1 block font-mono text-[9px] uppercase leading-4 tracking-[0.1em] text-text-muted">
          {media.evidenceNote}
        </span>
      </figcaption>
    </figure>
  );
}
