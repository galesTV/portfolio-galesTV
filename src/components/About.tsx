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
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-16 lg:py-32">
        <div className="grid gap-8 xl:grid-cols-[112px_1fr] xl:gap-12">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">
            <span className="text-accent">02</span>
            <span className="ml-3">Sobre</span>
          </div>

          <div className="min-w-0 w-full max-w-[640px] lg:max-w-6xl">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:gap-8 xl:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="motion-reduce-final"
              >
                <h2 className="text-[36px] font-semibold leading-[1.1] text-text-primary lg:text-[48px] lg:font-medium lg:leading-[1.15]">
                  Eu gosto de entender o problema antes de escolher a tecnologia.
                </h2>

                <div className="mt-5 space-y-5 text-base leading-[1.65] text-text-secondary lg:text-lg">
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
                <div className="relative aspect-square overflow-hidden border border-border bg-surface">
                  <picture className="relative block h-full w-full">
                    <source
                      media="(min-width: 1280px)"
                      srcSet="/about/as-01-color.png"
                    />
                    <Image
                      src="/about/as-01-bw.png"
                      alt="Gael Guzman caminha em um corredor da FATEC segurando um notebook durante o Hackathon FATEC."
                      fill
                      sizes="(min-width: 1280px) 488px, (min-width: 1024px) 384px, (min-width: 768px) 640px, calc(100vw - 48px)"
                      className="object-cover object-center"
                    />
                  </picture>
                </div>
                <figcaption className="mt-3 font-mono text-xs leading-[1.45] text-text-secondary">
                  Hackathon FATEC / Set. 2026
                </figcaption>
              </motion.figure>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {APPROACH.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="motion-reduce-final flex flex-col gap-3 border-t border-border pt-3"
                >
                  <span className="font-mono text-xs leading-[1.45] text-accent">
                    {item.number}
                  </span>
                  <h3 className="text-xl font-medium leading-[1.25] text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.5] text-text-secondary">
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
              className="motion-reduce-final mt-8 flex flex-col gap-4 border-t border-border pt-8 xl:flex-row xl:items-center xl:gap-6"
            >
              <span className="font-mono text-xs leading-[1.45] text-text-secondary xl:flex-1">
                {TECHNOLOGIES}
              </span>
              <a
                href="#projects"
                className="group inline-flex min-h-11 items-center gap-2 text-sm leading-[1.5] text-accent transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:text-[15px] xl:ml-auto xl:min-h-0 xl:w-[228px] xl:justify-end"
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
