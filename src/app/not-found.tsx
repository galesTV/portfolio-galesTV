import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Página não encontrada — Gael Guzman",
  description: "A página que você procura não existe ou pode ter sido movida.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-screen items-center bg-background text-text-primary"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
            <span className="text-accent">ERRO</span>
            <span className="mx-2 text-border">/</span>
            404
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
            Fora da rota.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary md:text-lg">
            A página que você procura não existe ou pode ter sido movida.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <ArrowLeft size={15} />
              Voltar ao início
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-border px-5 py-3 text-sm text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Explorar projetos
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            GAEL<span className="text-accent">.</span>GUZMAN — Construir é resolver.
          </p>
        </div>
      </div>
    </main>
  );
}
