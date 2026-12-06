import type { ReactNode } from "react";
import { TechnicalFigure } from "./TechnicalFigure";

function Node({ title, detail, state }: { title: string; detail?: string; state?: string }) {
  return (
    <div className="rounded-md border border-border bg-surface-raised px-3 py-2.5">
      <div className="text-sm font-medium leading-5 text-text-primary">{title}</div>
      {detail ? <div className="mt-1 text-xs leading-5 text-text-secondary md:text-sm">{detail}</div> : null}
      {state ? <div className="mt-1.5 inline-flex rounded-full border border-border px-2 py-0.5 font-mono text-xs text-text-muted">{state}</div> : null}
    </div>
  );
}

function Lane({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-text-muted">{label}</h3>
      <div className="grid gap-2.5">{children}</div>
    </section>
  );
}

function StepArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center text-text-muted">
      <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M5 0v12M1.5 9 5 13l3.5-4" stroke="currentColor" /></svg>
    </div>
  );
}

export function SinalizaArchitectureFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Arquitetura da plataforma"
      intro="Separação entre apresentação pública, aprendizagem, serviços gerenciados e processamento local."
      legend="Landing e PWA são aplicações independentes. Offline é parcial; sincronização remota integral e validação pedagógica não são presumidas."
      description="A landing apresenta o produto e conduz ao PWA, sem atuar como gateway técnico. O PWA contém trilhas, biblioteca cultural e laboratório experimental. Supabase sustenta autenticação e progresso com PostgreSQL e RLS. MediaPipe e o fallback offline parcial executam no navegador."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.5fr]">
        <Lane label="Aplicações independentes">
          <Node title="Landing" detail="apresentação pública; não é gateway técnico" state="implementado" />
          <Node title="PWA de aprendizagem" detail="experiência educacional" state="implementado" />
        </Lane>
        <div className="rounded-md border border-accent/70 p-3">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">Dentro do PWA</h3>
          <div className="grid gap-2.5 md:grid-cols-3">
            <Node title="Trilhas e conteúdo" detail="lições e progresso" />
            <Node title="Biblioteca cultural" detail="catálogo documental governado" />
            <Node title="Laboratório" detail="prática assistida" state="experimental" />
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Supabase</span> — Auth, PostgreSQL, migrations e RLS sustentam conta e progresso; validações integradas ainda são pendentes.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Navegador local</span> — MediaPipe, processamento de landmarks e service worker com fallback offline parcial.</p>
      </div>
    </TechnicalFigure>
  );
}

export function SinalizaVisionComparisonFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 02"
      title="PoC Python × laboratório PWA"
      intro="O que foi explorado na prova de conceito e o que o laboratório web efetivamente faz."
      legend="Não há conexão de transferência do classificador Python para a PWA nem reconhecimento de Libras. O resultado 99/100 foi avaliação controlada e restrita, não acurácia linguística."
      description="A PoC em Python usava OpenCV, MediaPipe, 21 landmarks e sete características geométricas para classificar três configurações estáticas em cenário controlado. O laboratório PWA usa câmera no navegador, MediaPipe e landmarks locais para orientação experimental de posição e estabilidade, sem classificador portado."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Lane label="PoC Python — implementação distinta">
          <Node title="Captura" detail="Python/OpenCV" state="experimental" />
          <StepArrow />
          <Node title="MediaPipe" detail="21 landmarks" />
          <StepArrow />
          <Node title="Características" detail="sete medidas geométricas" />
          <StepArrow />
          <Node title="Classificação restrita" detail="três configurações estáticas" state="escopo controlado" />
        </Lane>
        <Lane label="Laboratório PWA — implementação distinta">
          <Node title="Captura" detail="câmera no navegador" state="experimental" />
          <StepArrow />
          <Node title="MediaPipe" detail="landmarks locais" />
          <StepArrow />
          <Node title="Orientação" detail="posição e estabilidade" />
          <StepArrow />
          <Node title="Feedback" detail="prática assistida, sem classificação de sinais" state="não linguístico" />
        </Lane>
      </div>
    </TechnicalFigure>
  );
}

export function SinalizaGovernanceFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 03"
      title="Critérios de publicação de conteúdo"
      intro="Decisão de publicação com critérios distintos e comportamento fail-closed."
      legend="Exigir validação especializada não significa que ela já tenha sido realizada. Aprovação documental não é validação pedagógica, linguística, certificação ou endosso."
      description="Conteúdo começa como rascunho em uma versão específica e passa por revisão vinculada a essa versão. Critérios pedagógicos exigidos incluem validação especializada aplicável, que permanece pendente quando não há evidência de realização. Critérios documentais da Biblioteca Cultural são distintos. Se a evidência estiver ausente ou desatualizada, a publicação é bloqueada; somente critérios efetivamente satisfeitos permitem publicação."
    >
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <Node title="Conteúdo em rascunho" detail="versão específica" state="não público" />
        <svg aria-hidden="true" className="hidden text-text-muted md:inline" width="24" height="10" viewBox="0 0 24 10" fill="none"><path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" /></svg>
        <Node title="Revisão de critérios" detail="vinculada à versão analisada" state="fail-closed" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Lane label="Critérios pedagógicos">
          <p className="border-l border-border pl-3 text-sm leading-6 text-text-secondary"><span className="text-text-primary">Validação especializada exigida</span> — permanece pendente sem evidência de realização.</p>
        </Lane>
        <Lane label="Critérios documentais">
          <p className="border-l border-border pl-3 text-sm leading-6 text-text-secondary"><span className="text-text-primary">Origem, direitos de mídia e contexto</span> — critérios documentais próprios da Biblioteca Cultural.</p>
        </Lane>
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Se faltar evidência</span><br /><span className="text-text-primary">Bloqueado</span> — a versão não é publicada.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Se os critérios aplicáveis forem satisfeitos</span><br /><span className="text-text-primary">Publicado</span> — apenas para a versão revisada.</p>
      </div>
    </TechnicalFigure>
  );
}
