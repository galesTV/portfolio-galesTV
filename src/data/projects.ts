export interface ProjectGalleryItem {
  url: string;
  caption?: string;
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
  galleryPlacement?: "beforeContent" | "afterSolution";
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

export const projects: Project[] = [
  {
    slug: "orquestra-queue-system",
    title: "Orquestra Queue System",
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
        "Advisory transaction locks foram explorados para serializar operações por horário. O mecanismo existe no código, mas sua regressão runtime impede afirmar eficácia operacional neste momento.",
        "Redis e BullMQ sustentam o processamento assíncrono de promoção, expiração e notificações, separando a fila de espera do domínio da fila técnica de jobs.",
        "Os jobs de expiração carregam a identidade do agendamento e do horário. Antes de cancelar uma reserva, o worker revalida essas informações e verifica seu estado atual, reduzindo o risco de interferência de jobs obsoletos.",
        "A renumeração da fila usa um offset temporário durante a transação para evitar colisões com a restrição de unicidade das posições.",
      ],
      solution:
        "A solução combina API REST em NestJS, PostgreSQL como fonte de verdade, Prisma, Redis/BullMQ e workers de agendamento e notificação no mesmo processo. A release inicial exercitou localmente a promoção assíncrona após cancelamento. A linha de desenvolvimento evoluiu essa base com catálogo de horários, filas por estabelecimento e horário, transações interativas, constraints, revalidação de estado, proteção contra jobs obsoletos e atualização experimental via WebSocket.",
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
        url: "/orquestra-front.png",
        caption:
          "Protótipo experimental da interface de acompanhamento do Orquestra Queue System.",
      },
      {
        url: "/orquestra-back.jpg",
        caption: "Estrutura da API e logs de execução do serviço backend.",
      },
    ],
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
        "A solução combina uma landing cinematográfica em cinco atos e um PWA educacional com trilhas, módulos, motor de lições, experiência guiada demonstrativa, Biblioteca Cultural, autenticação, progresso e fallback offline. A landing usa Three.js e a identidade Constelação; o PWA inclui um laboratório experimental com MediaPipe no navegador para rastrear mãos e orientar posicionamento e estabilidade, separado da jornada pedagógica oficial.",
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
        url: "/sinaliza-cover.webp",
        caption:
          "Capa oficial do Sinaliza com a identidade Constelação e a proposta Aprender Libras. Praticar. Evoluir.",
      },
      {
        url: "/sinaliza-pwa.webp",
        caption:
          "PWA do Sinaliza com navegação por trilhas, exploração e laboratório experimental.",
      },
      {
        url: "/sinaliza-laboratorio.webp",
        caption:
          "Laboratório experimental do Sinaliza, com avisos explícitos sobre limitações pedagógicas e de visão computacional.",
      },
      {
        url: "/sinaliza-landing.webp",
        caption:
          "Landing cinematográfica do Sinaliza, organizada como narrativa de apresentação do produto.",
      },
    ],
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
    color: "#ffba80",
    tagline:
      "Sistema desenvolvido para otimizar o tempo de espera em filas de cantina, integrando painel administrativo, rotas de pedidos e banco de dados relacional.",
    role: "Desenvolvedor Full-Stack",
    period: "2026",
    imageUrl: "/furafila-logo.png",
    gallery: [
      {
        url: "/furafila-aluno.png",
        caption:
          "Print com demonstração da interface do aluno no sistema FuraFila Digital.",
      },
      {
        url: "/furafila-aluno-carrinho.png",
        caption:
          "Print com demonstração do carrinho de pedidos no sistema FuraFila Digital.",
      },
      {
        url: "/furafila-aluno-pedidos.png",
        caption:
          "Print com demonstração dos pedidos do aluno no sistema FuraFila Digital.",
      },
      {
        url: "/furafila-admin.png",
        caption:
          "Print com demonstração da interface do administrador no sistema FuraFila Digital.",
      },
      {
        url: "/furafila-admin-painel.png",
        caption:
          "Print com demonstração do painel de pedidos ativos no sistema FuraFila Digital.",
      },
    ],
    description:
      "Plataforma Web Full-Stack para gestão e pedidos antecipados em cantinas escolares.",
    fullDescription:
      "Desenvolvido em grupo para atender a demanda de agilidade no ambiente escolar. O projeto abrange desde o fluxo de autenticação até o acompanhamento do status do pedido no painel do administrador.",
    tags: ["Node.js", "JavaScript", "MySQL", "HTML5/CSS3", "Express"],
    frontendRepo: "https://github.com/galesTV/furafila-digital",
    features: [
      "Painel administrativo para gestão do cardápio e estoque",
      "Interface responsiva para pedidos rápidos de alunos",
      "Inscrição de rotas server-side com Node.js e Express",
      "Modelagem e consultas personalizadas em MySQL",
    ],
  },
  {
    slug: "copa-do-mundo",
    title: "Copa do Mundo",
    color: "#0c38be",
    tagline:
      "Projeto sobre a Copa do Mundo de 2026, com direito a álbum de figurinhas, histórico das copas, escalação de jogadores, quiz interativo e simulador da copa.",
    role: "Desenvolvedor Front-End",
    period: "2026",
    imageUrl: "/copa-do-mundo.png",
    gallery: [
      {
        url: "/copa-do-mundo.png",
        caption:
          "Print com demonstração da página inicial do projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-pais1.png",
        caption:
          "Print com demonstração da página de informações sobre o país participante no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-pais2.png",
        caption:
          "Print com demonstração da página de informações sobre o país participante no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-pais3.png",
        caption:
          "Print com demonstração da página de informações sobre o país participante no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-linha.png",
        caption:
          "Print com demonstração da linha do tempo das copas do mundo no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-quiz.png",
        caption:
          "Print com demonstração do quiz interativo no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-escalacao.png",
        caption:
          "Print com demonstração da escalação de jogadores no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-simulador1.png",
        caption:
          "Print com demonstração do simulador da copa do mundo no projeto sobre a Copa do Mundo de 2026.",
      },
      {
        url: "/copa-do-mundo-simulador2.png",
        caption:
          "Print com demonstração do simulador da copa do mundo no projeto sobre a Copa do Mundo de 2026.",
      },
    ],
    description:
      "Projeto Front-End desenvolvido para a matéria de Desenvolvimento Web da Fatec Itaquera sobre a Copa do Mundo de 2026, incluindo álbum de figurinhas, histórico das copas, escalação de jogadores, quiz interativo e simulador da copa.",
    fullDescription:
      "O projeto foi desenvolvido com foco em design responsivo e interatividade, utilizando tecnologias modernas para criar uma experiência envolvente para os usuários, permitindo explorar informações sobre a Copa do Mundo de 2026 de forma divertida e educativa. Para o álbum de figurinhas, foi utilizado o conceito de localStorage para armazenar as figurinhas coletadas pelos usuários, proporcionando uma experiência personalizada e interativa. Na escalação, foi usado a API thesportsdb para obter informações sobre os jogadores e suas estatísticas, garantindo dados atualizados e precisos. No simulador da copa do mundo, foi implementado um sistema de simulação dos resultados, permitindo que os usuários possam prever os resultados dos jogos e acompanhar o desempenho das equipes ao longo do torneio e prevendo o campeão da copa.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    frontendRepo: "https://github.com/galesTV/copa-do-mundo",
    features: [
      "Design responsivo e interativo",
      "Álbum de figurinhas com localStorage",
      "Escalação de jogadores com API thesportsdb",
      "Quiz interativo sobre a copa do mundo",
      "Simulador da copa do mundo com previsão de resultados",
    ],
  },
  {
    slug: "lendas-nacionais",
    title: "Lendas Nacionais",
    color: "#b80000",
    tagline:
      "Projeto sobre Roberto Rivelino e Sônia Braga, com direito a curiosidades, momentos marcantes, vídeos, linha do tempo e quiz interativo.",
    role: "Desenvolvedor Front-End",
    period: "2026",
    imageUrl: "/lendas-nacionais.png",
    gallery: [
      {
        url: "/lendas-nacionais.png",
        caption:
          "Print com demonstração da página inicial do projeto sobre Roberto Rivelino e Sônia Braga.",
      },
      {
        url: "/lendas-nacionais1.png",
        caption:
          "Print com demonstração da página de curiosidades de Rivelino no projeto sobre Roberto Rivelino e Sônia Braga.",
      },
      {
        url: "/lendas-nacionais2.png",
        caption:
          "Print com demonstração da página de curiosidades de Sônia Braga no projeto sobre Roberto Rivelino e Sônia Braga.",
      },
      {
        url: "/lendas-nacionais-multimidia.png",
        caption:
          "Print com demonstração da página de multimídia do projeto sobre Roberto Rivelino e Sônia Braga.",
      },
      {
        url: "/lendas-nacionais-cronologia.png",
        caption:
          "Print com demonstração da página de linha do tempo do projeto sobre Roberto Rivelino e Sônia Braga.",
      },
      {
        url: "/lendas-nacionais-quiz.png",
        caption:
          "Print com demonstração da página de quiz do projeto sobre Roberto Rivelino e Sônia Braga.",
      },
    ],
    description:
      "Projeto Front-End desenvolvido para apresentar informações sobre Roberto Rivelino e Sônia Braga, incluindo curiosidades, momentos marcantes, vídeos, linha do tempo e quiz interativo.",
    fullDescription:
      "O projeto foi desenvolvido para a matéria de Desenvolvimento Web na Fatec Itaquera, com foco em design responsivo e interatividade, utilizando tecnologias modernas para criar uma experiência envolvente para os usuários.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    frontendRepo: "https://github.com/galesTV/lendas-nacionais",
    features: [
      "Design responsivo e interativo",
      "Quiz interativo sobre os artistas",
      "Linha do tempo com momentos marcantes",
      "Integração de vídeos e curiosidades",
    ],
  },
  {
    slug: "finwise",
    title: "FinWise",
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
        url: "/finwise.png",
        caption:
          "Tela inicial do FinWise com saldo, categorias de pagamento e gráfico de despesas em uma apresentação demonstrativa do aplicativo.",
      },
      {
        url: "/finwise-apresentacao-final.webp",
        caption:
          "Equipe do FinWise ao final da apresentação do TCC, com o encerramento do projeto exibido ao fundo.",
      },
      {
        url: "/finwise-feira-tcc.webp",
        caption:
          "Equipe no estande do FinWise durante a feira de TCC da ETEC de Guarulhos, com pôster e demonstração do aplicativo.",
      },
      {
        url: "/finwise-feceg.webp",
        caption:
          "Apresentação do FinWise ao público durante a participação da equipe na FECEG em 2025.",
      },
    ],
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
    slug: "fala-fatec",
    title: "Fala Fatec",
    contextLabel: "Hackathon · Team project",
    contribution: "Backend do site e colaboração no frontend na reta final.",
    caseStudy: {
      context:
        "Criado durante o Hackathon da FATEC Itaquera, em 26/09/2026, para enfrentar a dispersão de informações acadêmicas entre diferentes canais. A proposta foi concentrar comunicados, aulas, provas, eventos e orientação por IA em uma experiência acessível pelo WhatsApp.",
      problem:
        "Os alunos tinham dificuldade para encontrar informações acadêmicas importantes porque elas estavam espalhadas por diferentes canais e formatos.",
      role: "Atuei no backend do site e colaborei com o frontend na reta final, trabalhando em equipe para integrar os fluxos de consulta e comunicação do MVP.",
      decisions: [
        "FastAPI foi escolhido para construir uma API web enxuta e bem documentada.",
        "OpenAPI/Swagger ajudou a manter claro o contrato entre o backend e os demais componentes.",
        "A IA do Gemini foi posicionada como camada de interpretação e orientação, enquanto informações oficiais deveriam vir da API e dos comunicados.",
      ],
      challenges: [
        "Fazer diferentes partes do MVP conversarem dentro do tempo limitado de um hackathon.",
        "Manter uma separação clara entre respostas geradas por IA e informações acadêmicas oficiais.",
      ],
      solution:
        "A API Core em FastAPI expõe os dados acadêmicos e recebe integrações do restante da solução. O projeto conecta essa API a uma bridge de WhatsApp e ao Google Gemini, permitindo que o usuário consulte informações pelo canal que já utiliza.",
      result:
        "Um MVP funcional construído em equipe durante o hackathon, com 3º lugar entre 7 equipes e uma divisão clara de responsabilidades entre backend web, WhatsApp, IA e interface.",
      learnings: [
        "Em um projeto curto, contratos claros entre componentes ajudam a equipe a avançar sem bloquear uns aos outros.",
        "Integração é tão importante quanto código quando o produto depende de vários serviços.",
      ],
    },
    tagline:
      "Assistente de comunicação acadêmica que reúne avisos, aulas, provas, eventos e orientação por IA em um único canal.",
    role: "Back-end Web / API Core",
    period: "2026",
    description:
      "MVP criado no Hackathon FATEC Itaquera para reduzir a dispersão de informações acadêmicas e facilitar o acesso dos alunos pelo WhatsApp.",
    fullDescription:
      "O Fala Fatec centraliza informações acadêmicas em uma API FastAPI integrada a um bot de WhatsApp e ao Google Gemini. Minha responsabilidade ficou no backend web e na API Core, trabalhando em conjunto com o restante da equipe para conectar os fluxos de comunicação e consulta de informações.",
    tags: ["Python", "FastAPI", "Google Gemini", "WhatsApp", "Node.js"],
    evidenceLinks: [
      {
        label: "Repositório",
        url: "https://github.com/imlucsz/hackathon-fatec-2026",
      },
    ],
    features: [
      "API para comunicados, aulas, provas, eventos e sugestões",
      "Integração com Google Gemini para dúvidas em linguagem natural",
      "Fluxo de atendimento pelo WhatsApp",
      "Distribuição de comunicados por curso e semestre",
    ],
    architecture: [
      "API Core desenvolvida com Python e FastAPI",
      "Contrato HTTP documentado via OpenAPI / Swagger",
      "Integração entre API, bridge WhatsApp e serviço de IA",
    ],
  },
  {
    slug: "naymi-blog",
    title: "Blog da Naymi",
    contextLabel: "Projeto recente · Full-stack / Web",
    contribution: "Desenvolvimento do site e integração com o CMS.",
    caseStudy: {
      context:
        "Um blog pessoal criado para minha amiga Naymi, com a proposta de transformar o conteúdo dela em uma experiência digital expressiva, inspirada na estética Y2K e nas interfaces do Windows 95/98.",
      problem:
        "Criar uma presença digital com identidade visual própria e permitir que o conteúdo fosse atualizado sem precisar editar o código do site a cada publicação.",
      role:
        "Desenvolvi a experiência web e a integração com o CMS, conectando a interface a um fluxo de publicação de posts e vídeos.",
      decisions: [
        "Next.js App Router e TypeScript estruturam a aplicação e suas páginas.",
        "Sanity funciona como CMS headless para manter o conteúdo separado da interface.",
        "Portable Text permite renderizar conteúdo editorial estruturado no site.",
        "Componentes inspirados em janelas retrô, polaroides e elementos de mídia dão unidade à direção visual.",
      ],
      challenges: [
        "Equilibrar uma estética retrô carregada de personalidade com uma navegação que continue utilizável em telas menores.",
        "Integrar conteúdo dinâmico sem perder a identidade visual das publicações.",
      ],
      solution:
        "O site combina uma interface inspirada na internet dos anos 2000 com conteúdo gerenciado no Sanity. A aplicação consulta posts e reels, apresenta-os em componentes próprios e usa revalidação para atualizar conteúdo publicado.",
      result:
        "Um blog autoral publicado na Vercel, com uma identidade visual específica para a Naymi e um fluxo de conteúdo que ela pode manter pelo CMS.",
      learnings: [
        "Construir para uma pessoa específica exige transformar referências visuais e personalidade em decisões de interface.",
        "Separar conteúdo e apresentação facilita a manutenção sem limitar a direção criativa do produto.",
      ],
    },
    tagline:
      "Um diário digital com estética Y2K e referências ao Windows 95/98, criado para transformar posts e vídeos em uma experiência web pessoal.",
    role: "Desenvolvedor Full-Stack",
    period: "2026",
    gallery: [
      {
        url: "/naymi1.png",
        caption:
          "Demonstração da página inicial do blog.",
      },
      {
        url: "/naymi2.png",
        caption: "Demonstração da tela do Sanity CMS com a lista de posts e reels.",
      },
    ],
    description:
      "Blog pessoal com interface retrô, janelas interativas, galeria de posts e reels, playlist global e conteúdo gerenciado por CMS.",
    fullDescription:
      "Desenvolvido para minha amiga Naymi, o projeto combina uma interface inspirada na internet dos anos 2000 com uma arquitetura de conteúdo baseada em Next.js e Sanity CMS. A experiência reúne publicações, vídeos e elementos visuais retrô em um site responsivo.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sanity CMS",
      "Framer Motion",
    ],
    frontendRepo: "https://github.com/galesTV/naymi-blog",
    liveUrl: "https://naymi-blog.vercel.app",
    features: [
      "Interface inspirada no Windows 95/98 e na estética Y2K",
      "Posts e reels carregados a partir do Sanity CMS",
      "Arquivo cronológico para publicações e vídeos",
      "Componentes retrô reutilizáveis e elementos interativos",
      "Metadados e compartilhamento com suporte a Open Graph",
    ],
    architecture: [
      "Next.js App Router organiza a aplicação e as páginas do blog.",
      "Sanity CMS mantém posts e reels separados da interface, usando consultas de conteúdo estruturado.",
      "Portable Text renderiza o conteúdo editorial em componentes React.",
      "A página inicial configura revalidação periódica para atualizar conteúdo publicado.",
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
