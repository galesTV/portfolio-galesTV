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

function Arrow({ dashed = false }: { dashed?: boolean }) {
  return (
    <svg aria-hidden="true" className="hidden text-text-muted md:inline" width="24" height="10" viewBox="0 0 24 10" fill="none">
      <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeDasharray={dashed ? "3 3" : undefined} />
    </svg>
  );
}

export function FalaFatecArchitectureFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="API Core na proposta multicanal"
      intro="Contribuição central da API e estado real das integrações."
      legend="O portal web foi integrado ao MVP. WhatsApp e Gemini integravam a proposta multicanal, mas a integração completa não foi validada."
      description="A API Core em FastAPI sustentou contratos e consultas acadêmicas demonstrados no hackathon. O portal web foi integrado e apresentado; WhatsApp e Gemini permaneceram parciais ou propostos dentro da visão multicanal, sem funcionamento completo comprovado."
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1.2fr_auto_1fr] md:items-center">
        <Node title="Portal web" detail="interface do MVP" state="demonstrado" />
        <Arrow />
        <Node title="API Core" detail="FastAPI, SQLAlchemy, SQLite, OpenAPI e JWT" state="implementado no hackathon" />
        <Arrow dashed />
        <div className="grid gap-2.5">
          <Node title="WhatsApp" detail="canal da proposta" state="integração parcial" />
          <Node title="IA / Gemini" detail="apoio da proposta" state="proposto/parcial" />
        </div>
      </div>
      <p className="mt-4 border-t border-border pt-4 text-sm leading-6 text-text-secondary">
        <span className="text-text-primary">Dados acadêmicos</span> — consultas e contratos da API dentro do escopo demonstrado. Conexões parciais ou não verificadas não são tratadas como concluídas.
      </p>
    </TechnicalFigure>
  );
}

export function FuraFilaOrderTransactionFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Pedido e itens em transação"
      intro="Sequência de pedido com fronteira transacional específica."
      legend="A atomicidade se limita à criação do pedido e seus itens; não representa checkout inteiro nem integração financeira."
      description="O carrinho gera um pedido. Na transação MySQL, pedido e itens são criados como escritas agrupadas. Commit e rollback são resultados alternativos: ou pedido e itens persistem, ou nenhum pedido parcial persiste."
    >
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <Node title="Carrinho" detail="itens escolhidos" state="implementado" />
        <Arrow />
        <Node title="Pedido solicitado" detail="dados do pedido" state="implementado" />
      </div>
      <div className="mt-5 rounded-md border border-accent/70 p-3">
        <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">Transação MySQL · fronteira específica</h3>
        <div className="grid gap-2.5 md:grid-cols-2">
          <Node title="Cria pedido" detail="escrita agrupada" />
          <Node title="Cria itens" detail="escritas agrupadas" />
        </div>
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Commit</span><br />Pedido e itens persistem.</p>
        <p className="text-sm leading-6 text-text-secondary"><span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">Rollback</span><br />Nenhum pedido parcial persiste.</p>
      </div>
    </TechnicalFigure>
  );
}

export function NaymiEditorialFlowFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Fluxo editorial"
      intro="Publicação sem alterar código."
      legend="GROQ consulta o conteúdo, Portable Text renderiza blocos estruturados e a revalidação atualiza as páginas sem transformar o fluxo em pipeline editorial complexo."
      description="A autora edita no Sanity Studio, o conteúdo estruturado fica no CMS, o Next.js consulta e renderiza as páginas públicas e o site publicado apresenta o conteúdo sem exigir alteração de código."
    >
      <ol role="list" className="grid gap-2 md:grid-cols-5">
        <li><Node title="Autora" detail="edita conteúdo" /></li>
        <li><Node title="Sanity Studio" detail="interface editorial" /></li>
        <li><Node title="Conteúdo no CMS" detail="posts e reels" /></li>
        <li><Node title="Next.js" detail="consulta e renderiza" /></li>
        <li><Node title="Site publicado" detail="conteúdo público" /></li>
      </ol>
    </TechnicalFigure>
  );
}

function SentinelaNode({
  title,
  detail,
  state,
  warning = false,
}: {
  title: string;
  detail: string;
  state: string;
  warning?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-md border border-border bg-surface-raised px-3 py-2.5">
      <strong className="text-sm font-medium leading-5 text-text-primary">{title}</strong>
      <p className="mt-2 text-xs leading-5 text-text-secondary md:text-sm">{detail}</p>
      <div className="mt-auto pt-3">
        <span className={`inline-flex rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${warning ? "text-text-muted" : "text-accent"}`}>
          {state}
        </span>
      </div>
    </div>
  );
}

function SentinelaFlowStep({
  children,
  first = false,
  className = "",
}: {
  children: React.ReactNode;
  first?: boolean;
  className?: string;
}) {
  return (
    <li className={`relative min-w-0 ${className}`}>
      {!first && (
        <svg aria-hidden="true" className="absolute -left-4 top-1/2 hidden -translate-y-1/2 text-text-muted lg:block" width="16" height="10" viewBox="0 0 24 10" fill="none">
          <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" />
        </svg>
      )}
      {children}
    </li>
  );
}

function SentinelaReviewQueueNode() {
  return (
    <div className="rounded-md border border-border bg-surface-raised px-3 py-2.5">
      <strong className="text-sm font-medium leading-5 text-text-primary">Findings / fila de revisão</strong>
      <p className="mt-2 text-xs leading-5 text-text-secondary md:text-sm">
        Cada Finding registra critério, evidência e limitação; evidência insuficiente permanece explícita.
      </p>
      <div className="mt-3 border-t border-border pt-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">Revisão humana</span>
        <p className="mt-1.5 text-xs leading-5 text-text-secondary md:text-sm">
          A fila agrupa ocorrências por movimento; status manual registra decisão humana, sem veredicto automático.
        </p>
      </div>
      <div className="pt-3">
        <span className="inline-flex rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
          implementado
        </span>
      </div>
    </div>
  );
}

export function SentinelaReviewFlowFigure() {
  return (
    <TechnicalFigure
      eyebrow="Figura 01"
      title="Das fontes oficiais à revisão humana"
      intro="Integração inicial de dados públicos, regras explicáveis e conferência humana."
      legend="Equivalente textual: fontes oficiais alimentam coleta limitada, normalização em modelo comum, regras determinísticas, Findings explicáveis e fila de revisão humana. Evidência insuficiente permanece explícita. Portal da Transparência depende de credencial e não foi executado no ambiente auditado. Referências regionais de preço complementam as regras; IA é ramo opcional e explicativo, fora do cálculo de evidências. Alerta não comprova fraude; ausência de alerta não comprova regularidade."
      description="Fontes oficiais alimentam coleta e normalização limitada, o modelo comum FoodMovement e regras determinísticas. As regras produzem Findings com critérios, evidências e limitações; esses achados alimentam uma fila de revisão humana com status manual. PNCP e Compras.gov.br foram exercitados por sondas públicas pontuais; Portal da Transparência depende de credencial. Referências regionais de preço entram como comparação limitada. IA é um ramo opcional e explicativo, fora do cálculo de evidências e sem decisão final."
    >
      <ol role="list" className="grid gap-3 lg:grid-cols-[1.15fr_repeat(4,minmax(0,1fr))] lg:items-start lg:gap-4">
        <SentinelaFlowStep first className="grid content-between gap-3 lg:row-span-2">
          <SentinelaNode
            title="PNCP"
            detail="publicações e itens de contratação"
            state="implementado · sondas pontuais"
          />
          <SentinelaNode
            title="Compras.gov.br"
            detail="CATMAT e preços praticados"
            state="implementado · sondas pontuais"
          />
          <SentinelaNode
            title="Portal da Transparência"
            detail="convênios e transferências"
            state="requer credencial · não executado"
            warning
          />
        </SentinelaFlowStep>
        <SentinelaFlowStep>
          <SentinelaNode
            title="Coleta e normalização inicial"
            detail="consultas independentes, filtros locais, tolerância a falhas e deduplicação por proveniência"
            state="implementado"
          />
        </SentinelaFlowStep>
        <SentinelaFlowStep>
          <SentinelaNode
            title="Modelo comum FoodMovement"
            detail="preserva fonte, identificador, valores, localidade, período e registro bruto"
            state="implementado"
          />
        </SentinelaFlowStep>
        <SentinelaFlowStep>
          <SentinelaNode
            title="Regras determinísticas"
            detail="duplicidade conservadora, preço atípico por mediana e dados obrigatórios ausentes"
            state="implementado"
          />
        </SentinelaFlowStep>
        <SentinelaFlowStep>
          <SentinelaReviewQueueNode />
        </SentinelaFlowStep>
        <li className="border-t border-border pt-4 lg:col-start-2 lg:col-span-4 lg:pt-3">
          <div className="grid gap-3 lg:grid-cols-2">
            <SentinelaNode
              title="Referência regional de preço"
              detail="Compras.gov.br complementa itens PNCP por UF/município; amostra insuficiente é sinal informativo, não alerta."
              state="implementado com limitações"
            />
            <SentinelaNode
              title="Análise com IA"
              detail="opcional e sob demanda; recebe registros e achados já calculados, sem produzir evidência nova."
              state="opcional · não validada end-to-end"
              warning
            />
          </div>
        </li>
      </ol>
    </TechnicalFigure>
  );
}
