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

export function FinWiseArchitectureFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Caminhos de dados do aplicativo"
      intro="Caminhos independentes entre aplicativo mobile, API, Firebase e armazenamento local."
      legend="A arquitetura combina acesso pela API, operações diretas no Firebase e persistência local. Nem todas as operações passam pelo backend, e a sincronização integral dos dados locais não foi validada."
      description="O aplicativo React Native/Expo usa caminhos híbridos: API Express/TypeScript, SDK Firebase direto em alguns fluxos e AsyncStorage para persistência local. Firebase Auth sustenta autenticação e Firestore persistência remota, sem que todas as operações passem pela API nem haja sincronização remota integral dos dados locais."
    >
      <Node title="React Native / Expo" detail="aplicativo mobile" />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Lane label="Caminho API">
          <Node title="API Express/TypeScript" detail="rotas, controllers, middlewares e services" />
        </Lane>
        <Lane label="Caminho Firebase direto">
          <Node title="SDK Firebase" detail="alguns fluxos no cliente" />
        </Lane>
        <Lane label="Caminho local">
          <Node title="AsyncStorage" detail="persistência local no dispositivo" />
        </Lane>
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Firebase Auth</span> — autenticação.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="text-text-primary">Firestore</span> — persistência remota usada pelos caminhos aplicáveis.</p>
      </div>
    </TechnicalFigure>
  );
}

export function FinWiseGoalDepositFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 02"
      title="Depósito em metas"
      intro="Fronteira explícita do Firestore WriteBatch e garantias que ele não oferece."
      legend="O batch agrupa escritas atomicamente, mas não é uma transação completa de leitura/escrita, não isola as validações anteriores e não comprova segurança operacional contra concorrência."
      description="No depósito em metas, a API primeiro lê e verifica existência, propriedade, saldo e limite. Depois, um Firestore WriteBatch agrupa apenas as escritas de saldo, progresso da meta e extrato. O resultado do batch é commit ou falha do conjunto de escritas, sem isolamento das leituras anteriores."
    >
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <Node title="Depósito em meta" detail="valor informado" state="entrada" />
        <svg aria-hidden="true" className="hidden text-text-muted md:inline" width="24" height="10" viewBox="0 0 24 10" fill="none"><path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" /></svg>
        <Node title="Leituras e validações" detail="existência, propriedade, saldo e limite" state="fora do batch" />
      </div>
      <div className="mt-5 rounded-md border border-accent/70 p-3">
        <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">Firestore WriteBatch · somente escritas agrupadas</h3>
        <div className="grid gap-2.5 md:grid-cols-3">
          <Node title="Atualização de saldo" detail="escrita agrupada" />
          <Node title="Progresso da meta" detail="escrita agrupada" />
          <Node title="Registro de extrato" detail="escrita agrupada" />
        </div>
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Commit</span><br />Todas as escritas do batch confirmadas.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Falha</span><br />Nenhuma escrita do batch confirmada.</p>
      </div>
    </TechnicalFigure>
  );
}
