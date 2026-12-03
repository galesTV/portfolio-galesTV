type EducationItem = {
  institution: string;
  course: string;
  level: string;
  period: string;
  status?: string;
  note?: string;
};

type CourseItem = {
  title: string;
  institution: string;
  date: string;
  hours?: string;
  credentialFile?: string;
  credentialUrl?: string;
  tags: string[];
};

export const profileData = {
  name: "Gael Leite Guzman",
  role: "Desenvolvedor Backend & Software Engineering Student",
  location: "São Paulo, SP - Brasil",
  about:
    "Sou estudante de Desenvolvimento de Software Multiplataforma na FATEC Itaquera e técnico em Desenvolvimento de Sistemas pela ETEC de Guarulhos. Tenho construído projetos que envolvem APIs, bancos de dados, filas, autenticação e interfaces web ou mobile — do backend à experiência de uso. Também venho explorando aplicações de inteligência artificial e visão computacional em projetos reais, com atenção às limitações de cada tecnologia.",
  education: [
    {
      institution: "FATEC Itaquera",
      course: "Desenvolvimento de Software Multiplataforma",
      level: "Ensino superior tecnológico",
      period: "Em andamento",
    },
    {
      institution: "ETEC de Guarulhos",
      course: "Ensino Médio integrado ao Técnico em Desenvolvimento de Sistemas",
      level: "Formação técnica",
      period: "2023–2025",
      status: "Concluído",
      note: "Vice-representante de turma em 2025",
    },
  ] satisfies EducationItem[],
  courses: [
    {
      title: "ONE I Imersão: Agentes de IA para Negócios",
      institution: "Oracle / Alura",
      date: "29/09/2026",
      credentialUrl:
        "https://cursos.alura.com.br/immersion/certificate/50aa8bc9-0460-4439-ad6e-8d3eef6e5473",
      tags: ["IA aplicada", "Negócios", "Imersão"],
    },
    {
      title: "C Essentials 1",
      institution: "Cisco Networking Academy",
      hours: "40h",
      date: "06/2026",
      credentialFile: "/certificados/c-essentials-1.pdf",
      credentialUrl:
        "https://www.credly.com/badges/98a8855e-f516-45bc-91df-83dcbf92ecfa",
      tags: ["C", "Programação"],
    },
    {
      title: "Introduction to Cybersecurity",
      institution: "Cisco Networking Academy",
      date: "03/2026",
      credentialUrl:
        "https://www.credly.com/badges/2ee115c9-bde1-4b67-a53f-d42cf9a0dfb5",
      tags: ["Cybersecurity", "Fundamentos"],
    },
    {
      title: "Network Technician Career Path",
      institution: "Cisco Networking Academy",
      hours: "70h",
      date: "06/2025",
      credentialFile: "/certificados/fundamentos-da-rede.pdf",
      credentialUrl:
        "https://www.credly.com/badges/75e032a4-db85-47d0-ac57-e81a79522f45",
      tags: ["Redes", "Infraestrutura"],
    },
    {
      title: "Análise de Desempenho e Mercado",
      institution: "Futebol Interativo",
      hours: "120h",
      date: "06/2025",
      credentialFile:
        "/certificados/certificado-especializacao-analise-de-desempenho-e-mercado.pdf",
      tags: ["Análise de Dados", "Futebol"],
    },
    {
      title: "Network Defense",
      institution: "Cisco Networking Academy",
      hours: "27h",
      date: "04/2025",
      credentialFile: "/certificados/defesa-de-rede.pdf",
      credentialUrl:
        "https://www.credly.com/badges/ca2b9bfa-717d-42c9-9048-3df27292e352",
      tags: ["Redes", "Segurança"],
    },
    {
      title: "TOEIC Bridge",
      institution: "Certificado de proficiência em inglês",
      date: "2023",
      tags: ["Inglês", "Nota 92"],
    },
  ] satisfies CourseItem[],
  experience: [
    {
      role: "Programador PHP (Freelance)",
      company: "Arts System's",
      period: "Nov/2025 - Jan/2026 (2 meses)",
      description:
        "Atuação no ecossistema PHP utilizando Laravel. Responsável por refatorar código legado, otimizar consultas, aplicar correções de bugs e auxiliar no desenvolvimento de novas funcionalidades para sistemas da empresa.",
    },
  ],
  skills: {
    backendAndApis: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "NestJS",
      "Express",
      "REST APIs",
      "PHP",
      "Laravel",
      "Python",
      "FastAPI",
      "Java",
    ],
    dataAndPersistence: [
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Firebase",
      "Supabase",
    ],
    webAndMobile: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
    ],
    infrastructureAndTools: [
      "Git",
      "GitHub",
      "Docker",
      "BullMQ",
      "Vercel",
      "CI/CD",
      "Postman",
      "Figma",
    ],
    aiAndExperimentation: [
      "MediaPipe",
      "OpenCV",
      "Visão computacional",
    ],
  },
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Intermediário (B2)" },
    { name: "Espanhol", level: "Básico" },
  ],
  links: {
    github: "https://github.com/galesTV",
    linkedin: "https://www.linkedin.com/in/gael-guzmannn/",
    email: "gaelguzman.dev@outlook.com",
  },
};
