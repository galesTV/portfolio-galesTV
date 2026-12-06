import type { ReactNode } from "react";

type TechnicalFigureProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  legend: string;
  description: string;
  children: ReactNode;
};

export function TechnicalFigure({ eyebrow, title, intro, legend, description, children }: TechnicalFigureProps) {
  return (
    <figure className="border-t border-border py-8">
      <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</div>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-text-primary md:text-3xl">{title}</h2>
      {intro ? <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary md:text-base">{intro}</p> : null}
      <div className="mt-6 border-l border-accent/70 pl-4 md:pl-6">{children}</div>
      <figcaption className="mt-4 space-y-3">
        <p className="text-sm leading-6 text-text-secondary">{legend}</p>
        <p className="sr-only">{description}</p>
      </figcaption>
    </figure>
  );
}
