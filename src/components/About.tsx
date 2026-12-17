"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ABOUT_PARAGRAPHS = [
  "Sou Gael Guzman, desenvolvedor de software com especial interesse por back-end. Estudo Desenvolvimento de Software Multiplataforma na FATEC Itaquera e sou técnico em Desenvolvimento de Sistemas pela ETEC de Guarulhos.",
  "Sempre gostei de entender como as coisas funcionam. Hoje, encontro na programação uma maneira de explorar essa curiosidade: entender problemas, planejar soluções, experimentar ideias e aprender enquanto construo.",
  "Meus interesses passam por arquitetura de software, APIs, bancos de dados, sistemas assíncronos e inteligência artificial. Mais do que conhecer novas tecnologias, quero compreender o que posso construir com elas.",
];

const APPROACH = [
  {
    number: "01",
    title: "Sistemas que precisam conversar",
    text: "APIs, integrações e serviços que trocam informação sem transformar o código em um emaranhado de dependências.",
  },
  {
    number: "02",
    title: "Sistemas sob pressão",
    text: "Filas, concorrência e processamento assíncrono quando o problema deixa de ser apenas fazer funcionar e passa a ser fazer funcionar direito.",
  },
  {
    number: "03",
    title: "Sistemas que precisam fazer sentido",
    text: "Arquitetura, dados e interfaces pensados em conjunto, buscando soluções que sejam simples de compreender, utilizar e evoluir.",
  },
];

const TECHNOLOGIES = "BACKEND · TYPESCRIPT · NODE.JS · NESTJS · POSTGRESQL · REDIS";

export function About() {
  return (
    <section id="about" className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[160px_1fr] xl:grid-cols-[220px_1fr]">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">
            <span className="text-accent">02</span>
            <span className="ml-3">Sobre</span>
          </div>

          <div className="min-w-0 max-w-6xl">
            <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(300px,380px)] xl:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="motion-reduce-final"
              >
                <h2 className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-text-primary sm:text-5xl lg:text-6xl">
                  Eu gosto de entender o problema antes de escolher a tecnologia.
                </h2>

                <div className="mt-8 max-w-3xl space-y-6 text-base leading-8 text-text-secondary md:text-lg">
                  {ABOUT_PARAGRAPHS.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>

              <motion.figure
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="motion-reduce-final min-w-0 self-start"
              >
                <div className="relative aspect-[3/2] overflow-hidden border border-border bg-surface xl:aspect-square">
                  <picture className="relative block h-full w-full">
                    <source
                      media="(min-width: 1280px)"
                      srcSet="/about/as-01-color.png"
                    />
                    <Image
                      src="/about/as-01-bw.png"
                      alt="Gael Guzman caminha em um corredor da FATEC segurando um notebook durante o Hackathon FATEC."
                      fill
                      sizes="(min-width: 1280px) 380px, (min-width: 1024px) 760px, calc(100vw - 48px)"
                      className="object-cover object-center"
                    />
                  </picture>
                </div>
                <figcaption className="mt-3 font-mono text-[10px] tracking-[0.14em] text-text-muted">
                  Hackathon FATEC / Set. 2026
                </figcaption>
              </motion.figure>
            </div>

            <div className="mt-16 grid border-t border-border md:grid-cols-3">
              {APPROACH.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="motion-reduce-final border-b border-border py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <span className="font-mono text-xs text-accent">
                    {item.number}
                  </span>
                  <h3 className="mt-6 max-w-xs text-xl font-medium tracking-[-0.02em] text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-text-secondary">
                    {item.text}
                  </p>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="motion-reduce-final mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 font-mono text-[11px] tracking-[0.14em] text-text-muted"
            >
              <span className="max-w-full leading-5">{TECHNOLOGIES}</span>
              <a
                href="#projects"
                className="group ml-auto inline-flex min-h-11 items-center gap-2 text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Ver projetos ↗
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
