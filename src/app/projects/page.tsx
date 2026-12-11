import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { featuredProjects, projects, type Project } from "@/data/projects";
import { EditorialProjectMedia } from "@/components/projects/EditorialProjectMedia";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projetos — Gael Guzman",
  description:
    "Explore projetos autorais e acadêmicos, estudos de caso, decisões técnicas e contribuições em desenvolvimento de software.",
  path: "/projects",
});

const otherProjectSlugs = [
  "sentinela-alimentos",
  "fala-fatec",
  "furafila-digital",
  "naymi-blog",
  "copa-do-mundo",
  "lendas-nacionais",
] as const;
const otherProjects = otherProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

function projectLinkAccessibleName(label: string, projectTitle: string) {
  const normalize = (value: string) => value.toLocaleLowerCase("pt-BR");
  if (normalize(label).includes(normalize(projectTitle))) return label;
  return `${label} — ${projectTitle}`;
}

function ProjectLinks({ project }: { project: Project }) {
  const repositoryUrl = project.frontendRepo ?? project.backendRepo;
  const primaryProjectLink = project.primaryLink?.url
    ? project.primaryLink
    : project.liveUrl
      ? { label: "Projeto ao vivo", url: project.liveUrl }
      : undefined;
  const evidenceLink = project.evidenceLinks?.[0];

  return (
    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-xs text-text-secondary">
      {primaryProjectLink && (
        <a
          href={primaryProjectLink.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={projectLinkAccessibleName(primaryProjectLink.label, project.title)}
          className="inline-flex min-h-11 items-center gap-1.5 underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:min-h-6"
        >
          {primaryProjectLink.label} <ArrowUpRight size={12} />
        </a>
      )}
      {repositoryUrl && (
        <a
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={projectLinkAccessibleName("Repositório", project.title)}
          className="inline-flex min-h-11 items-center gap-1.5 underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:min-h-6"
        >
          Repositório <ArrowUpRight size={12} />
        </a>
      )}
      {!repositoryUrl && evidenceLink && (
        <a
          href={evidenceLink.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={projectLinkAccessibleName(evidenceLink.label, project.title)}
          className="inline-flex min-h-11 items-center gap-1.5 underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:min-h-6"
        >
          {evidenceLink.label} <ArrowUpRight size={12} />
        </a>
      )}
    </div>
  );
}

function ProjectRow({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <article
      className={
        featured
          ? "border-b border-border py-12 first:border-t md:py-16"
          : "border-b border-border py-8 first:border-t md:py-9"
      }
    >
      <div
        className={
          featured
            ? "grid grid-cols-[40px_minmax(0,1fr)] gap-x-5 gap-y-8 min-[1100px]:grid-cols-[64px_minmax(0,1fr)220px_minmax(240px,300px)] min-[1100px]:gap-x-7"
            : "grid grid-cols-[40px_minmax(0,1fr)] gap-x-5 gap-y-6 lg:grid-cols-[64px_minmax(0,1fr)190px_200px] lg:gap-x-7"
        }
      >
        <div className="font-mono text-xs text-text-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            {project.contextLabel ?? project.role}
            <span className="mx-2 text-border">/</span>
            {project.period}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/case mt-3 inline-flex max-w-full items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <h3
              className={
                featured
                  ? "text-3xl font-medium tracking-tight text-text-primary transition-colors duration-200 group-hover/case:text-accent md:text-4xl"
                  : "text-2xl font-medium tracking-tight text-text-primary transition-colors duration-200 group-hover/case:text-accent md:text-3xl"
              }
            >
              {project.title}
            </h3>
            <ArrowUpRight
              size={18}
              className="mt-2 shrink-0 text-text-muted transition-transform duration-200 group-hover/case:-translate-y-1 group-hover/case:translate-x-1 group-hover/case:text-accent"
            />
          </Link>

          <p
            className={
              featured
                ? "mt-4 max-w-2xl text-sm leading-6 text-text-secondary md:text-base"
                : "mt-3 max-w-2xl text-sm leading-6 text-text-secondary"
            }
          >
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted">
            {project.tags.slice(0, featured ? 7 : 5).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <ProjectLinks project={project} />
        </div>

        <div
          className={
            featured
              ? "col-start-2 border-t border-border pt-4 min-[1100px]:col-start-3 min-[1100px]:border-l min-[1100px]:border-t-0 min-[1100px]:pl-5 min-[1100px]:pt-0"
              : "col-start-2 border-t border-border pt-4 lg:col-start-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0"
          }
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            Minha contribuição
          </p>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            {project.contribution ?? project.role}
          </p>
        </div>

        {project.editorialMedia && (
          <div
            className={
              featured
                ? "col-start-2 w-full max-w-[520px] min-[1100px]:col-start-4 min-[1100px]:max-w-none"
                : "col-start-2 w-full max-w-[520px] lg:col-start-4 lg:max-w-none"
            }
          >
            <EditorialProjectMedia
              media={project.editorialMedia}
              sizes={
                featured
                  ? "(max-width: 560px) calc(100vw - 88px), (max-width: 1099px) 520px, 300px"
                  : "(max-width: 560px) calc(100vw - 88px), (max-width: 1023px) 520px, 200px"
              }
            />
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-12">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <ArrowLeft size={15} />
          Voltar para a Home
        </Link>

        <header className="border-b border-border pb-12 pt-16 md:pb-16 md:pt-24">
          <div className="grid gap-10 md:grid-cols-[180px_minmax(0,1fr)] md:gap-16">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
              <span className="text-accent">03</span>
              <span className="ml-3">Projetos selecionados</span>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
                Arquivo de projetos / {String(projects.length).padStart(2, "0")} registros
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-medium tracking-[-0.045em] text-text-primary md:text-7xl">
                Projetos que mostram como penso e construo.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary md:text-lg md:leading-8">
                De sistemas de backend a experiências web e mobile: problemas,
                decisões técnicas e aprendizados de projetos que construí
                individualmente ou em equipe.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 border-t border-border pt-5 sm:max-w-md">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                Projetos
              </p>
              <p className="mt-2 text-2xl text-text-primary">{String(projects.length).padStart(2, "0")}</p>
            </div>
            <div className="border-l border-border pl-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                Em destaque
              </p>
              <p className="mt-2 text-2xl text-text-primary">{String(featuredProjects.length).padStart(2, "0")}</p>
            </div>
          </div>
        </header>

        <section className="border-b border-border py-12 md:py-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
              <span className="text-accent">01</span>
              <span className="ml-3">Seleção</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-text-secondary">
              Os projetos que melhor representam minha forma de resolver problemas.
            </p>
          </div>
          <div>
            {featuredProjects.map((project, index) => (
              <ProjectRow key={project.slug} project={project} index={index} featured />
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
              <span className="text-accent">02</span>
              <span className="ml-3">Outros projetos</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-text-secondary">
              Experimentos, projetos acadêmicos e trabalhos que também fizeram parte do caminho.
            </p>
          </div>
          <div>
            {otherProjects.map((project, index) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={featuredProjects.length + index}
              />
            ))}
          </div>
        </section>

        <footer className="flex flex-col gap-5 border-t border-border py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-text-secondary">
            Quer entender as decisões por trás de um projeto? Abra um estudo de caso para ver o contexto, os desafios e a implementação.
          </p>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Entrar em contato <ArrowUpRight size={14} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
