"use client";

import Image from "next/image";
import { motion } from "motion/react";

type DocumentalImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const images = {
  hourOfCode: {
    src: "/trajectory/hour-of-code-certificado.jpg",
    width: 1280,
    height: 901,
    alt: "Certificado de conclusão do Hour of Code com Minecraft emitido para Gael.",
  },
  etec: {
    src: "/trajectory/etec-guarulhos-turma.jpg",
    width: 1280,
    height: 960,
    alt: "Turma de Desenvolvimento de Sistemas da ETEC de Guarulhos reunida em sala de aula.",
  },
  flamengo: {
    src: "/trajectory/flamengo-guarulhos.jpg",
    width: 1500,
    height: 2000,
    alt: "Muro do Flamengo de Guarulhos com a pintura Ninho do Corvo.",
  },
  finwisePresentation: {
    src: "/finwise-apresentacao-final.webp",
    width: 1600,
    height: 1200,
    alt: "Equipe do FinWise durante a apresentação final do TCC na ETEC de Guarulhos.",
  },
  finwiseApp: {
    src: "/trajectory/finwise-app-redigido.png",
    width: 360,
    height: 597,
    alt: "Captura demonstrativa do aplicativo FinWise com nome de perfil e saldo ocultados.",
  },
  studies: {
    src: "/trajectory/registro-estudos-programacao.jpg",
    width: 1125,
    height: 2000,
    alt: "Registro de estudos de programação com caderno e computador.",
  },
  sinalizaLanding: {
    src: "/trajectory/sinaliza-landing.png",
    width: 1440,
    height: 1000,
    alt: "Landing page do Sinaliza com a mensagem Aprender Libras é abrir espaço para novas conexões.",
  },
  sinalizaPwa: {
    src: "/trajectory/sinaliza-pwa-exercicio.png",
    width: 1440,
    height: 1000,
    alt: "Exercício da PWA do Sinaliza sobre a língua de sinais.",
  },
  falaFatec: {
    src: "/trajectory/falafatec-comunicados.png",
    width: 1440,
    height: 1000,
    alt: "Quadro verde de comunicados do FalaFatec.",
  },
  orquestra: {
    src: "/trajectory/orquestra-arquitetura.png",
    width: 1440,
    height: 1000,
    alt: "Diagrama técnico da arquitetura do Orquestra Queue System.",
  },
} satisfies Record<string, DocumentalImage>;

const motionProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

function Divider() {
  return <div aria-hidden="true" className="h-px w-full bg-border" />;
}

function Narrative({
  year,
  title,
  paragraphs,
  className = "",
}: {
  year: string;
  title: string;
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <p className="font-mono text-xl leading-[1.45] text-accent md:text-2xl">
        {year}
      </p>
      <h3 className="mt-3.5 text-[22px] font-medium leading-[1.25] text-text-primary min-[390px]:text-2xl md:mt-4 md:text-[28px] xl:text-[30px]">
        {title}
      </h3>
      <div className="mt-3.5 space-y-[1.125rem] text-base leading-[1.65] text-text-secondary md:mt-4 md:text-lg">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function DocumentFigure({
  image,
  caption,
  className = "",
  frameClassName = "",
  imageClassName = "object-contain",
  sizes,
  aspectRatio,
  children,
}: {
  image: DocumentalImage;
  caption: string;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
  sizes: string;
  aspectRatio?: string;
  children?: React.ReactNode;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`relative overflow-hidden ${frameClassName}`}
        style={
          aspectRatio
            ? { aspectRatio }
            : { aspectRatio: `${image.width} / ${image.height}` }
        }
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="lazy"
          className={`h-full w-full ${imageClassName}`}
        />
      </div>
      <figcaption className="mt-2 font-mono text-xs leading-[1.45] text-text-secondary">
        {caption}
        {children}
      </figcaption>
    </figure>
  );
}

function Chapter({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.article
      {...motionProps}
      className={`motion-reduce-final min-w-0 ${className}`}
    >
      {children}
    </motion.article>
  );
}

function RobocodeComplement() {
  return (
    <div className="mt-6 md:mt-8">
      <Divider />
      <div className="mt-6 max-w-none space-y-3 text-base leading-[1.65] text-text-secondary md:mt-8 md:text-lg lg:max-w-[488px] xl:max-w-[680px]">
        <p>
          Robocode: Quatro anos de participação em competições de programação de
          robôs, inicialmente em equipe e, posteriormente, desenvolvendo meu
          próprio robô, Guzmano. Durante esse período, explorei estratégias de
          movimentação, mira e tomada de decisões, incluindo técnicas como
          GuessTargeting e WaveSurfing.
        </p>
        <p>
          Resultados: 2023 — 1º lugar interno, 12º estadual, equipe Cícero; 2024
          — 1º lugar interno, 5º estadual, equipe Guzmano; 2026 — 1º lugar
          interno, 4º estadual, equipe Guzmano.
        </p>
      </div>
    </div>
  );
}

function CroppedFalaFatecFigure() {
  const image = images.falaFatec;

  return (
    <figure className="min-w-0">
      <div className="relative aspect-[600/441] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 600px, (min-width: 1024px) 420px, (min-width: 768px) 320px, calc(100vw - 32px)"
          loading="lazy"
          className="absolute left-[-22%] top-[-2%] h-auto w-[144%] max-w-none"
        />
      </div>
      <figcaption className="mt-2 font-mono text-[11px] uppercase leading-[1.4] text-text-secondary">
        FalaFatec · quadro de comunicados
        <span className="mt-1 block normal-case leading-[1.45]">
          Interface estática do projeto; backend não executado na captura.
        </span>
      </figcaption>
    </figure>
  );
}

function GalleryFigure({
  image,
  caption,
  note,
  className = "",
  sizes,
}: {
  image: DocumentalImage;
  caption: string;
  note?: string;
  className?: string;
  sizes: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="relative aspect-[3/2] overflow-hidden border border-[#333b45]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
      <figcaption className="mt-2 font-mono text-[11px] uppercase leading-[1.4] text-text-secondary">
        {caption}
        {note && (
          <span className="mt-1 block normal-case leading-[1.45]">{note}</span>
        )}
      </figcaption>
    </figure>
  );
}

function ProjectsGallery() {
  return (
    <div className="mt-10 md:mt-14 xl:mt-16">
      <p className="font-mono text-xs leading-[1.4] text-accent">
        PROJETOS EM CONSTRUÇÃO
      </p>
      <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-x-8 lg:grid-cols-12 lg:gap-y-20 xl:mt-10">
        <GalleryFigure
          image={images.sinalizaLanding}
          caption="Sinaliza · landing page"
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 520px, (min-width: 768px) 672px, calc(100vw - 32px)"
          className="md:col-span-2 lg:col-span-7"
        />
        <GalleryFigure
          image={images.sinalizaPwa}
          caption="Sinaliza · PWA / exercício"
          sizes="(min-width: 1280px) 504px, (min-width: 1024px) 344px, (min-width: 768px) 320px, calc(100vw - 32px)"
          className="lg:col-span-5 lg:mt-[65px] xl:mt-[144px]"
        />
        <div className="lg:col-span-6">
          <CroppedFalaFatecFigure />
        </div>
        <figure
          className="min-w-0 md:col-span-2 lg:col-span-6"
          aria-describedby="orquestra-architecture-description"
        >
          <div className="relative aspect-[1440/1000] overflow-hidden border border-[#333b45]">
            <Image
              src={images.orquestra.src}
              alt={images.orquestra.alt}
              width={images.orquestra.width}
              height={images.orquestra.height}
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 444px, (min-width: 768px) 672px, calc(100vw - 32px)"
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <figcaption className="mt-2 font-mono text-[11px] uppercase leading-[1.4] text-text-secondary">
            Orquestra · arquitetura
            <span className="mt-1 block normal-case leading-[1.45]">
              Diagrama técnico do sistema de filas e agendamentos.
            </span>
          </figcaption>
          <p id="orquestra-architecture-description" className="sr-only">
            O cliente (Postman ou frontend) envia PATCH /cancel ao Appointments
            Controller da API NestJS, que aciona o Appointments Service. O
            serviço atualiza o agendamento no PostgreSQL e publica o job
            process-cancellation no Redis por meio do BullMQ. O Queue Processor,
            executado no mesmo processo NestJS, consome o job, consulta e
            processa a fila de espera e persiste o estado resultante no
            PostgreSQL. O PostgreSQL é a fonte de verdade dos agendamentos e da
            fila de espera de clientes; Redis e BullMQ gerenciam a fila técnica
            de jobs assíncronos, que tem uma função diferente.
          </p>
        </figure>
      </div>
    </div>
  );
}

export function Trajectory() {
  return (
    <section id="trajectory" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-4 py-16 min-[390px]:px-6 md:px-12 md:py-20 lg:px-16 xl:px-24 xl:py-24">
        <div className="flex flex-col gap-7 min-[390px]:gap-8 md:gap-10 lg:gap-12 xl:gap-14">
          <motion.header
            {...motionProps}
            className="motion-reduce-final max-w-full"
          >
            <p className="font-mono text-xs leading-[1.45] text-accent">
              Trajetória
            </p>
            <h2 className="mt-4 text-[28px] font-medium leading-[1.15] tracking-tight text-text-primary min-[390px]:text-[32px] md:text-[38px] lg:text-[42px] xl:text-[48px]">
              Da curiosidade à construção.
            </h2>
          </motion.header>

          <Divider />

          <Chapter>
            <div className="grid gap-6 min-[390px]:gap-8 lg:grid-cols-[minmax(0,27fr)_minmax(0,20fr)] lg:gap-12 xl:gap-16">
              <Narrative
                year="2019"
                title="I — Antes de saber que era programação."
                paragraphs={[
                  "Meu primeiro contato com programação aconteceu por volta de 2019, quando tinha 11 anos, em uma atividade do Hour of Code com Minecraft.",
                  "Na época, eu não imaginava que aquilo faria parte da minha formação. Sempre gostei de tecnologia, mas foi alguns anos depois, quando uma professora do ensino fundamental me apresentou a ETEC, que comecei a considerar a programação como um caminho profissional.",
                ]}
              />
              <DocumentFigure
                image={images.hourOfCode}
                caption="Certificado Hour of Code"
                sizes="(min-width: 1280px) 504px, (min-width: 1024px) 360px, calc(100vw - 32px)"
              />
            </div>
          </Chapter>

          <Divider />

          <Chapter>
            <div className="grid gap-6 min-[390px]:gap-8 lg:grid-cols-[minmax(0,20fr)_minmax(0,27fr)] lg:gap-12 xl:gap-16">
              <Narrative
                year="2023"
                title="II — Descobrindo possibilidades."
                className="lg:col-start-2"
                paragraphs={[
                  "Em 2023, comecei o curso técnico em Desenvolvimento de Sistemas na ETEC de Guarulhos. Foi onde construí minha base em programação, conheci pessoas importantes para mim e tive minhas primeiras experiências trabalhando em equipe.",
                  "Uma das experiências que mais marcaram esse período foi o Robocode. Competir me ensinou a lidar com a frustração de uma estratégia que não funcionava, testar novas possibilidades e continuar tentando.",
                  "Entre aulas, competições e projetos, comecei a perceber que desenvolver software envolvia muito mais do que escrever código. Também era preciso organizar ideias, colaborar com outras pessoas e aprender com os próprios erros.",
                ]}
              />
              <DocumentFigure
                image={images.etec}
                caption="ETEC Guarulhos"
                sizes="(min-width: 1280px) 504px, (min-width: 1024px) 360px, calc(100vw - 32px)"
                className="lg:col-start-1 lg:row-start-1"
              />
            </div>
            <RobocodeComplement />
          </Chapter>

          <Divider />

          <Chapter>
            <div className="grid gap-6 min-[390px]:gap-8 lg:grid-cols-[minmax(0,27fr)_minmax(0,20fr)] lg:gap-12 xl:gap-16">
              <Narrative
                year="2025"
                title="III — Da teoria aos problemas reais."
                paragraphs={[
                  "Em 2025, tive a oportunidade de explorar uma área que sempre despertou meu interesse: o futebol. Estudei análise de desempenho e mercado e passei aproximadamente duas semanas colocando esse conhecimento em prática no Flamengo de Guarulhos. Foi uma experiência que me ensinou sobre atenção aos detalhes, iniciativa e tomada de decisões.",
                  "No mesmo ano, liderei a equipe responsável pelo FinWise, nosso projeto de conclusão de curso. Fiquei responsável pelo desenvolvimento do back-end e aprendi, na prática, a importância da comunicação e da divisão de responsabilidades.",
                  "Entre novembro de 2025 e janeiro de 2026, tive minha primeira experiência profissional em desenvolvimento de software na ART'S SYSTEM. Trabalhei com desenvolvimento e manutenção de sistemas e descobri que saber pedir ajuda também é uma parte importante de aprender e evoluir profissionalmente.",
                ]}
              />

              <div className="min-w-0">
                <div className="grid gap-5 md:grid-cols-[236px_minmax(0,1fr)] md:gap-4 lg:grid-cols-1 xl:grid-cols-[176px_minmax(0,1fr)]">
                  <DocumentFigure
                    image={images.flamengo}
                    caption="Flamengo de Guarulhos"
                    sizes="(min-width: 1280px) 176px, (min-width: 1024px) 220px, (min-width: 768px) 236px, 220px"
                    className="w-[220px] md:w-auto lg:w-[220px] xl:w-auto"
                  />
                  <DocumentFigure
                    image={images.finwisePresentation}
                    caption="Apresentação do FinWise, TCC na ETEC de Guarulhos"
                    sizes="(min-width: 1280px) 312px, (min-width: 1024px) 360px, (min-width: 768px) 420px, calc(100vw - 32px)"
                  />
                </div>

                <div className="mt-7 xl:mt-4 xl:grid xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-5">
                  <DocumentFigure
                    image={images.finwiseApp}
                    caption="FinWise · aplicativo"
                    sizes="(min-width: 1280px) 260px, (min-width: 768px) 240px, 220px"
                    className="w-[220px] md:w-60 xl:w-auto"
                    frameClassName="border border-[#333b45]"
                  />
                  <p className="hidden self-start text-[13px] leading-normal text-text-secondary xl:block">
                    Captura de demonstração recebida. O nome de perfil e o saldo
                    fictício foram ocultados na versão preparada para publicação.
                  </p>
                </div>
              </div>
            </div>
          </Chapter>

          <Divider />

          <Chapter>
            <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,20fr)_minmax(0,27fr)] lg:gap-12 xl:gap-16">
              <Narrative
                year="2026"
                title="IV — Construindo com intenção."
                className="lg:col-start-2"
                paragraphs={[
                  "Foi em 2026, quando comecei a graduação em Desenvolvimento de Software Multiplataforma na FATEC Itaquera, que passei a gostar ainda mais de programar. Comecei a dedicar mais tempo a projetos próprios, explorando assuntos que despertavam minha curiosidade e aprendendo enquanto tentava resolver problemas.",
                  "O Orquestra Queue System nasceu da vontade de entender como sistemas de agendamento e filas funcionam. O FalaFatec me colocou novamente diante do desafio de construir em equipe, dessa vez com o tempo limitado de um hackathon.",
                  "Já o Sinaliza nasceu de uma motivação diferente: explorar como a tecnologia poderia contribuir para a vida de outras pessoas. Durante o projeto, tive contato com novas tecnologias, conversei com especialistas e descobri possibilidades que antes não imaginava.",
                  "Cada uma dessas experiências ampliou minha visão sobre o que é possível construir com software e sobre os problemas que quero aprender a resolver.",
                ]}
              />
              <DocumentFigure
                image={images.studies}
                caption="Registro de estudos de programação"
                sizes="(min-width: 768px) 304px, 260px"
                className="w-[260px] md:w-[304px] lg:col-start-1 lg:row-start-1"
              />
            </div>

            <ProjectsGallery />
          </Chapter>
        </div>
      </div>
    </section>
  );
}
