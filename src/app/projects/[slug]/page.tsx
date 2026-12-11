import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { CaseStudyAfterGallery, CaseStudyBeforeGallery, CaseStudyFull, ProjectCaseTail, ProjectTechnicalFigure } from "@/components/projects/CaseStudyContent";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectLinks } from "@/components/projects/ProjectLinks";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const params = await props.params;
  const project = projects.find((p) => p.slug === params.slug);
  if (project) {
    return pageMetadata({
      title: `${project.title} — Gael Guzman`,
      description: project.metadata?.description ?? project.description,
      path: `/projects/${project.slug}`,
      type: "article",
    });
  }

  return {
    title: "Página não encontrada — Gael Guzman",
    description: "A página que você procura não existe ou pode ter sido movida.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ProjectDetails(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const galleryAfterSolution = project.galleryPlacement === "afterSolution";

  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-12">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <ArrowLeft size={15} /> Voltar para projetos
        </Link>

        <header className="border-b border-border pb-14 pt-16 md:pb-20 md:pt-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-end">
            <div>
              <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                <span>{project.contextLabel ?? "Projeto"}</span>
                <span>{project.period}</span>
              </div>
              <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.04em] md:text-7xl">{project.title}</h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-text-secondary md:text-xl">{project.tagline}</p>
            </div>
            <div className="border-l border-border pl-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">Meu papel</p>
              <p className="mt-3 text-sm leading-6 text-text-primary">{project.role}</p>
            </div>
          </div>

          <ProjectLinks project={project} />
        </header>

        {!galleryAfterSolution && <ProjectGallery project={project} />}

        {galleryAfterSolution ? (
          <>
            <div className="grid gap-14 py-16 md:py-20 lg:grid-cols-[180px_1fr]">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">Estudo de caso</div>
              <div className="min-w-0 max-w-3xl space-y-16 break-words">
                <CaseStudyBeforeGallery project={project} />
              </div>
            </div>

            {project.technicalFigure && (
              <div className="pb-16 md:pb-20">
                <ProjectTechnicalFigure project={project} />
              </div>
            )}

            <ProjectGallery project={project} />

            <div className="grid gap-14 py-16 md:py-20 lg:grid-cols-[180px_1fr]">
              <div />
              <div className="min-w-0 max-w-3xl space-y-16 break-words">
                <CaseStudyAfterGallery project={project} />
                <ProjectCaseTail project={project} />
              </div>
            </div>
          </>
        ) : (
          <div className="grid gap-14 py-16 md:py-20 lg:grid-cols-[180px_1fr]">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">Estudo de caso</div>
            <div className="min-w-0 max-w-3xl space-y-16 break-words">
              <CaseStudyFull project={project} />
              <ProjectCaseTail project={project} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
