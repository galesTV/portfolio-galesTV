"use client";

import { motion } from "motion/react";
import Image from "next/image";

type TrajectoryMedia = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes: string;
  figureClassName?: string;
};

type TrajectoryItem = {
  period: string;
  title: string;
  text: string;
  meta?: string;
  highlights?: string[];
  media?: TrajectoryMedia;
};

const items: TrajectoryItem[] = [
  {
    period: "2023 — 2025",
    title: "A base técnica vira rotina",
    meta: "ETEC de Guarulhos · Desenvolvimento de Sistemas",
    text: "Em 2023, comecei o MTEC em Desenvolvimento de Sistemas na ETEC de Guarulhos. Foi onde programação deixou de ser apenas experimentação e passou a fazer parte da minha rotina. Entre aulas, projetos e trabalhos em equipe, comecei a entender que desenvolver software também envolve organizar ideias, dividir responsabilidades e resolver problemas concretos. Concluí a formação técnica em 2025.",
  },
  {
    period: "2023 — 2026",
    title: "Competir também é aprender a pensar",
    meta: "Robocode · Estratégia · Algoritmos",
    text: "O Robocode foi uma das primeiras experiências em que programação ganhou uma dimensão competitiva para mim: havia um problema, uma estratégia e um resultado que precisava ser conquistado. Ao longo das edições, implementei estratégias como GuessTargeting e WaveSurfing, testei comportamentos e também tive a oportunidade de explicar lógica para outras pessoas. Os resultados acompanharam essa evolução, tanto nas competições internas quanto nas edições do Centro Paula Souza.",
    highlights: [
      "2× 1º lugar em competições internas",
      "11º lugar CPS · 2023",
      "5º lugar CPS · 2024",
      "4º lugar CPS · 2026",
    ],
  },
  {
    period: "Julho de 2025",
    title: "Análise de desempenho no futebol",
    meta: "Experiência prática · Flamengo de Guarulhos",
    text: "Por aproximadamente duas semanas, participei de uma experiência prática relacionada à análise de desempenho e mercado no futebol no Flamengo de Guarulhos. Foi uma vivência fora do desenvolvimento de software, mas que reforçou algo que também encontro na programação: observar informações, identificar padrões e transformar análise em decisão.",
    media: {
      src: "/flamengo_guarulhos2.jpg",
      alt: "Atletas em treino no campo do Flamengo de Guarulhos ao fim da tarde",
      caption:
        "Treino do Flamengo de Guarulhos durante a experiência em análise de desempenho.",
      width: 1599,
      height: 899,
      sizes: "(min-width: 1280px) 582px, (min-width: 1024px) calc(100vw - 698px), (min-width: 720px) 670px, calc(100vw - 50px)",
    },
  },
  {
    period: "TCC · ETEC",
    title: "Liderança técnica no FinWise",
    meta: "Projeto em equipe · Backend",
    text: "No FinWise, projeto de conclusão de curso da ETEC de Guarulhos, atuei como líder técnico de uma equipe, com responsabilidade pelo backend e colaboração no frontend na reta final. A experiência aproximou desenvolvimento de software de decisões de produto, organização de dados e integração entre diferentes partes de um aplicativo de gestão financeira.",
    media: {
      src: "/finwise-feira-tcc.webp",
      alt: "Equipe do FinWise reunida no estande durante a feira de TCC da ETEC",
      caption: "FinWise na feira de TCC da ETEC.",
      width: 960,
      height: 1280,
      sizes: "(min-width: 1080px) 382px, (min-width: 1024px) calc(100vw - 698px), (min-width: 432px) 382px, calc(100vw - 50px)",
      figureClassName: "max-w-sm",
    },
  },
  {
    period: "07/11/2025 — 07/01/2026",
    title: "Sistemas reais, responsabilidade real",
    meta: "Estágio em desenvolvimento · ART'S SYSTEM",
    text: "Atuei como estagiário em desenvolvimento de software, trabalhando no desenvolvimento e na manutenção de funcionalidades em sistemas. Participei de CRMs relacionados à Ágape Invest e dei suporte ao projeto Playball, usando PHP e Laravel como tecnologias centrais, além de MySQL, JavaScript, Python e Git conforme as responsabilidades. Foi uma etapa importante para entender que software também é manutenção, contexto e responsabilidade sobre aquilo que já existe.",
  },
  {
    period: "2026",
    title: "Uma nova etapa acadêmica",
    meta: "FATEC Itaquera · Desenvolvimento de Software Multiplataforma",
    text: "Em 2026, comecei a graduação em Desenvolvimento de Software Multiplataforma na FATEC Itaquera. Ao mesmo tempo em que continuo estudando, passei a dedicar mais espaço a projetos próprios e a problemas de backend, arquitetura, produto e integração.",
  },
  {
    period: "Maio de 2026",
    title: "Autonomia para explorar problemas mais fundo",
    meta: "Orquestra Queue System · Projeto autoral",
    text: "O Orquestra nasceu como uma exploração autoral de engenharia backend. O projeto me levou a pensar filas, concorrência, consistência e processamento assíncrono — problemas que exigem mais do que simplesmente fazer uma funcionalidade funcionar.",
    highlights: ["Backend · Filas · Concorrência · Consistência"],
  },
  {
    period: "26/09/2026",
    title: "Construir em equipe, sob restrição de tempo",
    meta: "Hackathon FATEC · FalaFatec",
    text: "No Hackathon da FATEC Itaquera, participei do desenvolvimento do FalaFatec. Atuei no backend do site e colaborei com o frontend na reta final. A experiência exigiu contratos claros, integração entre componentes e capacidade de entrega em pouco tempo — e terminou com o projeto em 3º lugar entre 7 equipes.",
    highlights: ["3º lugar entre 7 equipes"],
    media: {
      src: "/falafatec-pitch.webp",
      alt: "Gael apresentando o projeto FalaFatec durante o hackathon da FATEC",
      caption: "Apresentação do FalaFatec no primeiro hackathon.",
      width: 1600,
      height: 1065,
      sizes: "(min-width: 1280px) 582px, (min-width: 1024px) calc(100vw - 698px), (min-width: 720px) 670px, calc(100vw - 50px)",
    },
  },
  {
    period: "Novembro de 2026",
    title: "Construir um produto de ponta a ponta",
    meta: "HackBrasil · Sinaliza · MVP publicado",
    text: "No HackBrasil 2026, desenvolvi individualmente o Sinaliza, uma plataforma de aprendizagem de Libras criada para a trilha de acesso à educação. O projeto envolveu pesquisa, documentação, landing page, PWA, autenticação, estrutura de trilhas, experimentação com visão computacional e publicação de um MVP. Mais do que um projeto de hackathon, ele se tornou uma experiência de construção de produto completo, com limitações claras e intenção de continuidade.",
  },
];

export function Trajectory() {
  return (
    <section id="trajectory" className="border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[120px_1fr]">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
            <span className="text-accent">04</span>
            <span className="ml-3">Trajetória</span>
          </div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="motion-reduce-final max-w-4xl text-4xl font-medium tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
            >
              Minha trajetória foi menos sobre escolher uma tecnologia e mais
              sobre aprender a resolver problemas.
            </motion.h2>

            <div className="mt-20 border-t border-border">
              {items.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.03 }}
                  className="motion-reduce-final grid grid-cols-1 gap-6 border-b border-border py-10 lg:grid-cols-[150px_250px_1fr]"
                >
                  <div className="font-mono text-xs tracking-[0.12em] text-text-muted">
                    {item.period}
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-text-primary">
                      {item.title}
                    </h3>
                    {item.meta && (
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                        {item.meta}
                      </p>
                    )}
                  </div>

                  <div className="max-w-2xl">
                    <p className="text-sm leading-7 text-text-secondary sm:text-base">
                      {item.text}
                    </p>

                    {item.highlights && (
                      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.media && (
                      <figure
                        className={`mt-7 ${item.media.figureClassName ?? ""}`}
                      >
                        <div className="overflow-hidden border border-border bg-surface">
                          <Image
                            src={item.media.src}
                            alt={item.media.alt}
                            width={item.media.width}
                            height={item.media.height}
                            sizes={item.media.sizes}
                            className="h-auto w-full"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] leading-5 text-text-muted">
                          {item.media.caption}
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>

            <p className="mt-10 max-w-2xl text-lg leading-8 text-text-primary">
              Hoje, meu interesse está principalmente em backend e sistemas —
              especialmente quando existe um problema de arquitetura, integração,
              concorrência, produto ou fluxo de dados para resolver.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
