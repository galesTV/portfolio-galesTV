"use client";

import { motion } from "motion/react";
import { profileData } from "@/data/profile";

const groups = [
  {
    label: "Backend e APIs",
    description:
      "Tecnologias que uso para construir serviços, integrações e regras de negócio.",
    items: profileData.skills.backendAndApis,
  },
  {
    label: "Dados & persistência",
    description:
      "Bancos, modelagem e ferramentas que sustentam o fluxo de informação dos sistemas.",
    items: profileData.skills.dataAndPersistence,
  },
  {
    label: "Web & mobile",
    description:
      "Interfaces e aplicações que complementam o backend e transformam sistemas em produtos utilizáveis.",
    items: profileData.skills.webAndMobile,
  },
  {
    label: "Infraestrutura & ferramentas",
    description:
      "Ferramentas que apoiam versionamento, execução, filas, deploy e colaboração.",
    items: profileData.skills.infrastructureAndTools,
  },
  {
    label: "IA aplicada & experimentação",
    description:
      "Exploração prática de IA e visão computacional, com atenção às limitações de cada abordagem.",
    items: profileData.skills.aiAndExperimentation,
  },
];

export function TechStack() {
  return (
    <section id="techs" className="border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[120px_1fr]">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
            <span className="text-accent">06</span>
            <span className="ml-3">Toolbox</span>
          </div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="motion-reduce-final max-w-4xl text-4xl font-medium tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
            >
              As ferramentas mudam. A forma de pensar permanece.
            </motion.h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
              Backend é o núcleo da minha atuação. As outras tecnologias entram
              como suporte para construir produtos completos, integrar sistemas
              e experimentar novas possibilidades com responsabilidade.
            </p>

            <div className="mt-16 border-t border-border">
              {groups.map((group, index) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                  className="motion-reduce-final grid grid-cols-1 gap-5 border-b border-border py-8 lg:grid-cols-[220px_1fr]"
                >
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                      {group.label}
                    </h3>
                    <p className="mt-3 max-w-xs text-xs leading-5 text-text-muted">
                      {group.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap content-start gap-x-5 gap-y-3">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-sm text-text-secondary transition-colors hover:text-text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-b border-border pb-10 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Idiomas
                </h3>
                <p className="mt-3 max-w-xs text-xs leading-5 text-text-muted">
                  Comunicação em contextos acadêmicos, técnicos e colaborativos.
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {profileData.languages.map((language) => (
                  <div key={language.name}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                      {language.name}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {language.level}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
