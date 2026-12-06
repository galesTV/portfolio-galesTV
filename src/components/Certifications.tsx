"use client";

import { motion } from "motion/react";
import { ExternalLink, FileText } from "lucide-react";
import { profileData } from "@/data/profile";

export function Certifications() {
  return (
    <section id="certifications" className="border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[120px_1fr]">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
            <span className="text-accent">05</span>
            <span className="ml-3">Formação e certificações</span>
          </div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="motion-reduce-final max-w-4xl text-4xl font-medium tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
            >
              Formação que sustenta a forma como eu construo.
            </motion.h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
              Minha base vem da formação técnica, da graduação em andamento e
              de cursos que ampliam meu repertório para resolver problemas em
              projetos reais.
            </p>

            <div className="mt-16">
              <div className="border-t border-border pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Formação acadêmica
                </h3>
              </div>

              <div>
                {profileData.education.map((education, index) => (
                  <motion.article
                    key={education.institution}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                    className="motion-reduce-final grid grid-cols-1 gap-5 border-b border-border py-8 lg:grid-cols-[180px_1fr_220px]"
                  >
                    <div className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
                      {education.period}
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-text-primary">
                        {education.course}
                      </h4>
                      <p className="mt-1 text-sm text-text-secondary">
                        {education.institution}
                      </p>
                      {education.note && (
                        <p className="mt-3 text-xs leading-5 text-text-muted">
                          {education.note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-start gap-x-4 gap-y-2 lg:justify-end">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                        {education.level}
                      </span>
                      {education.status && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                          {education.status}
                        </span>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <div className="border-t border-border pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Cursos e certificações
                </h3>
              </div>

              <div>
                {profileData.courses.map((course, index) => (
                  <motion.article
                    key={course.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                    className="motion-reduce-final grid grid-cols-1 gap-5 border-b border-border py-8 lg:grid-cols-[150px_1fr_220px]"
                  >
                    <div className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
                      {course.date}
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-text-primary">
                        {course.title}
                      </h4>
                      <p className="mt-1 text-sm text-text-secondary">
                        {course.institution}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                        {course.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-start gap-x-4 gap-y-2 lg:justify-end">
                      {course.hours && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                          {course.hours}
                        </span>
                      )}

                      {course.credentialFile && (
                        <a
                          href={course.credentialFile}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Arquivo do certificado de ${course.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 text-xs text-text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-text-primary sm:min-h-6"
                        >
                          <FileText size={13} />
                          Arquivo
                        </a>
                      )}

                      {course.credentialUrl && (
                        <a
                          href={course.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Credencial de ${course.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 text-xs text-text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-text-primary sm:min-h-6"
                        >
                          <ExternalLink size={13} />
                          Credencial
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <p className="mt-10 max-w-2xl text-xs leading-6 text-text-muted">
              As certificações aqui representam formação complementar; os
              projetos e experiências anteriores mostram como esse conhecimento
              é aplicado na prática.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
