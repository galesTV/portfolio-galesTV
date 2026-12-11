"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { EditorialProjectMedia } from "@/components/projects/EditorialProjectMedia";

export function ProjectsGrid() {
  return (
    <section
      id="projects"
      className="border-t border-border bg-background px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[150px_1fr] lg:gap-8 xl:grid-cols-[180px_1fr] xl:gap-16">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            <span className="text-accent">03</span>
            <span className="ml-3">Projetos selecionados</span>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="motion-reduce-final max-w-3xl"
            >
              <h2 className="text-3xl font-medium tracking-tight text-text-primary md:text-5xl">
                Três projetos, três formas de resolver problemas.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary">
                Sistemas de backend, produto educacional e colaboração em equipe:
                cada projeto mostra uma parte diferente da forma como construo
                software.
              </p>
            </motion.div>

            <div className="mt-20 divide-y divide-border border-y border-border">
              {featuredProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="motion-reduce-final group py-10 md:py-14"
                >
                  <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-5 gap-y-8 min-[1100px]:grid-cols-[56px_minmax(0,1fr)185px_280px] min-[1100px]:gap-x-5">
                    <div className="font-mono text-xs text-text-muted">
                      <span className="text-accent">0{index + 1}</span>
                    </div>

                    <div className="min-w-0">
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
                        {project.contextLabel}
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/case mt-3 inline-flex max-w-full items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        <h3 className="text-3xl font-medium tracking-tight text-text-primary transition-colors duration-200 group-hover/case:text-accent md:text-4xl">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          size={18}
                          className="mt-2 shrink-0 text-text-muted transition-transform duration-200 group-hover/case:-translate-y-1 group-hover/case:translate-x-1 group-hover/case:text-accent"
                        />
                      </Link>
                      <p className="mt-4 max-w-2xl text-sm leading-6 text-text-secondary md:text-base">
                        {project.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                        {project.tags.slice(0, 7).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    <div className="col-start-2 border-t border-border pt-4 min-[1100px]:col-start-3 min-[1100px]:border-l min-[1100px]:border-t-0 min-[1100px]:pl-5 min-[1100px]:pt-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                        Minha contribuição
                      </div>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {project.contribution}
                      </p>
                    </div>

                    {project.editorialMedia && (
                      <div className="col-start-2 w-full max-w-[520px] min-[768px]:max-w-[360px] min-[1100px]:col-start-4 min-[1100px]:max-w-none">
                        <EditorialProjectMedia
                          media={project.editorialMedia}
                          sizes="(max-width: 560px) calc(100vw - 88px), (max-width: 767px) 520px, (max-width: 1099px) 360px, 280px"
                        />
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Link
                href="/projects"
                className="group inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Ver todos os projetos
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
