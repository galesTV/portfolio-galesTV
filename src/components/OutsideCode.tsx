"use client";

import Image from "next/image";
import { motion } from "motion/react";

type EditorialImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const images = {
  neoQuimicaAbril: {
    src: "/outside-code/neo-quimica-arena-abril.png",
    width: 354,
    height: 236,
    alt: "Gael na Neo Química Arena durante uma partida de futebol.",
  },
  neoQuimicaJulho: {
    src: "/outside-code/neo-quimica-arena-julho.png",
    width: 224,
    height: 336,
    alt: "Gael entre torcedores na Neo Química Arena.",
  },
  minecraft: {
    src: "/outside-code/minecraft-arquivo-pessoal.png",
    width: 310,
    height: 175,
    alt: "Captura pessoal de um mundo de Minecraft com montanhas e construções.",
  },
  violao: {
    src: "/outside-code/violao-arquivo-pessoal.png",
    width: 260,
    height: 462,
    alt: "Retrato em preto e branco de Gael tocando violão.",
  },
  abbeyRoadPaulista: {
    src: "/outside-code/abbey-road-paulista.png",
    width: 236,
    height: 314,
    alt: "Gael e amigos atravessando uma faixa de pedestres na Avenida Paulista.",
  },
  futebolAmigos: {
    src: "/outside-code/futebol-entre-amigos.png",
    width: 340,
    height: 255,
    alt: "Gael e amigos reunidos para uma foto em um campo de futebol.",
  },
} satisfies Record<string, EditorialImage>;

const motionProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

const bodyTextClass = "text-base leading-[1.65] text-[#b1b7bd] md:text-lg";
const markerClass =
  "font-mono text-[10px] uppercase leading-normal tracking-[0.08em] text-accent";

function Divider() {
  return <div aria-hidden="true" className="h-px w-full bg-border" />;
}

function Marker({ children }: { children: string }) {
  return <p className={markerClass}>{children}</p>;
}

function EditorialFigure({
  image,
  caption,
  className = "",
  sizes,
}: {
  image: EditorialImage;
  caption: string;
  className?: string;
  sizes: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading="lazy"
        className="h-auto w-full"
      />
      <figcaption className="mt-2.5 font-mono text-xs leading-[1.45] text-[#b1b7bd]">
        {caption}
      </figcaption>
    </figure>
  );
}

function Narrative({
  title,
  paragraphs,
  marker,
  children,
}: {
  title: string;
  paragraphs: string[];
  marker: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <h3 className="text-2xl font-medium leading-[1.25] text-text-primary md:text-[30px]">
        {title}
      </h3>
      <div className={`mt-4 space-y-4 ${bodyTextClass}`}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {children}
      <div className="mt-5">
        <Marker>{marker}</Marker>
      </div>
    </div>
  );
}

function EditorialBlock({ children }: { children: React.ReactNode }) {
  return (
    <motion.article {...motionProps} className="motion-reduce-final min-w-0">
      {children}
    </motion.article>
  );
}

export function OutsideCode() {
  return (
    <section
      id="outside-code"
      aria-labelledby="outside-code-title"
      className="border-t border-border bg-background"
    >
      <div className="px-4 py-16 min-[390px]:px-6 md:px-12 md:py-20 lg:px-16 xl:px-24 xl:py-24 min-[1440px]:py-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 xl:gap-[72px]">
          <motion.header
            {...motionProps}
            className="motion-reduce-final max-w-[1200px]"
          >
            <p className="font-mono text-xs font-medium uppercase leading-[1.15] tracking-[0.08em] text-accent">
              07 / Fora do código
            </p>
            <h2
              id="outside-code-title"
              className="mt-5 max-w-[880px] text-[32px] font-medium leading-[1.15] tracking-tight text-text-primary min-[390px]:text-4xl md:text-[42px] xl:text-[48px]"
            >
              Software é uma parte do que faço. Não é tudo o que me interessa.
            </h2>
            <div className="mt-5 max-w-[820px] space-y-5 text-base leading-[1.65] text-[#b1b7bd] md:text-lg">
              <p>
                Quando não estou programando, provavelmente estou jogando alguma
                coisa, tocando violão, acompanhando futebol ou passando tempo com
                meus amigos.
              </p>
              <p>
                Algumas dessas coisas me acompanham desde criança. Outras fui
                descobrindo pelo caminho. Todas fazem parte de quem sou.
              </p>
            </div>
          </motion.header>

          <Divider />

          <EditorialBlock>
            <div className="grid gap-8 xl:grid-cols-[558fr_594fr] xl:gap-12">
              <Narrative
                title="Muito além dos noventa minutos."
                marker="01 / FUTEBOL · DESDE 2023"
                paragraphs={[
                  "Cresci em uma família corinthiana, mas foi em 2023 que comecei a acompanhar futebol de verdade.",
                  "Hoje, gosto tanto de assistir a uma partida quanto de entender o que acontece dentro de campo. Também gosto de jogar, ir ao estádio e compartilhar esses momentos com meus amigos.",
                  "O interesse pelo esporte me levou a estudar análise de desempenho e mercado, mas, antes de qualquer coisa, futebol é algo que gosto de viver.",
                ]}
              >
                <p className="mt-5 font-mono text-xs leading-[1.45] text-[#b1b7bd]">
                  Flamengo de Guarulhos × Fluminense — Sub-15 / Registro de
                  análise de desempenho / Assistir à análise:{" "}
                  <a
                    href="https://youtu.be/RxQ8UfoVCQE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words underline decoration-border underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    https://youtu.be/RxQ8UfoVCQE
                  </a>
                </p>
              </Narrative>

              <div className="min-w-0">
                <div className="grid gap-6 sm:grid-cols-[1.58fr_1fr] sm:gap-4">
                  <EditorialFigure
                    image={images.neoQuimicaAbril}
                    caption="Neo Química Arena · Abr. 2026"
                    sizes="(min-width: 1440px) 354px, (min-width: 1280px) 29vw, (min-width: 640px) 60vw, calc(100vw - 32px)"
                  />
                  <EditorialFigure
                    image={images.neoQuimicaJulho}
                    caption="Neo Química Arena · Jul. 2026"
                    sizes="(min-width: 1440px) 224px, (min-width: 1280px) 18vw, (min-width: 640px) 38vw, calc(100vw - 32px)"
                  />
                </div>
              </div>
            </div>
          </EditorialBlock>

          <Divider />

          <EditorialBlock>
            <div className="grid gap-8 xl:grid-cols-[850fr_310fr] xl:gap-10">
              <Narrative
                title="Alguns mundos ficam com a gente."
                marker="02 / VIDEOGAMES · DESDE A INFÂNCIA"
                paragraphs={[
                  "Videogames fazem parte da minha vida desde criança.",
                  "Tenho boas lembranças de jogar Puppeteer no PlayStation 3 com meu pai e meu primo. É um daqueles jogos que gostaria de revisitar algum dia, de preferência com eles.",
                  "Minecraft também marcou minha infância. Eu e meu pai passávamos horas construindo casas, fazendas e inventando coisas para fazer. Nunca chegamos a terminar o jogo, mas continuo jogando até hoje.",
                  "Com o tempo, fui descobrindo outros mundos, histórias e desafios. Alguns jogos mudam, outros continuam comigo.",
                ]}
              >
                <p className="mt-5 font-mono text-xs leading-[1.45] text-[#b1b7bd]">
                  Referências compactas: Valorant, Football Manager 2024, Dark
                  Souls, Resident Evil, Darkest Dungeon.
                </p>
              </Narrative>

              <EditorialFigure
                image={images.minecraft}
                caption="Minecraft · arquivo pessoal"
                sizes="(min-width: 1280px) 310px, (min-width: 640px) 310px, calc(100vw - 32px)"
                className="max-w-[310px] xl:mt-16"
              />
            </div>
          </EditorialBlock>

          <Divider />

          <EditorialBlock>
            <div className="grid gap-8 xl:grid-cols-[650fr_502fr] xl:gap-12">
              <Narrative
                title="Entre acordes."
                marker="03 / MÚSICA · VIOLÃO DESDE 2020"
                paragraphs={[
                  "Comecei a tocar violão em 2020. Tive aulas durante alguns anos e, depois, continuei aprendendo por conta própria.",
                  "Comecei tocando louvores e, com o tempo, fui explorando outros estilos e artistas. Hoje, algumas das músicas que mais gosto de tocar são de VENERE VAI VENUS, Lua Dultra, Coldplay e Radiohead.",
                  "Gosto de pegar o violão e tentar aprender uma música que descobri recentemente. É uma das minhas formas favoritas de passar o tempo.",
                ]}
              />

              <div className="min-w-0 xl:flex xl:justify-center">
                <EditorialFigure
                  image={images.violao}
                  caption="Violão · arquivo pessoal"
                  sizes="(min-width: 1280px) 260px, 260px"
                  className="w-full max-w-[260px] shrink-0"
                />
              </div>
            </div>
          </EditorialBlock>

          <Divider />

          <EditorialBlock>
            <div className="grid gap-8 xl:grid-cols-[594fr_558fr] xl:gap-12">
              <div className="min-w-0 xl:order-1">
                <div className="grid gap-5 sm:grid-cols-[236fr_340fr] sm:gap-[18px]">
                  <EditorialFigure
                    image={images.abbeyRoadPaulista}
                    caption="Abbey Road, versão Paulista · Jul. 2026"
                    sizes="(min-width: 1440px) 236px, (min-width: 1280px) 20vw, (min-width: 640px) 41vw, calc(100vw - 32px)"
                  />
                  <EditorialFigure
                    image={images.futebolAmigos}
                    caption="Futebol entre amigos"
                    sizes="(min-width: 1440px) 340px, (min-width: 1280px) 28vw, (min-width: 640px) 59vw, calc(100vw - 32px)"
                    className="sm:self-start"
                  />
                </div>
              </div>

              <div className="min-w-0 xl:order-2">
                <Narrative
                  title="Um pouco da vida."
                  marker="04 / VIDA COTIDIANA · ARQUIVO PESSOAL"
                  paragraphs={[
                    "Gosto de sair com meus amigos, jogar bola, conhecer lugares novos e guardar alguns registros desses momentos.",
                    "Às vezes, é só uma brincadeira na Avenida Paulista tentando recriar a capa de um álbum dos Beatles. Outras vezes, é uma tarde jogando videogame ou um passeio sem muita coisa planejada.",
                    "Nem todo momento precisa ter uma grande história por trás. Alguns são especiais simplesmente porque foram bons.",
                  ]}
                />
              </div>
            </div>
          </EditorialBlock>

          <Divider />

          <motion.div
            {...motionProps}
            className="motion-reduce-final max-w-[920px]"
          >
            <h3 className="text-2xl font-medium leading-[1.25] text-text-primary md:text-[30px]">
              Ainda tenho muito para aprender, muitos lugares para conhecer e
              muita coisa para construir.
            </h3>
            <p className={`mt-4 ${bodyTextClass}`}>
              Essa é apenas uma parte da minha história.
            </p>
            <div className="mt-5">
              <Marker>05 / PARA CONTINUAR</Marker>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
