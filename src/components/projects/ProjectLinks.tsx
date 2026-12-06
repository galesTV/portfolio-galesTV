import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

function accessibleLinkName(label: string, projectTitle: string) {
  const normalizedLabel = label.toLocaleLowerCase("pt-BR");
  const normalizedTitle = projectTitle.toLocaleLowerCase("pt-BR");
  return normalizedLabel.includes(normalizedTitle) ? label : `${label} — ${projectTitle}`;
}

export function ProjectLinks({ project }: { project: Project }) {
  const hasCuratedLinks = Boolean(
    project.primaryLink || project.secondaryLink || project.evidenceLinks?.length,
  );

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-5 text-sm">
        {project.primaryLink && (
          <a
            href={project.primaryLink.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={accessibleLinkName(project.primaryLink.label, project.title)}
            className="inline-flex min-h-11 items-center gap-2 bg-accent px-5 py-3 font-medium text-accent-foreground transition-colors hover:bg-text-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {project.primaryLink.label} <ArrowUpRight size={15} />
          </a>
        )}
        {project.secondaryLink && (
          <a
            href={project.secondaryLink.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={accessibleLinkName(project.secondaryLink.label, project.title)}
            className="inline-flex min-h-11 items-center gap-2 border-b border-text-primary pb-1 transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {project.secondaryLink.label} <ArrowUpRight size={14} />
          </a>
        )}
        {!hasCuratedLinks && project.backendRepo && <a href={project.backendRepo} target="_blank" rel="noopener noreferrer" aria-label={accessibleLinkName("Backend", project.title)} className="inline-flex min-h-11 items-center gap-2 border-b border-text-primary pb-1 transition-colors hover:border-accent hover:text-accent">Backend <ArrowUpRight size={14} /></a>}
        {!hasCuratedLinks && project.frontendRepo && <a href={project.frontendRepo} target="_blank" rel="noopener noreferrer" aria-label={accessibleLinkName("Frontend", project.title)} className="inline-flex min-h-11 items-center gap-2 border-b border-text-primary pb-1 transition-colors hover:border-accent hover:text-accent">Frontend <ArrowUpRight size={14} /></a>}
        {!hasCuratedLinks && project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={accessibleLinkName("Ver projeto", project.title)} className="inline-flex min-h-11 items-center gap-2 border-b border-text-primary pb-1 transition-colors hover:border-accent hover:text-accent">Ver projeto <ArrowUpRight size={14} /></a>}
      </div>

      {project.evidenceLinks?.length ? (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text-secondary">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            Evidências
          </span>
          {project.evidenceLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={accessibleLinkName(link.label, project.title)}
              className="inline-flex min-h-11 items-center gap-1.5 underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-6"
            >
              {link.label} <ArrowUpRight size={11} />
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}
