import type { ReactNode } from "react";
import { TechnicalFigure } from "./TechnicalFigure";

function Node({ title, detail, state, className = "" }: { title: string; detail?: string; state?: string; className?: string }) {
  return (
    <div className={`rounded-md border border-border bg-surface-raised px-3 py-2.5 ${className}`}>
      <div className="text-sm font-medium leading-5 text-text-primary">{title}</div>
      {detail ? <div className="mt-1 text-xs leading-5 text-text-secondary md:text-sm">{detail}</div> : null}
      {state ? <div className="mt-1.5 inline-flex rounded-full border border-border px-2 py-0.5 font-mono text-xs text-text-muted">{state}</div> : null}
    </div>
  );
}

function Lane({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-text-muted">{label}</h3>
      <div className="grid gap-2.5">{children}</div>
    </section>
  );
}

function Arrow({ label, verticalBelowXl = false }: { label?: string; verticalBelowXl?: boolean }) {
  const verticalClass = verticalBelowXl ? "xl:hidden" : "md:hidden";
  const horizontalClass = verticalBelowXl ? "hidden xl:inline" : "hidden md:inline";

  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2 text-text-muted">
      <svg className={verticalClass} width="10" height="18" viewBox="0 0 10 18" fill="none"><path d="M5 0v14M1.5 11 5 15l3.5-4" stroke="currentColor" /></svg>
      <svg className={horizontalClass} width="26" height="10" viewBox="0 0 26 10" fill="none"><path d="M0 5h22M18 1l4 4-4 4" stroke="currentColor" /></svg>
      {label ? <span className="font-mono text-xs">{label}</span> : null}
    </div>
  );
}

function Relation({ from, to, label, detail }: { from: string; to: string; label: string; detail?: string }) {
  return (
    <li className="grid gap-1 border-l border-border pl-3 text-sm leading-5 text-text-secondary md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-3">
      <span className="text-text-primary">{from}</span>
      <span className="font-mono text-xs text-accent">{label}</span>
      <span><span className="text-text-primary">{to}</span>{detail ? ` — ${detail}` : ""}</span>
    </li>
  );
}

export function OrquestraArchitectureFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Arquitetura do sistema"
      intro="Mapa das responsabilidades entre interface experimental, aplicação backend, persistência e processamento assíncrono."
      legend="API e processors executam no mesmo processo. Redis/BullMQ representa a fila técnica de jobs, não a fila de espera do domínio."
      description="O frontend experimental comunica-se com a API por HTTP e, na linha mais recente, por WebSocket experimental. A API coordena o domínio, persiste em PostgreSQL por Prisma e publica jobs em Redis/BullMQ. Processors no mesmo processo consomem jobs, revalidam estado e persistem alterações."
    >
      <div className="grid gap-3 xl:grid-cols-[0.8fr_auto_1.4fr] xl:items-center">
        <Node title="Frontend" detail="acompanhamento e confirmação" state="experimental" />
        <Arrow label="HTTP" verticalBelowXl />
        <div className="rounded-md border border-accent/70 p-3">
          <div className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">Mesmo processo da aplicação</div>
          <div className="grid gap-2.5 md:grid-cols-3">
            <Node title="API NestJS" detail="controllers e services" />
            <Node title="Domínio" detail="agendamentos e fila de espera" state="main/develop" />
            <Node title="Processors" detail="promoção, expiração e notificações" />
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-text-secondary">Comunicação via WebSocket é experimental na linha mais recente e separada do fluxo HTTP.</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Lane label="Recursos">
          <Node title="PostgreSQL + Prisma" detail="fonte de verdade, transações e constraints" />
          <Node title="Redis + BullMQ" detail="filas técnicas de jobs" />
        </Lane>
        <Lane label="Relações operacionais">
          <ul role="list" className="grid gap-2.5">
            <Relation from="API/domínio" label="persiste em" to="PostgreSQL" detail="operações de banco" />
            <Relation from="API" label="publica em" to="Redis/BullMQ" detail="jobs assíncronos" />
            <Relation from="Processors" label="consomem" to="jobs" detail="revalidam e persistem em PostgreSQL" />
          </ul>
        </Lane>
      </div>
    </TechnicalFigure>
  );
}

export function OrquestraSchedulingFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 02"
      title="Agendamento, fila e promoção"
      intro="Fluxo condicional de criação ou espera na evolução em develop, separado do cancelamento e da promoção assíncrona."
      legend="A fila de espera pertence ao domínio; BullMQ é infraestrutura técnica. Nem todo job promove um candidato, e não há promessa de entrega exatamente uma vez."
      description="Uma solicitação passa por validação e disponibilidade. Se o horário estiver disponível, o agendamento é criado; se estiver ocupado, o cliente entra na fila de espera. Separadamente, um cancelamento pode gerar processamento assíncrono que revalida o estado e promove um candidato elegível quando aplicável."
    >
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <Node title="Solicitação" detail="estabelecimento e horário" />
        <Arrow />
        <Node title="Validação" detail="slot, antecedência e regras" />
        <Arrow />
        <Node title="Disponibilidade" detail="decisão por estabelecimento + horário" />
      </div>
      <div className="mt-4 grid gap-3 border-l border-border pl-4 md:grid-cols-2">
        <div><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Se disponível</span><p className="mt-1 text-sm leading-6 text-text-primary">Cria agendamento para o cliente.</p></div>
        <div><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Se ocupado</span><p className="mt-1 text-sm leading-6 text-text-primary">Entra na fila de espera escopada por horário.</p></div>
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <h3 className="text-sm font-medium text-text-primary">Fluxo relacionado: cancelamento e promoção</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
          <Node title="Cancelamento" detail="libera o horário" />
          <Arrow />
          <Node title="Job BullMQ" detail="processamento assíncrono" />
          <Arrow />
          <Node title="Revalidação" detail="estado, identidade e horário" />
          <Arrow />
          <Node title="Promoção" detail="candidato elegível, quando aplicável" />
        </div>
      </div>
    </TechnicalFigure>
  );
}

export function OrquestraConcurrencyFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 03"
      title="Concorrência e integridade"
      intro="Relação entre requisições concorrentes, mecanismos transacionais e invariantes estruturais para o mesmo horário."
      legend="A linha de desenvolvimento combina transações, restrições de integridade e serialização por horário. Advisory lock: Implementado em develop — runtime a revalidar."
      description="Requisições concorrentes para o mesmo estabelecimento e horário usam o escopo do slot como referência de integridade. Na transação, o código develop chama um advisory transaction lock. PostgreSQL mantém restrições estruturais, incluindo índice parcial único para agendamentos ativos e unicidade de posições da fila. A eficácia operacional do lock ainda precisa ser revalidada."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_auto_1.3fr] lg:items-start">
        <Lane label="Cenário convergente">
          <Node title="Requisições concorrentes" detail="mesmo estabelecimento e horário" />
          <p className="border-l border-accent pl-3 text-sm leading-6 text-text-secondary">Escopo de integridade: <span className="font-mono text-text-primary">establishmentId + startTime</span></p>
        </Lane>
        <Arrow />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Lane label="Dentro da transação">
            <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Transações interativas</span> agrupam operações relacionadas.</p>
            <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Advisory transaction lock</span> serializa por slot.</p>
          </Lane>
          <Lane label="Restrições PostgreSQL">
            <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Índice parcial único</span> busca impedir dois agendamentos ativos no mesmo slot.</p>
            <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Unicidade de posição</span> preserva invariantes da fila.</p>
          </Lane>
        </div>
      </div>
      <div className="mt-5 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Garantia pretendida</span><br />Evitar agendamentos ativos duplicados e posições inconsistentes.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Validação pendente</span><br />A regressão runtime impede afirmar eficácia operacional comprovada.</p>
      </div>
    </TechnicalFigure>
  );
}
