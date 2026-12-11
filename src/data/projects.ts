export type ProjectGalleryKind =
  | "horizontal-web"
  | "vertical-mobile"
  | "multi-screen"
  | "terminal-evidence"
  | "documentary-photo"
  | "design-prototype"
  | "experimental-cv";

export interface ProjectGalleryTextAlternative {
  summary: string;
  type: "transcript" | "equivalent-description";
  sections: Array<{
    title: string;
    content: string;
  }>;
}

export interface ProjectGalleryItem {
  url: string;
  alt?: string;
  caption?: string;
  kind?: ProjectGalleryKind;
  width?: number;
  height?: number;
  fit?: "cover" | "contain";
  evidenceNote?: string;
  group?: string;
  groupTitle?: string;
  groupNote?: string;
  layout?: "grid" | "stack" | "media-context";
  eyebrow?: string;
  textAlternative?: ProjectGalleryTextAlternative;
}

export type EditorialMediaPresentation =
  | {
      mode: "cover";
      aspectRatio: readonly [number, number];
      position?: "center" | "top";
    }
  | {
      mode: "contain";
      aspectRatio: readonly [number, number];
      position?: "center" | "top";
    }
  | { mode: "natural" };

export interface EditorialProjectMedia {
  url: string;
  alt: string;
  caption: string;
  evidenceNote: string;
  width: number;
  height: number;
  presentation: EditorialMediaPresentation;
}

export type ProjectLinkType =
  | "demo"
  | "repository"
  | "release"
  | "documentation"
  | "poc"
  | "video"
  | "article";

export interface ProjectLink {
  label: string;
  url: string;
  type?: ProjectLinkType;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  period: string;
  imageUrl?: string;
  gallery?: ProjectGalleryItem[];
  color?: string;
  description: string;
  fullDescription: string;
  tags: string[];
  backendRepo?: string;
  frontendRepo?: string;
  liveUrl?: string;
  primaryLink?: ProjectLink;
  secondaryLink?: ProjectLink;
  evidenceLinks?: ProjectLink[];
  features: string[];
  architecture?: string[];
  featured?: boolean;
  contextLabel?: string;
  contribution?: string;
  metadata?: {
    description: string;
  };
  galleryPlacement?: "beforeContent" | "afterSolution";
  editorialMedia?: EditorialProjectMedia;
  technicalFigure?: "sentinela-review-flow";
  caseStudy?: {
    summary?: string;
    context?: string;
    problem?: string;
    role?: string;
    contribution?: string;
    decisions?: string[];
    challenges?: string[];
    solution?: string;
    result?: string;
    evidence?: string[];
    currentState?: string;
    limitations?: string[];
    learnings?: string[];
    future?: string[];
  };
}

const orquestraWorkerTranscriptTextAlternative: ProjectGalleryTextAlternative = {
  summary: "Consultar transcrição textual",
  type: "transcript",
  sections: [
    {
      title: "API real",
      content: `POST /appointments → HTTP 201
{
  "id": "d3fbafa3-bd98-4842-b16b-582072b988c7",
  "startTime": "2026-12-07T17:00:00.000Z",
  "status": "SCHEDULED",
  "customerId": "22222222-2222-4222-8222-222222222222",
  "establishmentId": "11111111-1111-4111-8111-111111111111"
}

PATCH /appointments/d3fbafa3-bd98-4842-b16b-582072b988c7/cancel → HTTP 200
{
  "id": "d3fbafa3-bd98-4842-b16b-582072b988c7",
  "startTime": "2026-12-07T17:00:00.000Z",
  "status": "CANCELED",
  "customerId": "22222222-2222-4222-8222-222222222222",
  "establishmentId": "11111111-1111-4111-8111-111111111111"
}`,
    },
    {
      title: "PostgreSQL antes/depois",
      content: `BEFORE cancellation — appointments
                  id                  |              customerId              |  status   |      startTime
--------------------------------------+--------------------------------------+-----------+---------------------
 d3fbafa3-bd98-4842-b16b-582072b988c7 | 22222222-2222-4222-8222-222222222222 | SCHEDULED | 2026-12-07 17:00:00
(1 row)

BEFORE cancellation — waiting queue
                  id                  |              customerId              | position |        joinedAt
--------------------------------------+--------------------------------------+----------+-------------------------
 eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee | 33333333-3333-4333-8333-333333333333 |        1 | 2026-12-07 15:08:18.859
 ffffffff-ffff-4fff-8fff-ffffffffffff | 44444444-4444-4444-8444-444444444444 |        2 | 2026-12-07 15:08:18.859
(2 rows)

AFTER worker processing — appointments
                  id                  |              customerId              |        status        |        startTime
--------------------------------------+--------------------------------------+----------------------+-------------------------
 9e9bb1fc-8080-4865-9828-5dd157976864 | 33333333-3333-4333-8333-333333333333 | WAITING_CONFIRMATION | 2026-12-07 15:08:19.147
 d3fbafa3-bd98-4842-b16b-582072b988c7 | 22222222-2222-4222-8222-222222222222 | CANCELED             | 2026-12-07 17:00:00
(2 rows)

AFTER worker processing — waiting queue
                  id                  |              customerId              | position |        joinedAt
--------------------------------------+--------------------------------------+----------+-------------------------
 ffffffff-ffff-4fff-8fff-ffffffffffff | 44444444-4444-4444-8444-444444444444 |        2 | 2026-12-07 15:08:18.859
(1 row)

`,
    },
    {
      title: "Worker e notificação",
      content: `[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [AppointmentsProcessor] ⚙️ Processing job 1 of type: process-cancellation
[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [AppointmentsProcessor] 🔄 Orchestrating queue for the establishment: 11111111-1111-4111-8111-111111111111
[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [AppointmentsProcessor] ✅ Client 33333333-3333-4333-8333-333333333333 promoted successfully!
[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [NotificationProcessor] ✉️ Processing notification for job 1
[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [NotificationProcessor] 📢 [NOTIFICATION] Hello 33333333-3333-4333-8333-333333333333! A spot has opened at establishment 11111111-1111-4111-8111-111111111111.
[Nest] 20055  - 12/07/2026, 2:54:04 PM     LOG [NotificationProcessor] ⏳ You have 10 minutes to confirm your appointment, or the spot will be offered to the next person!
[Nest] 20055  - 12/07/2026, 3:04:04 PM     LOG [AppointmentsProcessor] ⚙️ Processing job 2 of type: check-expiration
[Nest] 20055  - 12/07/2026, 3:08:19 PM     LOG [AppointmentsProcessor] ⚙️ Processing job 3 of type: process-cancellation
[Nest] 20055  - 12/07/2026, 3:08:19 PM     LOG [AppointmentsProcessor] 🔄 Orchestrating queue for the establishment: 11111111-1111-4111-8111-111111111111
[Nest] 20055  - 12/07/2026, 3:08:19 PM     LOG [AppointmentsProcessor] ✅ Client 33333333-3333-4333-8333-333333333333 promoted successfully!
[Nest] 20055  - 12/07/2026, 3:18:19 PM     LOG [AppointmentsProcessor] ⚙️ Processing job 4 of type: check-expiration
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [AppointmentsProcessor] ⚙️ Processing job 6 of type: process-cancellation
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [AppointmentsProcessor] 🔄 Orchestrating queue for the establishment: 11111111-1111-4111-8111-111111111111
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [AppointmentsProcessor] ✅ Client 44444444-4444-4444-8444-444444444444 promoted successfully!
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [NotificationProcessor] ✉️ Processing notification for job 3
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [NotificationProcessor] 📢 [NOTIFICATION] Hello 44444444-4444-4444-8444-444444444444! A spot has opened at establishment 11111111-1111-4111-8111-111111111111.
[Nest] 20055  - 12/07/2026, 3:19:59 PM     LOG [NotificationProcessor] ⏳ You have 10 minutes to confirm your appointment, or the spot will be offered to the next person!`,
    },
    {
      title: "Leitura editorial",
      content: `O primeiro agendamento foi cancelado pela API. O worker consumiu process-cancellation, removeu o primeiro cliente da WaitingQueue e criou um appointment WAITING_CONFIRMATION. A posição do segundo cliente remanescente não foi renumerada na branch main.`,
    },
    {
      title: "Nota da composição",
      content: `Composição editorial de saída real; cores ANSI normalizadas. Logs completos em reproduction/output/.`,
    },
  ],
};

const orquestraBullmqTextAlternative: ProjectGalleryTextAlternative = {
  summary: "Consultar transcrição textual",
  type: "transcript",
  sections: [
    {
      title: "Job process-cancellation concluído",
      content: `opts
{"attempts":0}
ats
1
data
{"appointmentId":"0251bf40-6b64-48d2-813a-e6d3acbc2088","establishmentId":"11111111-1111-4111-8111-111111111111"}
timestamp
1796655244892
delay
0
name
process-cancellation
processedOn
1796655244894
finishedOn
1796655244912
returnvalue
null
priority
0
atm
1`,
    },
    {
      title: "Job check-expiration agendado",
      content: `timestamp
1796655244911
opts
{"delay":600000,"attempts":0}
name
check-expiration
priority
0
data
{"customerId":"33333333-3333-4333-8333-333333333333","establishmentId":"11111111-1111-4111-8111-111111111111"}
delay
600000`,
    },
    {
      title: "Chaves BullMQ observadas",
      content: `bull:appointment-queue:1
bull:appointment-queue:2
bull:appointment-queue:completed
bull:appointment-queue:delayed
bull:appointment-queue:events
bull:appointment-queue:id
bull:appointment-queue:meta
bull:appointment-queue:stalled-check
bull:notification-queue:1
bull:notification-queue:completed
bull:notification-queue:events
bull:notification-queue:id
bull:notification-queue:meta
bull:notification-queue:stalled-check`,
    },
    {
      title: "Nota de escopo",
      content: `BullMQ/Redis é a espinha dorsal assíncrona de jobs. Não é a fila de espera de domínio; a fila de clientes é persistida em PostgreSQL.`,
    },
    {
      title: "Nota da composição",
      content: `Composição editorial de saída real; cores ANSI normalizadas. Logs completos em reproduction/output/.`,
    },
  ],
};

const falaFatecOpenApiTextAlternative: ProjectGalleryTextAlternative = {
  summary: "Consultar descrição textual da API",
  type: "equivalent-description",
  sections: [
    {
      title: "Identificação da documentação",
      content: `Título visível: FATEC Itaquera API
Fonte indicada: /openapi.json
Descrição visível: API de comunicação acadêmica para professores, alunos e chatbot da FATEC Itaquera.`,
    },
    {
      title: "Grupo default — rotas visíveis",
      content: `POST /professores — Criar Professor
POST /login — Login Professor
POST /comunicados — Criar Comunicado
GET /comunicados — Listar Comunicados
GET /comunicados/pendentes — Listar Pendentes
GET /comunicados/{comunicado_id} — Buscar Comunicado
PUT /comunicados/{comunicado_id} — Atualizar Comunicado
DELETE /comunicados/{comunicado_id} — Deletar Comunicado
PATCH /comunicados/{comunicado_id}/marcar-enviado — Marcar Como Enviado
POST /alunos — Criar Aluno`,
    },
    {
      title: "Limite da evidência visual",
      content: `O recorte termina na linha POST /alunos — Criar Aluno. Rotas adicionais do documento OpenAPI não estão visíveis nessa captura e não foram incluídas nesta descrição.`,
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "orquestra-queue-system",
    title: "Orquestra Queue System",
    metadata: {
      description:
        "Estudo de caso de um sistema autoral de agendamentos e filas, com foco em modelagem de domínio, arquitetura backend e processamento assíncrono.",
    },
    featured: true,
    contextLabel: "Projeto autoral · Backend / Sistemas",
    contribution: "Modelagem de domínio, arquitetura backend e processamento assíncrono.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O Orquestra nasceu da minha vontade de explorar problemas de backend além do CRUD. Iniciei o projeto em maio de 2026 para estudar agendamentos, filas de espera e processamento assíncrono: como redistribuir um horário cancelado sem perder a ordem da fila nem comprometer a consistência dos dados.",
      problem:
        "Cancelamentos podem deixar horários ociosos mesmo quando existem clientes interessados. Para redistribuí-los, o sistema precisa preservar a ordem da fila, associar cada cliente ao horário correto, evitar agendamentos ativos duplicados e coordenar confirmação, expiração e operações concorrentes entre API e workers.",
      contribution:
        "Minha contribuição principal está no backend: modelagem do domínio, regras de agendamento, filas de espera, workers, transações e constraints. Também desenvolvi um protótipo de interface em Next.js com auxílio significativo de IA e ajustes manuais para exercitar acompanhamento e confirmação.",
      decisions: [
        "A fila evoluiu de uma fila única por estabelecimento para filas específicas por horário, aproximando a modelagem do problema real.",
        "PostgreSQL permanece como fonte de verdade. Transações interativas agrupam operações relacionadas, e um índice parcial único busca impedir dois agendamentos ativos no mesmo estabelecimento e horário.",
        "Advisory transaction locks foram implementados na linha de desenvolvimento para serializar operações por estabelecimento e horário. O mecanismo existe no código, mas a regressão runtime impede afirmar eficácia operacional neste momento.",
        "Redis e BullMQ sustentam o processamento assíncrono de promoção, expiração e notificações, separando a fila de espera do domínio da fila técnica de jobs.",
        "Os jobs de expiração carregam a identidade do agendamento e do horário. Antes de cancelar uma reserva, o worker revalida essas informações e verifica seu estado atual, reduzindo o risco de interferência de jobs obsoletos.",
        "A renumeração da fila usa um offset temporário durante a transação para evitar colisões com a restrição de unicidade das posições.",
      ],
      solution:
        "A solução combina API REST em NestJS, PostgreSQL como fonte de verdade, Prisma, Redis/BullMQ e processors de agendamento e notificação no mesmo processo. A release inicial exercitou localmente a promoção assíncrona após cancelamento; a linha de desenvolvimento evoluiu essa base com catálogo de horários, filas por estabelecimento e horário e atualização experimental via WebSocket.",
      result:
        "A promoção da release inicial foi exercitada em ambiente local, embora usasse o horário errado — problema que motivou a evolução da modelagem. As migrations da linha mais recente foram aplicadas no ambiente auditado, e o código passou a incluir mecanismos mais rigorosos de integridade e concorrência.",
      currentState:
        "Projeto em desenvolvimento. A release inicial e a linha de desenvolvimento possuem níveis diferentes de maturidade; a versão mais avançada ainda não foi homologada de ponta a ponta, e o frontend permanece experimental.",
      limitations: [
        "A chamada do advisory lock apresenta regressão runtime na linha mais recente; o fluxo central precisa ser corrigido e revalidado com dependências reais.",
        "A publicação de jobs não é transacional em relação ao PostgreSQL. Transactional Outbox é uma direção de evolução, ainda não integrada.",
        "O frontend possui integração incompleta, e autenticação/autorização ainda estão em evolução.",
        "Não há validação formal de concorrência ou escala, operação com usuários reais nem implantação em ambiente produtivo.",
      ],
      learnings: [
        "Uma fila de negócio e uma fila técnica de processamento resolvem problemas diferentes e precisam de responsabilidades claras.",
        "Invariantes críticas precisam ser preservadas no banco de dados, não apenas na lógica da aplicação.",
        "Jobs assíncronos precisam carregar contexto suficiente e revalidar estado antes de alterar o domínio.",
        "Testes com PostgreSQL e Redis reais são necessários para validar integrações que mocks não conseguem comprovar.",
      ],
      future: [
        "Transformar os fluxos críticos em testes reproduzíveis com PostgreSQL e Redis reais, usando-os para validar a correção do advisory lock e a introdução de outbox.",
        "Completar autenticação, autorização e o fluxo de agendamento no frontend.",
        "Separar claramente o que está implementado, em evolução ou planejado antes de qualquer uso mais próximo de produção.",
      ],
    },
    color: "#0a3884",
    tagline:
      "Estudo de caso backend sobre agendamentos, filas de espera, concorrência e processamento assíncrono.",
    role: "Backend autoral em evolução",
    period: "Mai/2026 — em evolução",
    imageUrl: "/orquestra.png",
    gallery: [
      {
        url: "/projects/orquestra-queue-system/orquestra-main-composite.webp",
        alt: "Composição editorial com a interface promovida do Orquestra ao lado de evidências reais de API, banco e worker.",
        caption:
          "Composição editorial de capturas reais do frontend experimental e da execução backend; não representa uma única tela do produto.",
        kind: "multi-screen",
        width: 1600,
        height: 889,
        fit: "contain",
        evidenceNote:
          "A interface promovida foi sustentada por fixture. A branch main foi exercitada localmente no fluxo de criação, cancelamento, execução do worker e promoção, sem validar integralmente a aplicação.",
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-search-crop.webp",
        alt: "Interface experimental de busca do Orquestra com campos para establishment ID e customer ID.",
        caption: "Busca e acompanhamento de agendamento.",
        kind: "horizontal-web",
        width: 940,
        height: 680,
        fit: "contain",
        group: "experimental-interfaces",
        groupTitle: "Interfaces experimentais relacionadas",
        groupNote:
          "As três capturas abaixo são estados relacionados do frontend experimental local, sustentados por fixtures. Elas não constituem um fluxo integrado validado de ponta a ponta.",
        layout: "grid",
        evidenceNote: "Captura real da interface experimental em ambiente local.",
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-waiting-crop.webp",
        alt: "Interface experimental da sala de espera do Orquestra indicando posição na fila e tempo estimado.",
        caption: "Sala de espera com posição na fila.",
        kind: "horizontal-web",
        width: 940,
        height: 680,
        fit: "contain",
        group: "experimental-interfaces",
        evidenceNote: "Estado visual de acompanhamento; não comprova transição executada pelo worker.",
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-promoted-crop.webp",
        alt: "Interface experimental do Orquestra informando que a vez chegou, com contador e ação de confirmação.",
        caption: "Promoção aguardando confirmação.",
        kind: "horizontal-web",
        width: 940,
        height: 730,
        fit: "contain",
        group: "experimental-interfaces",
        evidenceNote: "Estado sustentado por fixture direto no PostgreSQL descartável.",
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-mobile-waiting-crop.webp",
        alt: "Visualização mobile experimental da sala de espera do Orquestra.",
        caption: "Sala de espera em viewport mobile.",
        kind: "vertical-mobile",
        width: 390,
        height: 740,
        fit: "contain",
        group: "mobile-context",
        groupTitle: "Leitura mobile do acompanhamento",
        groupNote:
          "A composição aproxima a captura vertical do contexto editorial em desktop. O recorte conservador remove apenas a faixa inferior vazia que continha o indicador de desenvolvimento do Next.js; o conteúdo da interface permanece intacto.",
        layout: "media-context",
        evidenceNote:
          "Captura real do frontend experimental sustentado por fixture; não representa validação end-to-end da aplicação.",
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-worker-transcript.png",
        alt: "Composição de saídas reais de API, PostgreSQL e worker mostrando cancelamento, fila e promoção assíncrona.",
        caption: "Execução local do backend após cancelamento.",
        kind: "terminal-evidence",
        width: 1600,
        height: 1799,
        fit: "contain",
        group: "backend-evidence",
        groupTitle: "Evidências backend locais",
        groupNote:
          "Os registros abaixo documentam execução local com dados sintéticos. Eles não demonstram escala, produção nem garantias formais de concorrência.",
        layout: "stack",
        eyebrow: "Transcript de execução",
        evidenceNote:
          "Composição editorial de saídas reais da branch main no fluxo de criação, cancelamento, execução do worker e promoção.",
        textAlternative: orquestraWorkerTranscriptTextAlternative,
      },
      {
        url: "/projects/orquestra-queue-system/orquestra-bullmq-jobs.webp",
        alt: "Interface do BullMQ com jobs de processamento e estados observados durante a execução local.",
        caption: "Jobs e estados observados no BullMQ.",
        kind: "terminal-evidence",
        width: 1400,
        height: 1026,
        fit: "contain",
        group: "backend-evidence",
        eyebrow: "Observação BullMQ",
        evidenceNote:
          "A fila técnica de jobs é distinta da fila de espera do domínio; a observação local não comprova garantias de concorrência.",
        textAlternative: orquestraBullmqTextAlternative,
      },
    ],
    editorialMedia: {
      url: "/projects/orquestra-queue-system/orquestra-main-composite.webp",
      alt: "Composição editorial com a interface promovida do Orquestra ao lado de evidências reais de API, banco e worker.",
      caption: "Composição documental de capturas reais do frontend experimental e da execução backend.",
      evidenceNote: "Composição editorial · interface experimental sustentada por fixture · backend exercitado localmente",
      width: 1600,
      height: 889,
      presentation: { mode: "cover", aspectRatio: [16, 10] },
    },
    description:
      "Sistema autoral de agendamentos e filas de espera criado para aprofundar concorrência, integridade transacional e processamento assíncrono em backend.",
    fullDescription:
      "O Orquestra Queue System é um projeto backend autoral em evolução, criado para explorar problemas de agendamento que vão além de operações CRUD. A solução investiga como redistribuir horários cancelados para clientes em fila por meio de workers assíncronos, preservando ordenação, integridade transacional e consistência entre PostgreSQL, Redis e BullMQ. A release inicial exercitou localmente a promoção assíncrona; a linha de desenvolvimento evoluiu para filas por estabelecimento e horário, catálogo de slots, transações, constraints e proteção contra jobs obsoletos. O projeto continua em desenvolvimento e não é apresentado como produto em produção.",
    tags: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "BullMQ",
      "REST API",
      "Next.js",
      "Socket.IO",
    ],
    primaryLink: {
      label: "Backend",
      url: "https://github.com/galesTV/orquestra-queue-system",
      type: "repository",
    },
    secondaryLink: {
      label: "Frontend experimental",
      url: "https://github.com/galesTV/orquestra-queue-system-frontend",
      type: "repository",
    },
    evidenceLinks: [
      {
        label: "Advisory lock por slot",
        url: "https://github.com/galesTV/orquestra-queue-system/blob/550d5784f83be41fe26aefaa0ac947aafa124e71/src/appointments/appointment-slot-lock.ts",
        type: "documentation",
      },
      {
        label: "Workers de promoção e expiração",
        url: "https://github.com/galesTV/orquestra-queue-system/blob/550d5784f83be41fe26aefaa0ac947aafa124e71/src/appointments/processors/appointment.processor.ts",
        type: "documentation",
      },
      {
        label: "Migration de concorrência",
        url: "https://github.com/galesTV/orquestra-queue-system/blob/550d5784f83be41fe26aefaa0ac947aafa124e71/prisma/migrations/20261011180000_appointment_slot_concurrency/migration.sql",
        type: "documentation",
      },
    ],
    features: [
      "Ciclo de agendamentos com criação, cancelamento, confirmação e remarcação no backend",
      "Fila de espera por estabelecimento e horário na linha de desenvolvimento",
      "Promoção e expiração assíncronas com workers dedicados",
      "Catálogo explícito de horários com política de antecedência e horizonte",
      "Acompanhamento experimental do cliente em Next.js, com WebSocket na versão mais recente",
    ],
    architecture: [
      "API REST em NestJS, com API e workers no mesmo processo na arquitetura auditada",
      "PostgreSQL como fonte de verdade, acessado por Prisma com transações interativas e constraints",
      "Redis/BullMQ para jobs de promoção, expiração e notificação",
      "Workers de agendamento e notificação separados por responsabilidade",
      "Frontend experimental em Next.js e Socket.IO no protótipo mais recente",
    ],
  },
  {
    slug: "sinaliza",
    title: "Sinaliza",
    metadata: {
    description:
        "Plataforma experimental de aprendizagem de Libras desenvolvida para o HackBrasil, explorando visão computacional, educação e desenvolvimento full stack.",
    },
    featured: true,
    contextLabel: "HackBrasil · Produto educacional / Full stack",
    contribution: "Engenharia full stack, visão computacional e desenvolvimento de produto.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O Sinaliza nasceu de um interesse pessoal por Libras iniciado durante minha formação técnica na ETEC e ganhou nova oportunidade no HackBrasil 2026, na trilha de acesso à educação. Participei individualmente, explorando como a tecnologia poderia tornar os primeiros passos de aprendizagem mais visuais e estruturados. O projeto evoluiu de uma PoC em Python para uma plataforma web com apresentação cinematográfica, PWA educacional, estrutura curricular e laboratório experimental de visão computacional.",
      problem:
        "Criar uma experiência para os primeiros passos em Libras exigia equilibrar experimentação, clareza de aprendizagem e responsabilidade cultural, sem transformar rastreamento geométrico de mãos em promessa de tradução, reconhecimento linguístico ou eficácia pedagógica não comprovada.",
      contribution:
        "Projeto individual em que conduzi direção de produto, escopo, documentação, decisões técnicas, arquitetura, integração full stack, experimentos de visão computacional e entrega. Usei IA como apoio ao desenvolvimento, mantendo curadoria, integração, validação e responsabilidade pelas escolhas publicadas.",
      solution:
        "A solução combina uma landing cinematográfica em cinco atos e um PWA educacional com trilhas, módulos, motor de lições, experiência guiada demonstrativa, Biblioteca Cultural, autenticação, progresso e fallback offline. A landing usa Three.js e a identidade Constelação; o laboratório experimental do PWA permanece separado da jornada pedagógica oficial.",
      decisions: [
        "Duas aplicações Next.js independentes separam landing e PWA, com deployments próprios e sem adicionar uma camada de monorepo que o projeto não utiliza. Supabase Auth, PostgreSQL, migrations e RLS sustentam autenticação e progresso; a sincronização remota ainda requer validação integrada.",
        "A governança pedagógica foi incorporada às regras de publicação. A estrutura curricular é independente do conteúdo disponível aos estudantes, e a publicação depende de revisões, autorizações e direitos de uso de mídia. Cada revisão fica vinculada à versão analisada; se o conteúdo muda, a aprovação anterior não deve bastar. O comportamento é fail-closed: sem evidência atual, a publicação não acontece. A Biblioteca Cultural possui critérios documentais próprios, distintos da validação especializada exigida para lições pedagógicas.",
        "Na prova de conceito em Python, usei OpenCV e MediaPipe para extrair 21 pontos de referência da mão, normalizá-los e calcular sete características geométricas. A classificação comparava essas características com exemplos conhecidos de três configurações estáticas: mão aberta, punho e pinça. Em um conjunto próprio de 100 amostras, o método leave-one-out classificou corretamente 99 delas. O resultado demonstrou viabilidade nesse cenário controlado, sem representar capacidade de reconhecimento de Libras.",
        "No PWA, o classificador da PoC não foi portado. O laboratório usa MediaPipe Tasks Vision auto-hospedado, processamento local, landmarks e orientação experimental de posição e estabilidade. Configurado para até duas mãos, ele compartilha o modelo da PoC, mas realiza prática assistida — não classificação de sinais.",
        "A identidade Constelação transformou a topologia dos 21 landmarks em linguagem visual, conectando mão tridimensional e narrativa cinematográfica. É uma metáfora da tecnologia, não um sinal de Libras nem demonstração de compreensão linguística.",
        "A experiência offline foi mantida propositalmente limitada: manifest, service worker e fallback autocontido existem, mas não há aprendizagem offline completa nem sincronização offline de progresso.",
      ],
      result:
        "A primeira versão pública do Sinaliza — release v0.1.0 — foi lançada em 30 de novembro de 2026, com landing, plataforma educacional, documentação e vídeo de apresentação. A estrutura curricular reúne 2 trilhas, 12 módulos e 58 lições planejadas, enquanto a Biblioteca Cultural disponibiliza 2 fichas documentais. A suíte unitária do PWA executou 888 testes com sucesso, resultado que evidencia a base técnica sem representar cobertura ou homologação integral.",
      currentState:
        "O Sinaliza está em estágio inicial. A estrutura curricular está implementada, mas nenhuma lição pedagógica foi oficialmente publicada na release; o conteúdo depende de validação especializada. Autenticação e persistência existem como infraestrutura, com validações integradas ainda pendentes. O laboratório permanece experimental, sem reconhecimento linguístico, e pretendo continuar evoluindo o projeto.",
      limitations: [
        "Não há validação formal por especialistas, professores, instituições ou comunidade surda; preparação e pesquisa bibliográfica não equivalem a aprovação.",
        "A experiência guiada é demonstrativa e não registra progresso pedagógico.",
        "O laboratório é experimental: o processamento foi implementado para ocorrer localmente no navegador, mas a experiência com mãos reais e diferentes condições de câmera ainda precisa de validação mais ampla.",
        "O fallback offline é limitado, e instalação ou comportamento homologado em todos os dispositivos não foi comprovado.",
      ],
      learnings: [
        "Transformar experimentação em produto exige separar viabilidade, protótipo e o que o produto realmente entrega.",
        "Classificação geométrica de mãos não é reconhecimento linguístico; nomear esse limite melhora tanto a honestidade quanto a arquitetura.",
        "Requisitos pedagógicos e culturais podem virar regras de software, como publicação fail-closed, revisões versionadas e controle de direitos.",
        "Em prazo curto, escopo bem comunicado vale mais que uma lista ampla de funcionalidades incompletas.",
      ],
      future: [
        "Validar e publicar conteúdo pedagógico preservando evidências de revisão e consentimentos de mídia.",
        "Ampliar as experiências educacionais sem transformar demonstrações em promessas de aprendizagem comprovada.",
        "Amadurecer laboratório, validações integradas de autenticação/progresso e a distinção entre experimentação e uso real.",
      ],
    },
    color: "#6957e8",
    tagline:
      "Plataforma de aprendizagem de Libras em estágio inicial, com trilhas estruturadas, prática interativa e laboratório experimental de mãos.",
    role: "Produto, engenharia e experimentação individual",
    period: "Nov/2026",
    imageUrl: "/sinaliza-cover.webp",
    gallery: [
      {
        url: "/projects/sinaliza/sinaliza-landing-hero.webp",
        alt: "Hero cinematográfico da landing do Sinaliza.",
        caption: "Abertura visual da landing cinematográfica e identidade Constelação.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Produto público; a identidade visual não representa reconhecimento de Libras validado.",
      },
      {
        url: "/projects/sinaliza/sinaliza-pwa-home.webp",
        alt: "Home do PWA educacional Sinaliza.",
        caption: "Produto real navegável com trilhas e experiência de aprendizagem.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Interface implementada do PWA; conteúdo pedagógico oficial permanece em preparação.",
      },
      {
        url: "/projects/sinaliza/sinaliza-pwa-feedback.webp",
        alt: "Feedback visual em experiência guiada do Sinaliza.",
        caption: "Interação e feedback pedagógico em experiência guiada demonstrativa.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Experiência demonstrativa; não registra progresso pedagógico nem comprova eficácia.",
      },
      {
        url: "/projects/sinaliza/sinaliza-library.webp",
        alt: "Biblioteca cultural do Sinaliza.",
        caption: "Curadoria documental e governança de conteúdo.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Biblioteca Cultural com critérios documentais próprios, distintos da validação pedagógica especializada.",
      },
      {
        url: "/projects/sinaliza/sinaliza-mobile-home.webp",
        alt: "Home do Sinaliza em viewport mobile.",
        caption: "Responsividade do PWA.",
        kind: "vertical-mobile",
        width: 390,
        height: 844,
        fit: "contain",
        evidenceNote: "Captura real da interface pública em viewport mobile.",
      },
      {
        url: "/projects/sinaliza/sinaliza-lab-camera-initialized.webp",
        alt: "Câmera inicializada no laboratório experimental do Sinaliza.",
        caption: "Quadro extraído de gravação autorizada; entrada real de câmera.",
        kind: "experimental-cv",
        width: 1600,
        height: 900,
        fit: "contain",
        group: "sinaliza-cv-lab",
        groupTitle: "Laboratório experimental de visão computacional",
        groupNote: "Os três quadros documentam estados do laboratório do PWA. Eles evidenciam rastreamento geométrico de mãos, não reconhecimento validado de Libras nem classificação de sinais.",
        layout: "grid",
        evidenceNote: "Laboratório experimental separado da jornada pedagógica oficial.",
      },
      {
        url: "/projects/sinaliza/sinaliza-lab-one-hand-tracking.webp",
        alt: "Rastreamento de uma mão no laboratório experimental do Sinaliza.",
        caption: "Quadro extraído de gravação autorizada; landmarks em uma mão.",
        kind: "experimental-cv",
        width: 1600,
        height: 900,
        fit: "contain",
        group: "sinaliza-cv-lab",
        evidenceNote: "Prática assistida experimental; o classificador da PoC não foi portado integralmente para o PWA.",
      },
      {
        url: "/projects/sinaliza/sinaliza-lab-two-hands-tracking.webp",
        alt: "Rastreamento simultâneo de duas mãos no laboratório experimental do Sinaliza.",
        caption: "Quadro extraído de gravação autorizada; duas mãos rastreadas simultaneamente.",
        kind: "experimental-cv",
        width: 1600,
        height: 900,
        fit: "contain",
        group: "sinaliza-cv-lab",
        evidenceNote: "Configuração experimental para até duas mãos; resultados controlados não são métricas de reconhecimento de Libras.",
      },
    ],
    editorialMedia: {
      url: "/projects/sinaliza/sinaliza-home-hero-crop.webp",
      alt: "Recorte visual da identidade Constelação do Sinaliza.",
      caption: "Identidade visual Constelação da apresentação do Sinaliza.",
      evidenceNote: "Identidade visual · não representa reconhecimento de Libras validado",
      width: 940,
      height: 860,
      presentation: { mode: "natural" },
    },
    description:
      "Plataforma de aprendizagem de Libras criada individualmente para o HackBrasil 2026, com PWA educacional, trilhas estruturadas e laboratório experimental de visão computacional.",
    fullDescription:
      "O Sinaliza é uma plataforma de aprendizagem de Libras em estágio inicial — não um tradutor automático, curso completo ou sistema validado de reconhecimento linguístico. Criado individualmente para o HackBrasil 2026, o projeto combina landing cinematográfica, PWA com trilhas e exercícios, governança editorial para publicação responsável, autenticação/progresso e laboratório experimental de rastreamento de mãos executado localmente no navegador. A release inicial evidencia uma base técnica e de produto em evolução, com conteúdo pedagógico oficial ainda em preparação.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "PWA",
      "MediaPipe",
      "Three.js",
      "OpenCV",
      "Python",
    ],
    primaryLink: {
      label: "Conhecer o Sinaliza",
      url: "https://sinaliza-eta.vercel.app/",
      type: "demo",
    },
    secondaryLink: {
      label: "Abrir plataforma",
      url: "https://sinaliza-pwa.vercel.app/",
      type: "demo",
    },
    evidenceLinks: [
      {
        label: "Repositório",
        url: "https://github.com/galesTV/sinaliza",
        type: "repository",
      },
      {
        label: "Release v0.1.0",
        url: "https://github.com/galesTV/sinaliza/releases/tag/v0.1.0",
        type: "release",
      },
      {
        label: "PoC de visão computacional",
        url: "https://github.com/galesTV/sinaliza-poc",
        type: "poc",
      },
      {
        label: "Vídeo oficial",
        url: "https://youtu.be/W68F_DgpadM",
        type: "video",
      },
    ],
    features: [
      "Landing cinematográfica em cinco atos, com identidade Constelação e apresentação visual do produto",
      "PWA educacional com 2 trilhas estruturadas, 12 módulos e 58 lições planejadas",
      "Motor de lições e exercícios, experiência guiada demonstrativa e Biblioteca Cultural",
      "Governança editorial fail-closed para conteúdo pedagógico e cultural",
      "Autenticação, persistência de progresso, manifest instalável e fallback offline autocontido",
      "Laboratório experimental com MediaPipe local, landmarks e orientação de posicionamento/estabilidade",
    ],
    architecture: [
      "Duas aplicações Next.js independentes no mesmo repositório: landing de apresentação e PWA educacional",
      "React, TypeScript e Tailwind CSS; Three.js na narrativa visual da landing",
      "Supabase Auth e PostgreSQL com migrations, RLS e persistência local/remota de progresso",
      "Service worker deliberadamente limitado a fallback offline autocontido, sem interceptar rotas autenticadas",
      "MediaPipe Tasks Vision 0.10.21 auto-hospedado no PWA, com processamento local no navegador e até duas mãos configuradas",
      "PoC separada em Python/OpenCV, mantida como experimento técnico inicial e não como pipeline classificador do produto web",
    ],
  },
  {
    slug: "furafila-digital",
    title: "FuraFila Digital",
    metadata: {
      description:
        "Projeto acadêmico de pedidos antecipados para cantinas, com foco em desenvolvimento backend, integração de sistemas e organização de pedidos.",
    },
    color: "#ffba80",
    contextLabel: "Projeto acadêmico · Full stack / Backend",
    contribution: "Liderança de equipe, desenvolvimento backend e integração de sistemas.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O FuraFila Digital foi desenvolvido em grupo na FATEC Itaquera, em Engenharia de Software I, durante o primeiro semestre de 2026. A proposta nasceu de um problema observado na cantina da instituição: o intervalo concentrava os alunos em filas, reduzindo o tempo disponível para comprar e consumir os alimentos.",
      problem:
        "A cantina dependia de um fluxo presencial e imediato, no qual o aluno escolhia, pagava e aguardava o pedido no mesmo momento. Para a equipe, a oportunidade era permitir pedidos antecipados e organizar melhor o atendimento, sem transformar o projeto acadêmico em uma solução comercial.",
      role:
        "Atuei como líder do projeto, responsável por todo o backend e pelo apoio à integração do frontend. Também acompanhei a divisão de tarefas com a equipe: Cauê e Isabelly no frontend, Gustavo na integração e Nicolas no banco de dados, com colaboração entre as áreas durante a entrega.",
      solution:
        "A solução combinou páginas em HTML, CSS e JavaScript com uma API em Node.js e Express. A modelagem relacional de usuários, produtos, pedidos e itens foi construída com Nicolas. No backend, implementei rotas, controllers e consultas para carrinho, checkout, histórico e painel.",
      decisions: [
        "Separar rotas e controllers para organizar os fluxos de alunos, administradores, produtos e pedidos.",
        "Utilizar uma transação MySQL no checkout para agrupar a criação do pedido e de seus itens, com commit apenas após as escritas e rollback em caso de falha.",
        "Manter a carteira digital como regra interna da aplicação, com movimentação de saldo confirmada no fluxo implementado, sem representar pagamento bancário ou integração financeira real.",
      ],
      challenges: [
        "Conciliar liderança, implementação backend e integração com um frontend desenvolvido por outras pessoas dentro do prazo acadêmico.",
        "Transformar regras simples de cantina em fluxos consistentes sem adicionar complexidade que a equipe não conseguiria entregar.",
      ],
      result:
        "O projeto foi apresentado e avaliado academicamente, com demonstração dos fluxos principais de cadastro, pedidos e acompanhamento administrativo. Ele não teve utilização externa; o deploy histórico foi pausado depois da entrega.",
      limitations: [
        "A transação protege especificamente a criação do pedido e de seus itens; ela não deve ser generalizada para todas as operações financeiras nem interpretada como garantia avançada de concorrência.",
        "Para uma eventual utilização real, eu revisaria os mecanismos de autenticação, autorização e consistência das operações de saldo.",
      ],
      currentState:
        "O projeto permanece como registro acadêmico e técnico da equipe. O deploy histórico está pausado e não é apresentado como demonstração funcional.",
      learnings: [
        "Liderar um projeto exigiu equilibrar direção técnica, acompanhamento da equipe e responsabilidade direta pela implementação.",
        "Aprendi a importância de modelar regras de negócio antes de integrar interface, API e banco de dados.",
      ],
    },
    tagline:
      "Sistema acadêmico para pedidos antecipados em cantina escolar, com carrinho, carteira digital e painel administrativo.",
    role: "Líder de projeto / Backend",
    period: "2026",
    imageUrl: "/furafila-logo.png",
    gallery: [
      {
        url: "/projects/furafila-digital/furafila-admin-queue.webp",
        alt: "Fila administrativa de pedidos do FuraFila Digital.",
        caption: "Administração de pedidos em ambiente local com dados sintéticos.",
        kind: "horizontal-web",
        width: 1200,
        height: 475,
        fit: "contain",
        evidenceNote: "Ambiente local acadêmico; dados sintéticos.",
      },
      {
        url: "/projects/furafila-digital/furafila-cardapio.webp",
        alt: "Produtos do cardápio no FuraFila Digital.",
        caption: "Interface do aluno e catálogo em ambiente local.",
        kind: "horizontal-web",
        width: 1040,
        height: 825,
        fit: "contain",
        evidenceNote: "Captura real de ambiente local com dados de teste.",
      },
      {
        url: "/projects/furafila-digital/furafila-carrinho-checkout.webp",
        alt: "Carrinho e checkout do FuraFila Digital.",
        caption: "Fluxo de compra em captura real de ambiente local.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Dados sintéticos; carteira interna não equivale a integração bancária.",
      },
      {
        url: "/projects/furafila-digital/furafila-checkout.webp",
        alt: "Checkout e pagamento fictício no FuraFila Digital.",
        caption: "Checkout acadêmico; sem integração financeira real comprovada.",
        kind: "horizontal-web",
        width: 930,
        height: 635,
        fit: "contain",
        evidenceNote: "Recorte documental do fluxo implementado em ambiente local.",
      },
    ],
    editorialMedia: {
      url: "/projects/furafila-digital/furafila-admin-queue.webp",
      alt: "Fila administrativa de pedidos do FuraFila Digital.",
      caption: "Fila administrativa de pedidos do FuraFila Digital.",
      evidenceNote: "Ambiente local acadêmico · dados sintéticos",
      width: 1200,
      height: 475,
      presentation: { mode: "natural" },
    },
    description:
      "Plataforma web acadêmica para organizar pedidos antecipados em uma cantina escolar.",
    fullDescription:
      "Desenvolvido em equipe na FATEC Itaquera, o FuraFila Digital propunha reduzir a espera no intervalo por meio de pedidos antecipados. Atuei como líder e backend, implementando API, regras de pedidos, integração com MySQL e apoio à conexão com o frontend.",
    tags: ["Node.js", "Express", "MySQL", "JavaScript", "HTML5/CSS3"],
    frontendRepo: "https://github.com/galesTV/furafila-digital",
    features: [
      "Cadastro e login de alunos e administradores com senhas protegidas por bcrypt",
      "Cardápio com produtos, categorias, preços e upload de imagens",
      "Carrinho, checkout e histórico de pedidos",
      "Painel administrativo para acompanhar e atualizar status",
      "Carteira digital interna com movimentação de saldo",
    ],
    architecture: [
      "Frontend estático em HTML, CSS e JavaScript consumindo a API",
      "API Node.js/Express organizada em rotas e controllers",
      "Persistência relacional em MySQL com pool mysql2",
      "Transação no checkout para pedido e itens, com commit/rollback",
    ],
  },
  {
    slug: "copa-do-mundo",
    title: "Copa do Mundo",
    metadata: {
      description:
        "Álbum digital acadêmico que combina conteúdo sobre futebol, desenvolvimento frontend, interatividade e lógica de simulação.",
    },
    color: "#0c38be",
    contextLabel: "Projeto acadêmico · Frontend",
    contribution: "Desenvolvimento frontend, álbum digital e lógica de simulação.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "Projeto desenvolvido em dupla na disciplina Desenvolvimento Web I da FATEC Itaquera, em maio de 2026, a partir da atividade Álbum Digital da Copa do Mundo — Tecnologia, Cultura e Experiência Interativa. O desafio propunha transformar um álbum tradicional de figurinhas em uma experiência web informativa e interativa.",
      problem:
        "A atividade propunha combinar conteúdo, navegação, elementos visuais e gamificação. Optamos por organizar os dados e as interações diretamente no frontend, mantendo a experiência compreensível em diferentes páginas.",
      role:
        "Fiquei responsável pelo álbum de figurinhas e pelas páginas de simulação. Entre as funcionalidades do projeto, o álbum, o simulador e a escalação foram as que mais gostei de explorar.",
      solution:
        "Implementamos um site multipágina com HTML, CSS e JavaScript. O álbum usa localStorage para preservar figurinhas no navegador; o simulador organiza grupos, classificação e mata-mata com lógica local; a escalação consome uma API esportiva como funcionalidade coletiva; quiz e conteúdo histórico completam a navegação.",
      result:
        "A entrega consolidou fundamentos de manipulação do DOM, estado local, organização de dados e interatividade. Não houve backend, persistência remota ou deploy público.",
      learnings: [
        "Aprendi a transformar regras aparentemente simples em estados e fluxos de interface consistentes.",
        "O projeto reforçou que interatividade depende tanto de lógica quanto de organização clara das informações.",
      ],
    },
    tagline:
      "Álbum digital interativo da Copa do Mundo com simulador, escalação, quiz e conteúdo histórico.",
    role: "Desenvolvedor Frontend",
    period: "2026",
    imageUrl: "/copa-do-mundo.png",
    gallery: [
      {
        url: "/projects/copa-do-mundo/copa-home-groups.webp",
        alt: "Tela inicial do projeto Copa do Mundo com grupos e seleções.",
        caption: "Álbum digital e grupos em interface acadêmica.",
        kind: "horizontal-web",
        width: 1200,
        height: 727,
        fit: "contain",
        evidenceNote: "Interface acadêmica real; recorte sem fotografias de jogadores.",
      },
      {
        url: "/projects/copa-do-mundo/copa-bracket.webp",
        alt: "Início do mata-mata no simulador da Copa do Mundo.",
        caption: "Simulador e chaveamento em estado inicial.",
        kind: "horizontal-web",
        width: 1160,
        height: 665,
        fit: "contain",
        evidenceNote: "Interface acadêmica elegível; simulação e persistência local, sem backend próprio.",
      },
    ],
    editorialMedia: {
      url: "/projects/copa-do-mundo/copa-home-groups.webp",
      alt: "Tela inicial do projeto Copa do Mundo com grupos e seleções.",
      caption: "Tela inicial do álbum digital da Copa do Mundo.",
      evidenceNote: "Interface acadêmica real · recorte sem fotografias de jogadores",
      width: 1200,
      height: 727,
      presentation: { mode: "natural" },
    },
    description:
      "Projeto frontend acadêmico sobre a Copa do Mundo de 2026, com álbum digital, simulador, escalação, quiz e histórico.",
    fullDescription:
      "Desenvolvido em dupla para Desenvolvimento Web I, o projeto explora fundamentos de HTML, CSS e JavaScript em uma experiência interativa sobre a Copa. Minha contribuição concentrou-se no álbum digital e na lógica de simulação.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    primaryLink: {
      label: "Código-fonte",
      url: "https://github.com/galesTV/copa-do-mundo",
      type: "repository",
    },
    features: [
      "Álbum digital com persistência local via localStorage",
      "Simulador com grupos, classificação e mata-mata",
      "Escalação com consumo de API esportiva, desenvolvida coletivamente",
      "Quiz e conteúdo histórico sobre Copas",
    ],
    architecture: [
      "Site multipágina sem framework",
      "Estado do álbum preservado no navegador com localStorage",
      "Lógica local de simulação e dados estáticos complementares",
      "Consumo pontual da API TheSportsDB na funcionalidade coletiva de escalação",
    ],
  },
  {
    slug: "lendas-nacionais",
    title: "Lendas Nacionais",
    metadata: {
      description:
        "Projeto acadêmico de biografias interativas, explorando desenvolvimento frontend, curadoria de conteúdo e cultura brasileira.",
    },
    color: "#b80000",
    contextLabel: "Projeto acadêmico · Frontend",
    contribution: "Desenvolvimento frontend e curadoria de conteúdo interativo.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "Projeto desenvolvido em dupla na disciplina Desenvolvimento Web I da FATEC Itaquera, no primeiro semestre de 2026. A atividade propunha biografias modernas e interativas de um atleta e uma artista, reunindo curiosidades, linha do tempo, modais, quiz e conteúdo multimídia.",
      problem:
        "O desafio era organizar conteúdo biográfico em uma navegação mais envolvente usando apenas fundamentos web. As personalidades escolhidas foram Roberto Rivellino e Sônia Braga; escolhi Rivellino por ser torcedor do Corinthians.",
      role:
        "Fiquei responsável pela seção dedicada a Rivellino, desde a seleção e organização do conteúdo até a implementação da interface.",
      solution:
        "Construímos um site estático em HTML, CSS e JavaScript com páginas de curiosidades, galeria, multimídia, cronologia e quiz. O JavaScript controla alternância de conteúdo, modais, perguntas e navegação entre os perfis.",
      result:
        "O projeto consolidou fundamentos de estrutura semântica, estilização, manipulação do DOM e organização editorial de conteúdo. Não há backend, API ou deploy público.",
      learnings: [
        "Aprendi que conteúdo simples também exige hierarquia, ritmo e navegação claros.",
        "A atividade fortaleceu minha base em JavaScript antes de projetos mais complexos.",
      ],
    },
    tagline:
      "Experiência web introdutória sobre Roberto Rivellino e Sônia Braga, com curiosidades, linha do tempo, multimídia e quiz.",
    role: "Desenvolvedor Frontend",
    period: "2026",
    imageUrl: "/lendas-nacionais.png",
    gallery: [
      {
        url: "/projects/lendas-nacionais/lendas-header-crop.webp",
        alt: "Cabeçalho da interface do projeto Lendas Nacionais sem fotografias de terceiros.",
        caption: "Recorte documental do cabeçalho do projeto.",
        kind: "horizontal-web",
        width: 1331,
        height: 260,
        fit: "contain",
        evidenceNote: "Composição mínima por pendência de direitos das demais capturas; não inclui fotografias de terceiros.",
      },
    ],
    editorialMedia: {
      url: "/projects/lendas-nacionais/lendas-header-crop.webp",
      alt: "Cabeçalho da interface do projeto Lendas Nacionais sem fotografias de terceiros.",
      caption: "Cabeçalho da interface do projeto Lendas Nacionais.",
      evidenceNote: "Recorte documental sem fotografias de terceiros",
      width: 1331,
      height: 260,
      presentation: { mode: "natural" },
    },
    description:
      "Projeto frontend acadêmico sobre Roberto Rivellino e Sônia Braga, com conteúdo cultural e interações em JavaScript.",
    fullDescription:
      "Desenvolvido em dupla para Desenvolvimento Web I, o Lendas Nacionais apresenta biografias interativas de Roberto Rivellino e Sônia Braga. Contribuí principalmente na parte de Rivellino, com implementação frontend e curadoria de conteúdo.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    primaryLink: {
      label: "Código-fonte",
      url: "https://github.com/galesTV/lendas-nacionais",
      type: "repository",
    },
    features: [
      "Curiosidades e conteúdo biográfico organizado por personalidade",
      "Linha do tempo com momentos marcantes",
      "Quiz interativo",
      "Modais, navegação por abas e conteúdo multimídia",
    ],
    architecture: [
      "Site multipágina sem framework",
      "HTML e CSS para estrutura e apresentação",
      "JavaScript para manipulação do DOM, quiz, modais e alternância de conteúdo",
    ],
  },
  {
    slug: "finwise",
    title: "FinWise",
    metadata: {
    description:
        "Projeto acadêmico de educação e organização financeira, com foco em liderança de equipe, desenvolvimento backend e integração mobile.",
    },
    featured: true,
    contextLabel: "TCC · Mobile / Backend",
    contribution: "Liderança de equipe, desenvolvimento backend e integração mobile.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O FinWise foi desenvolvido em 2025 como TCC do técnico em Desenvolvimento de Sistemas da ETEC de Guarulhos, com orientação do professor Jefferson Riper da Silva. A ideia nasceu de um brainstorm da equipe e virou uma solução para organizar finanças pessoais. O planejamento começou aproximadamente entre março e abril; o desenvolvimento avançou no repositório de junho a dezembro, quando o projeto foi apresentado e encerrado.",
      problem:
        "Em abril de 2025, a equipe realizou uma pesquisa exploratória online com 102 participantes, nove perguntas objetivas e maioria menor de 18 anos. Os resultados indicaram 51% de relatos de gastos impulsivos, 37,3% de dificuldade para manter rotina e 36,3% de participantes que não organizavam seu dinheiro. Esse recorte inicial — não uma amostra representativa nem prova de eficácia — orientou o foco em registro, visualização e planejamento.",
      contribution:
        "Em uma equipe de seis integrantes, atuei na liderança, no backend e na integração final entre API e aplicativo mobile. Eu dividia tarefas, acompanhava entregas e ajudava conforme a necessidade. Também implementei o cofrinho, criei cache para reduzir leituras ao Firebase na tela inicial e ajustei gráficos e outros fluxos na reta final. Breno concentrou-se no site institucional, Luiz no frontend mobile, Sofia no design/Figma, Laura em integração e documentação, e Marcela em documentação, com colaboração entre as áreas quando necessário.",
      solution:
        "A solução combinou aplicativo mobile em React Native/Expo, API REST e site institucional independente. O produto incluiu autenticação, onboarding, transações, categorias, carteira, histórico, calendário, gráficos, metas, cofrinho, lembretes e tema claro/escuro. Os recursos não tinham a mesma maturidade: o cofrinho era local, as notificações predominantemente locais e reativas, e o site não era uma versão web funcional do aplicativo.",
      decisions: [
        "Escolhi Node.js, Express e TypeScript porque eram tecnologias familiares. Aprendi Firebase durante o projeto; a API ficou em camadas leves de rotas, controllers, middlewares e serviços — uma estrutura simples para o momento, que eu organizaria de outra forma hoje.",
        "A autenticação usava Firebase Auth. Nas rotas protegidas, o backend verificava o ID token e algumas operações checavam propriedade do recurso, sem que todos os fluxos estivessem integrados ou a segurança fosse formalmente comprovada.",
        "Implementei um fluxo de depósito em metas que reúne a atualização do saldo, o progresso do objetivo e o registro no extrato em um batch atômico do Firestore. Antes da escrita, a API verificava existência, propriedade, saldo e limite da meta. O batch agrupa as escritas, mas não protege as leituras anteriores com isolamento validado.",
        "A integração mobile conectou telas à API, mas o acesso ficou híbrido: backend, SDK Firebase direto e armazenamento local. Implementei cache no cliente para evitar leituras repetidas ao Firebase na tela inicial; também havia retry em algumas chamadas, sem medição de impacto na época.",
        "A modelagem reuniu usuários, transações, categorias, objetivos e lembretes no Firestore; os diagramas acadêmicos nem sempre representam o modelo final persistido.",
      ],
      result:
        "O FinWise foi apresentado como TCC em 5 de dezembro de 2025, demonstrado na feira em 12 de dezembro e apresentado na FECEG em 2025 representando a ETEC. A equipe fez testes manuais e distribuiu o APK por QR code. A documentação acadêmica reuniu pesquisa, requisitos, diagramas e interfaces em 150 páginas.",
      currentState:
        "O projeto foi concluído como TCC e não possui manutenção ativa nem retomada definida.",
      limitations: [
        "Operações financeiras comuns atualizavam o saldo em operações sequenciais no cliente, sem fronteira transacional completa.",
        "O depósito em metas usa batch atômico nas escritas, mas não protege igualmente as validações anteriores contra concorrência.",
        "O acesso ficou dividido entre API, SDK Firebase e armazenamento local, sem separação consistente.",
        "O cofrinho usava AsyncStorage e não tinha sincronização remota verificada.",
        "O projeto não tinha suíte automatizada ou CI; modelagem e consistência financeiras seriam reavaliadas.",
      ],
      learnings: [
        "Liderar exigiu dividir trabalho, acompanhar entregas e transformar partes separadas em um produto apresentável.",
        "O projeto mostrou que regras financeiras precisam de fronteiras claras de consistência; funcionar em demonstração não elimina fragilidades de concorrência e modelagem.",
        "Se começasse o FinWise novamente, escolheria outra stack e desenvolveria com mais cuidado. Hoje reconheço decisões e erros que passaram despercebidos por falta de experiência — e isso também faz parte da evolução técnica que o projeto representa.",
      ],
      future: [
        "Reavaliar stack, modelagem e fronteiras transacionais antes de qualquer retomada.",
        "Separar com clareza as responsabilidades entre API, acesso direto ao Firebase e armazenamento local.",
        "Criar testes automatizados e uma estratégia de distribuição mais adequada caso o produto volte a evoluir.",
      ],
    },
    color: "#eab308",
    tagline:
      "Aplicativo mobile de organização financeira desenvolvido em equipe como TCC da ETEC de Guarulhos, com API REST, Firebase e integração mobile.",
    role: "Liderança, backend e integração mobile",
    period: "2025",
    imageUrl: "/finwise-logo.png",
    gallery: [
      {
        url: "/projects/finwise/finwise-implemented-hero.webp",
        alt: "Dashboard implementado do FinWise em composição horizontal.",
        caption: "Captura histórica implementada com dados fictícios confirmados.",
        kind: "horizontal-web",
        width: 1600,
        height: 900,
        fit: "contain",
        evidenceNote: "Interface implementada do produto acadêmico; dados demonstrativos.",
      },
      {
        url: "/projects/finwise/finwise-implemented-row.webp",
        alt: "Linha de interfaces implementadas do FinWise.",
        caption: "Amplitude funcional em interfaces históricas implementadas.",
        kind: "multi-screen",
        width: 1600,
        height: 692,
        fit: "contain",
        evidenceNote: "Composição documental de telas implementadas; não representa uma única tela do aplicativo.",
      },
      {
        url: "/projects/finwise/finwise-implemented-trio.webp",
        alt: "Composição de três interfaces implementadas do FinWise.",
        caption: "Fluxos mobile implementados em composição de três telas.",
        kind: "multi-screen",
        width: 1600,
        height: 900,
        fit: "contain",
        evidenceNote: "Composição documental de interfaces implementadas com dados fictícios.",
      },
      {
        url: "/projects/finwise/finwise-figma-core.webp",
        alt: "Telas centrais do FinWise em protótipo de Figma.",
        caption: "Referência de design histórico do produto acadêmico.",
        kind: "design-prototype",
        width: 1600,
        height: 900,
        fit: "contain",
        group: "finwise-design-history",
        groupTitle: "Referências históricas de design",
        groupNote: "As composições de Figma documentam exploração e direção visual do TCC. Elas são identificadas separadamente das interfaces implementadas.",
        layout: "grid",
        evidenceNote: "Protótipo Figma identificado como design histórico; não é interface executada.",
      },
      {
        url: "/projects/finwise/finwise-figma-money.webp",
        alt: "Agrupamento de telas de gestão financeira do FinWise em Figma.",
        caption: "Protótipo Figma identificado; não é interface executada.",
        kind: "design-prototype",
        width: 1370,
        height: 816,
        fit: "contain",
        group: "finwise-design-history",
        evidenceNote: "Design histórico elegível; não comprova implementação nem uso por usuários.",
      },
    ],
    editorialMedia: {
      url: "/projects/finwise/finwise-implemented-hero.webp",
      alt: "Dashboard implementado do FinWise em composição horizontal.",
      caption: "Interface implementada do FinWise com dados fictícios.",
      evidenceNote: "Interface implementada · dados fictícios · projeto acadêmico concluído",
      width: 1600,
      height: 900,
      presentation: { mode: "natural" },
    },
    description:
      "Aplicativo mobile de organização financeira pessoal desenvolvido em equipe como TCC, com transações, categorias, metas e planejamento.",
    fullDescription:
      "O FinWise é um aplicativo mobile de organização financeira desenvolvido em 2025 como TCC do curso técnico em Desenvolvimento de Sistemas da ETEC de Guarulhos. Em uma equipe de seis integrantes, atuei na liderança, no backend em Node.js/Express/TypeScript e na integração final entre API e aplicativo React Native/Expo. O produto combinou autenticação, transações, categorias, carteira, histórico, gráficos, metas, cofrinho e lembretes, com Firebase Auth e Firestore. Hoje o projeto é apresentado como uma etapa anterior da minha formação: uma entrega colaborativa relevante, com limitações técnicas reconhecidas e aprendizados que influenciaram projetos posteriores.",
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "React Native",
      "Expo",
      "Firebase Auth",
      "Cloud Firestore",
      "REST API",
      "AsyncStorage",
    ],
    features: [
      "Cadastro, autenticação e onboarding com perfil e modelos de planejamento",
      "Registro de receitas e despesas com categorias e subcategorias personalizadas",
      "Carteira, saldo, histórico com busca e filtros, calendário e gráficos",
      "Objetivos financeiros com depósito em metas e registro no extrato",
      "Cofrinho/reserva com dados locais e acompanhamento de progresso",
      "Lembretes e notificações predominantemente locais e reativas",
      "Tema claro e escuro",
    ],
    architecture: [
      "Aplicativo mobile cross-platform em React Native e Expo",
      "API REST em Node.js, Express e TypeScript organizada em rotas, controllers, middlewares e serviços",
      "Firebase Auth no cliente e verificação de ID token nas rotas protegidas do backend",
      "Cloud Firestore para usuários, transações, categorias, objetivos e lembretes",
      "Arquitetura híbrida de acesso a dados: API, SDK Firebase direto e armazenamento local",
      "AsyncStorage para preferências e dados locais, incluindo a meta do cofrinho/reserva",
      "Site institucional independente, sem equivalência funcional ao aplicativo",
    ],
  },
  {
    slug: "sentinela-alimentos",
    title: "Sentinela Alimentos",
    metadata: {
      description:
        "MVP de hackathon para organizar dados públicos de compras de alimentos em uma fila de revisão humana, com sinais explicáveis e integração inicial de fontes oficiais.",
    },
    contextLabel: "OpenAI DevDay Hackathon · Dados / Backend",
    contribution: "Integração de APIs, normalização de dados e engenharia backend.",
    galleryPlacement: "afterSolution",
    technicalFigure: "sentinela-review-flow",
    caseStudy: {
      summary:
        "O Sentinela Alimentos explora como dados heterogêneos de compras públicas podem ser lidos em um modelo comum para apoiar conferência humana. A solução integra consultas limitadas ao PNCP, ao Compras.gov.br e ao Portal da Transparência, normaliza campos essenciais em FoodMovement, executa regras determinísticas e apresenta explicações, limitações e status manual de revisão.",
      context:
        "Projeto desenvolvido em equipe durante o OpenAI DevDay Community Hackathon São Paulo em 23 de outubro de 2026. O desafio exigia uma solução rápida, demonstrável e responsável para triagem de movimentações de compras públicas de alimentos. O resultado é um MVP de hackathon, não um produto consolidado. Na divisão predominante auditada, Lucas Araujo de Souza concentrou interface, relatórios e funcionalidades de IA; Emily Sophia concentrou regras, evidências, qualidade e testes; minha contribuição ficou em integração de fontes, coleta, normalização, deduplicação, filtros, consolidação e preparação de deploy. Essas atribuições representam contribuições predominantes, não exclusividade absoluta.",
      problem:
        "PNCP, Compras.gov.br e Portal da Transparência expõem dados com finalidades, formatos e granularidades diferentes. Comparar preços e identificar sinais de atenção exige primeiro responder perguntas básicas: qual é a origem do registro, qual produto está sendo descrito, em que unidade, local e período, e quais campos estão ausentes. Ao mesmo tempo, uma sinalização estatística pode ter explicações legítimas e não deve ser tratada como acusação automática.",
      contribution:
        "Minha principal contribuição foi a integração e normalização inicial de dados provenientes do PNCP, Compras.gov.br e Portal da Transparência. Trabalhei na construção de um modelo comum de leitura, na deduplicação de registros por proveniência, na coleta filtrada por unidade federativa e na integração de referências regionais de preços. Também contribuí para a resiliência das consultas, os testes e a consolidação das funcionalidades desenvolvidas pela equipe.",
      solution:
        "A solução usa Streamlit para apresentar compras, ocorrências, relatórios e fontes. Um modo demonstrativo com registros fictícios permite explicar a dinâmica sem depender de credenciais. No modo de fonte oficial, a coleta é limitada e tolerante a falhas: se uma fonte falha, as demais ainda podem ser revisadas. Regras determinísticas sinalizam possível duplicidade, preço atípico e informação obrigatória ausente, sempre como insumo para conferência humana.",
      decisions: [
        "Manter regras determinísticas e auditáveis em vez de delegar detecção à IA.",
        "Tratar todo alerta como sinal para conferência humana, nunca como conclusão automática de irregularidade.",
        "Preservar registros brutos em raw para rastreabilidade e distinguir alert de insufficient_evidence quando não há amostra suficiente.",
        "Usar mediana Decimal e pelo menos três referências comparáveis para sinais de preço, sem comparar valores isolados como duplicidade.",
        "Limitar o volume de consultas e usar fixture rotulado para uma demonstração reproduzível durante o hackathon.",
      ],
      challenges: [
        "As fontes representam coisas diferentes: contratações, catálogo, preços e transferências.",
        "Formatos de campos variam, nem sempre correspondem aos nomes esperados e a comparabilidade depende de unidade, especificação, local e período.",
        "O Portal da Transparência exige credencial, e integrar contribuições paralelas de interface, regras e coleta em poucas horas gerou conflitos de merge.",
      ],
      result:
        "O snapshot auditado executou localmente em Python 3.12.16, com 67 testes passando, Ruff e compilação Python aprovados. Sondas públicas pontuais retornaram dados do PNCP e do Compras.gov.br, e o modo demonstrativo produziu quatro sinais explicáveis em seis registros fictícios. Esses resultados pertencem ao snapshot auditado e não foram reexecutados como validação nova nesta etapa.",
      evidence: [
        "Capturas da fila de revisão, detalhamento de movimentação, fontes e comportamento mobile com registros fictícios identificados.",
        "Repositório auditado no snapshot 529a71f1d9ab0036ed2162beaf3119a4cfa125f9.",
        "Sondas sanitizadas e logs históricos de testes registrados no pacote M6B.",
      ],
      currentState:
        "MVP de hackathon preservado no GitHub. Há preparação para Streamlit Community Cloud, mas a disponibilidade pública e a associação entre deploy e SHA auditado não foram suficientemente verificadas; por isso o case omite CTA de demonstração pública.",
      limitations: [
        "Integração e normalização são iniciais, com mapeamento parcial de campos e sem cobertura integral das fontes e operações.",
        "PNCP e Compras.gov.br foram verificados apenas por sondas públicas pontuais; o Portal da Transparência não foi executado no ambiente auditado por depender de credencial.",
        "Compras, catálogo e referências de preços compartilham um modelo comum sem equivalência semântica completa nem distinção plenamente explícita de papel.",
        "A funcionalidade de IA é opcional e explicativa, não foi validada end-to-end e não participa do cálculo de evidências.",
        "Não há banco de dados persistente, cache durável ou trilha operacional de revisão demonstrados no snapshot.",
        "Sinalização não comprova fraude; ausência de sinalização não comprova regularidade.",
      ],
      learnings: [
        "Em dados públicos, proveniência e limitação valem tanto quanto o alerta.",
        "Um modelo comum ajuda a comparar fontes, mas precisa distinguir compra, catálogo e referência.",
        "Regras simples e explicáveis podem ser mais confiáveis editorialmente do que uma promessa ampla de IA.",
        "Demonstrações com fixture rotulado são mais honestas e reproduzíveis do que depender de rede e credenciais durante um pitch.",
      ],
      future: [
        "Distinguir com mais rigor compras, catálogo e referências de preço antes de ampliar comparações.",
        "Validar integrações, credenciais e persistência em ambiente controlado antes de qualquer uso operacional.",
      ],
    },
    color: "#65a30d",
    tagline:
      "MVP de hackathon para organizar dados públicos de compras de alimentos em uma fila de revisão humana, com sinais explicáveis e sem conclusão automática de fraude.",
    role: "Integração de dados / Backend em equipe",
    period: "Out/2026",
    gallery: [
      {
        url: "/projects/sentinela-alimentos/sentinela-fluxo-revisao.webp",
        alt: "Fluxo de revisão humana do Sentinela Alimentos com dados simulados identificados.",
        caption: "Composição documental de capturas reais do fluxo de revisão do MVP.",
        kind: "multi-screen",
        width: 1550,
        height: 584,
        fit: "contain",
        evidenceNote: "Composição documental de capturas reais do MVP; registros fictícios em modo demonstração.",
      },
      {
        url: "/projects/sentinela-alimentos/sentinela-compra-detalhada.webp",
        alt: "Registro fictício de compra detalhado no Sentinela Alimentos.",
        caption: "Detalhamento de movimentação e sinal associado em modo demonstração.",
        kind: "horizontal-web",
        width: 1440,
        height: 1000,
        fit: "contain",
        evidenceNote: "Registro fictício rotulado; não representa uma compra pública real nem irregularidade confirmada.",
      },
      {
        url: "/projects/sentinela-alimentos/sentinela-ocorrencias.webp",
        alt: "Fila de ocorrências para revisão humana no Sentinela Alimentos.",
        caption: "Sinais explicáveis, evidências e status manual de revisão.",
        kind: "horizontal-web",
        width: 1440,
        height: 1000,
        fit: "contain",
        evidenceNote: "Findings são sinais para conferência humana, não decisões automatizadas de irregularidade.",
      },
      {
        url: "/projects/sentinela-alimentos/sentinela-fontes.webp",
        alt: "Fontes oficiais e interpretação dos alertas no Sentinela Alimentos.",
        caption: "Fontes e limites da interpretação documentados na interface.",
        kind: "horizontal-web",
        width: 1440,
        height: 1000,
        fit: "contain",
        evidenceNote: "Documentação de proveniência e limitações; fontes não possuem cobertura integral demonstrada.",
      },
      {
        url: "/projects/sentinela-alimentos/sentinela-mobile-ocorrencias.webp",
        alt: "Ocorrências do Sentinela Alimentos em viewport mobile.",
        caption: "Responsividade da fila de revisão.",
        kind: "vertical-mobile",
        width: 390,
        height: 844,
        fit: "contain",
        evidenceNote: "Captura mobile do modo demonstrativo com dados simulados.",
      },
    ],
    editorialMedia: {
      url: "/projects/sentinela-alimentos/sentinela-fluxo-revisao.webp",
      alt: "Fluxo de revisão humana do Sentinela Alimentos com dados simulados identificados.",
      caption: "Fluxo de revisão humana do Sentinela Alimentos.",
      evidenceNote: "MVP de hackathon · dados fictícios em modo demonstração",
      width: 1550,
      height: 584,
      presentation: { mode: "natural" },
    },
    description:
      "MVP desenvolvido em equipe para organizar dados públicos de compras de alimentos em uma fila de revisão humana, utilizando integração de fontes oficiais e sinais explicáveis.",
    fullDescription:
      "Desenvolvido em equipe no OpenAI DevDay Community Hackathon São Paulo, o Sentinela Alimentos organiza consultas limitadas a fontes públicas em um modelo comum, executa regras determinísticas explicáveis e apresenta uma fila de revisão humana. O MVP diferencia sinais, evidência insuficiente e conferência manual, sem declarar detecção comprovada de fraude nem validação institucional.",
    tags: ["Python", "Streamlit", "HTTPX", "Pytest", "Integração com APIs públicas"],
    primaryLink: {
      label: "Repositório auditado",
      url: "https://github.com/galesTV/devday-hackaton-2026",
      type: "repository",
    },
    evidenceLinks: [
      {
        label: "README no snapshot auditado",
        url: "https://github.com/galesTV/devday-hackaton-2026/blob/529a71f1d9ab0036ed2162beaf3119a4cfa125f9/README.md",
        type: "documentation",
      },
      {
        label: "Integração de fontes públicas",
        url: "https://github.com/galesTV/devday-hackaton-2026/blob/529a71f1d9ab0036ed2162beaf3119a4cfa125f9/src/sentinela_alimentos/live_data.py",
        type: "documentation",
      },
      {
        label: "Regras determinísticas",
        url: "https://github.com/galesTV/devday-hackaton-2026/blob/529a71f1d9ab0036ed2162beaf3119a4cfa125f9/src/sentinela_alimentos/rules.py",
        type: "documentation",
      },
    ],
    features: [
      "Coleta limitada e tolerante a falhas de fontes públicas",
      "Modelo comum FoodMovement com preservação de registros brutos",
      "Deduplicação por proveniência e filtro por unidade federativa",
      "Regras determinísticas para duplicidade, preço atípico e informação ausente",
      "Fila de revisão humana com status manual e explicação de evidências",
      "Modo demonstrativo com registros fictícios rotulados",
    ],
    architecture: [
      "Aplicação monolítica em Python e Streamlit",
      "Clientes HTTPX com timeout e retry para consultas públicas",
      "Integração limitada com PNCP, Compras.gov.br/CATMAT e estrutura de consulta ao Portal da Transparência",
      "Normalização em FoodMovement e deduplicação por proveniência",
      "Regras determinísticas produzem Findings com critérios, evidências e limitações",
      "IA opcional e explicativa como ramo auxiliar, fora do cálculo de evidências",
    ],
  },
  {
    slug: "fala-fatec",
    title: "FalaFatec",
    metadata: {
      description:
        "Projeto desenvolvido no hackathon da FATEC Itaquera, explorando comunicação acadêmica, desenvolvimento de APIs e integração web.",
    },
    contextLabel: "Hackathon · Backend / API Core",
    contribution: "Desenvolvimento da API Core, integração web e apresentação do produto.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O FalaFatec foi criado no primeiro Hackathon de Programação da FATEC Itaquera, realizado em 26 de setembro de 2026. Foi meu primeiro hackathon: o evento reuniu oito horas de atividades, enquanto o MVP foi desenvolvido em um ciclo intensivo de quatro horas por uma equipe de quatro integrantes.",
      problem:
        "A equipe partiu da fragmentação das informações acadêmicas entre professores, estudantes, representantes e coordenação. A proposta era centralizar comunicados, aulas, provas, eventos e dúvidas em uma experiência multicanal, sem apresentar o MVP como solução institucional já implantada.",
      role:
        "Minha responsabilidade principal foi o backend e a API Core com Python e FastAPI. Também ajudei no frontend na reta final e participei do pitch. Thiago concentrou-se em WhatsApp, automação e contribuição backend; Cauê no frontend e UI; Lucas na liderança técnica, arquitetura, IA e pitch.",
      solution:
        "Implementei a base da API Core com FastAPI, SQLAlchemy e SQLite, incluindo schemas, endpoints REST, operações CRUD, consultas acadêmicas, autenticação de professores com JWT e documentação OpenAPI/Swagger. O portal web demonstrou o uso da API; WhatsApp e recursos de IA permaneceram parciais ou propostos dentro da visão multicanal.",
      decisions: [
        "Priorizar contratos HTTP simples e documentados para permitir desenvolvimento paralelo em poucas horas.",
        "Separar informações acadêmicas oficiais, consultadas na API, das respostas generativas de IA.",
        "Tratar o frontend integrado e apresentado como demonstração do MVP, não como prova de operação institucional completa.",
      ],
      challenges: [
        "Construir e integrar partes diferentes em quatro horas, sem perder a clareza das responsabilidades da equipe.",
        "Aprender FastAPI durante o próprio hackathon enquanto implementava CRUD, schemas e conexão com banco de dados.",
      ],
      result:
        "A equipe conquistou o terceiro lugar entre sete equipes. A distinção entre as oito horas do evento e as quatro horas dedicadas ao desenvolvimento ajuda a dimensionar o que foi possível construir. Para mim, foi uma experiência intensa, cansativa, divertida e marcante.",
      limitations: [
        "A integração multicanal permaneceu uma proposta implementada parcialmente no MVP, sem funcionamento integrado completo comprovado.",
      ],
      currentState:
        "O projeto permanece como MVP de hackathon e registro de aprendizado, sem manutenção ativa conhecida.",
      learnings: [
        "Organizar schemas, contratos e consultas em uma API nova para mim mostrou como clareza técnica reduz atrito em equipe.",
        "Em um hackathon, contratos claros e integração contínua importam tanto quanto a quantidade de código produzida.",
      ],
    },
    tagline:
      "MVP multicanal criado em hackathon para centralizar comunicação acadêmica da FATEC Itaquera.",
    role: "Backend Web / API Core",
    period: "2026",
    gallery: [
      {
        url: "/projects/fala-fatec/falafatec-comunicados.webp",
        alt: "Interface histórica de comunicados do FalaFatec.",
        caption: "Interface acadêmica recuperada; integração WhatsApp/Gemini não verificada.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Interface acadêmica implementada no hackathon; não prova operação institucional completa.",
      },
      {
        url: "/projects/fala-fatec/falafatec-login-crop.webp",
        alt: "Login central do FalaFatec.",
        caption: "Recorte documental da interface histórica de autenticação.",
        kind: "horizontal-web",
        width: 740,
        height: 770,
        fit: "contain",
        evidenceNote: "Interface acadêmica recuperada; escopo de autenticação limitado ao MVP.",
      },
      {
        url: "/projects/fala-fatec/falafatec-openapi-crop.webp",
        alt: "Documentação Swagger da API Core do FalaFatec, com rotas visíveis de professores, login, comunicados e alunos.",
        caption: "Evidência técnica da API Core; não prova integração completa com IA.",
        kind: "terminal-evidence",
        width: 1200,
        height: 769,
        fit: "contain",
        eyebrow: "OpenAPI/Swagger",
        evidenceNote: "Documentação OpenAPI/Swagger da API implementada no hackathon.",
        textAlternative: falaFatecOpenApiTextAlternative,
      },
    ],
    editorialMedia: {
      url: "/projects/fala-fatec/falafatec-comunicados.webp",
      alt: "Interface histórica de comunicados do FalaFatec.",
      caption: "Interface histórica de comunicados do FalaFatec.",
      evidenceNote: "Interface acadêmica recuperada · integração de IA não verificada",
      width: 1440,
      height: 900,
      presentation: { mode: "cover", aspectRatio: [16, 10] },
    },
    description:
      "MVP criado no primeiro Hackathon de Programação da FATEC Itaquera para centralizar informações acadêmicas em uma experiência multicanal.",
    fullDescription:
      "Desenvolvido em quatro horas por uma equipe de quatro integrantes, o FalaFatec propunha aproximar alunos de comunicados, aulas, provas, eventos e dúvidas. Atuei principalmente na API Core com FastAPI, apoiei a integração web e participei do pitch que rendeu o terceiro lugar entre sete equipes.",
    tags: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "OpenAPI", "JWT"],
    evidenceLinks: [
      {
        label: "Publicação do evento",
        url: "https://lnkd.in/p/ddW5j2wh",
        type: "article",
      },
    ],
    features: [
      "API para comunicados, alunos, aulas, provas, eventos e sugestões",
      "Autenticação de professores com JWT",
      "Documentação OpenAPI/Swagger",
      "Portal web integrado e apresentado como demonstração",
      "Arquitetura da equipe com bridge WhatsApp e integração Gemini",
    ],
    architecture: [
      "API Core em Python/FastAPI com SQLAlchemy e SQLite",
      "Schemas e endpoints REST para dados acadêmicos",
      "Contrato documentado por OpenAPI/Swagger",
      "Componentes separados da equipe para portal web, bridge WhatsApp e IA",
    ],
  },
  {
    slug: "naymi-blog",
    title: "Blog da Naymi",
    metadata: {
      description:
        "Blog desenvolvido com Next.js e Sanity, combinando identidade visual retrô, desenvolvimento web e gerenciamento editorial de conteúdo.",
    },
    contextLabel: "Projeto autoral · Web / CMS",
    contribution: "Desenvolvimento web, identidade visual e integração de CMS.",
    galleryPlacement: "afterSolution",
    caseStudy: {
      context:
        "O Blog da Naymi é um projeto autoral e individual criado para uma amiga que mantinha um blog no Instagram. A proposta era oferecer um espaço editorial próprio, complementar ao Instagram e alinhado à personalidade dela, sem depender apenas do formato e das regras da rede social.",
      problem:
        "O conteúdo precisava de uma casa digital com identidade própria e de um fluxo de publicação que não exigisse editar código a cada post. Ao mesmo tempo, a interface não poderia ser genérica: ela deveria traduzir referências visuais e editoriais muito específicas da Naymi.",
      role:
        "Desenvolvi a experiência frontend, a direção visual e a integração com um CMS headless. Também implementei a arquitetura de consulta e renderização de conteúdo, sem desenvolver um CMS ou backend editorial próprio.",
      solution:
        "A aplicação usa Next.js App Router, React, TypeScript e Tailwind CSS. Escolhi o Sanity porque permitiria à Naymi gerenciar conteúdo sem conhecimentos técnicos avançados e evitou construir um backend editorial específico. Posts e reels são modelados em schemas, consultados com GROQ, renderizados com componentes React e Portable Text, e atualizados por revalidação configurada nas páginas. Conteúdo e apresentação ficam separados, com metadados dinâmicos e renderização estruturada.",
      decisions: [
        "Transformar janelas de sistemas antigos, polaroides, arquivo cronológico e referências dos anos 1990/2000 em componentes reutilizáveis.",
      ],
      challenges: [
        "A maior dificuldade foi a responsividade: preservar a estética retrô e a densidade visual sem comprometer navegação em telas menores.",
        "Equilibrar uma interface bastante personalizada com um fluxo de publicação simples para outra pessoa.",
      ],
      result:
        "O site permanece ativo e é utilizado pela Naymi, que publica conteúdo ocasionalmente. O resultado editorial relevante é a existência de um espaço próprio, personalizado e gerenciável.",
      limitations: [
        "A interface depende de conteúdo externo gerenciado no CMS, então a experiência pública acompanha a disponibilidade desse serviço.",
      ],
      currentState:
        "Projeto publicado e usado ocasionalmente, com autonomia editorial apoiada pelo CMS.",
      learnings: [
        "A parte que mais gostei de desenvolver foi o frontend, porque exigiu transformar personalidade e referências em uma interface utilizável.",
        "Aprendi que escolher um CMS também é uma decisão de produto: a ferramenta precisa servir quem publica, não apenas quem desenvolve.",
      ],
    },
    tagline:
      "Blog autoral com estética Y2K, janelas retrô, polaroides e conteúdo editorial gerenciado por CMS.",
    role: "Desenvolvedor Web",
    period: "2026",
    gallery: [
      {
        url: "/projects/naymi-blog/naymi-home-hero.webp",
        alt: "Home do Naymi Blog com estética Y2K.",
        caption: "Identidade visual e experiência pública do projeto.",
        kind: "horizontal-web",
        width: 1440,
        height: 900,
        fit: "contain",
        evidenceNote: "Interface pública dentro do escopo autorizado pela responsável pelo blog.",
      },
      {
        url: "/projects/naymi-blog/naymi-posts-polaroids.webp",
        alt: "Publicações apresentadas como polaroids no Naymi Blog.",
        caption: "Apresentação editorial de publicações.",
        kind: "multi-screen",
        width: 870,
        height: 785,
        fit: "contain",
        evidenceNote: "Interface pública; exposição limitada ao escopo autorizado.",
      },
      {
        url: "/projects/naymi-blog/naymi-post-reading.webp",
        alt: "Experiência de leitura de post no Naymi Blog.",
        caption: "Leitura pública e ritmo editorial.",
        kind: "horizontal-web",
        width: 605,
        height: 1100,
        fit: "contain",
        evidenceNote: "Captura de experiência pública de leitura, sem interfaces autenticadas.",
      },
      {
        url: "/projects/naymi-blog/naymi-archive-window.webp",
        alt: "Arquivo cronológico do Naymi Blog em janela retrô.",
        caption: "Organização cronológica em metáfora de explorador de arquivos.",
        kind: "horizontal-web",
        width: 605,
        height: 655,
        fit: "contain",
        evidenceNote: "Interface pública reutilizada do escopo editorial já aprovado.",
      },
      {
        url: "/projects/naymi-blog/naymi-responsive.webp",
        alt: "Comparação desktop e mobile da Home do Naymi Blog.",
        caption: "Responsividade em composição documental.",
        kind: "multi-screen",
        width: 1386,
        height: 776,
        fit: "contain",
        evidenceNote: "Composição documental de viewports; não representa uma única tela.",
      },
    ],
    editorialMedia: {
      url: "/projects/naymi-blog/naymi-archive-window.webp",
      alt: "Arquivo cronológico do Naymi Blog em janela retrô.",
      caption: "Arquivo cronológico do Naymi Blog em janela retrô.",
      evidenceNote: "Interface pública · escopo de autorização documentado",
      width: 605,
      height: 655,
      presentation: { mode: "cover", aspectRatio: [6, 5], position: "top" },
    },
    description:
      "Blog pessoal com identidade Y2K, experiência editorial própria e conteúdo gerenciado por CMS headless.",
    fullDescription:
      "Projeto autoral desenvolvido para uma amiga que mantinha um blog no Instagram. A experiência combina estética retrô, componentes personalizados e integração com Sanity CMS para permitir publicação editorial sem editar código.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sanity CMS",
      "GROQ",
    ],
    primaryLink: {
      label: "Visitar blog",
      url: "https://naymi-blog.vercel.app/",
      type: "demo",
    },
    secondaryLink: {
      label: "Código-fonte",
      url: "https://github.com/galesTV/naymi-blog",
      type: "repository",
    },
    features: [
      "Interface inspirada em sistemas antigos e na internet dos anos 1990/2000",
      "Posts e reels modelados em schemas de conteúdo",
      "Consultas GROQ e renderização com Portable Text",
      "Arquivo cronológico de publicações e vídeos",
      "Metadados dinâmicos e revalidação configurada nas páginas",
    ],
    architecture: [
      "Next.js App Router com React e TypeScript",
      "Sanity CMS/Sanity Studio como camada editorial externa",
      "Consultas GROQ separam conteúdo da apresentação",
      "Portable Text renderiza conteúdo estruturado em componentes React",
    ],
  },
];

const featuredProjectSlugs = [
  "orquestra-queue-system",
  "sinaliza",
  "finwise",
] as const;

export const featuredProjects = featuredProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);
