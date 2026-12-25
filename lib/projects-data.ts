export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  slug: string;
  image: string;
  /** Tailwind object-position class for the card thumbnail (default: center) */
  imagePosition?: string;
  video?: string;
  tags: string[];
  status: "online" | "local";
  links: {
    visit?: string;
    github?: string;
    pypi?: string;
    link?: string;
    youtube?: string;
    archive?: string;
    howIBuilt?: string;
  };
  author: string;
  authorAvatar: string;
  techStack: string[];
  features: string[];
  learningOutcomes: string[];
}

/**
 * Main projects array — update content here as required.
 * Ensure slug values are URL-safe and unique.
 */
export const projects: Project[] = [
  {
    id: "9",
    title: "Sá Surf Waves: Previsão do Mar e Sessões de Surf",
    video: "/videos/sasurf-waves.mp4",
    slug: "sa-surf-waves",
    description:
      "App de surf completo: previsão do mar por praia, alertas no celular, sessões com nota dos juízes, conquistas e imagens para o Instagram.",
    detailedDescription:
      "Aplicativo web (instalável no celular) para surfistas do litoral de SP e SC. Mostra num mapa a previsão de cada pico: altura e período das ondas (modelo Météo-France), vento terral/cruzado/maral (ECMWF), maré, clima, primeira luz e a temperatura da água medida por satélite (NASA MUR), com um fator de ajuste por praia calibrado contra uma referência confiável. O surfista registra as sessões com fotos, e a previsão daquela hora é guardada junto; os amigos curtem, comentam e dão nota como juízes de campeonato. Cada surfista tem um resumo (mês, ano ou tudo) com calendário, recordes e conquistas em selos, e o app gera imagens e vídeos animados para o story e o feed do Instagram direto no celular. Alertas do mar chegam como notificação no iPhone (Web Push). Back-end em C# (.NET) com arquitetura em camadas e testes automatizados, publicado com Render, Neon e Vercel.",
    image: "/sasurf-waves.jpg",
    tags: ["FullStack", "C#", ".NET", "React", "PostgreSQL", "PWA"],
    status: "online",
    techStack: [
      "C# / .NET 10 (ASP.NET Core)",
      "Entity Framework Core",
      "PostgreSQL (Neon)",
      "React + TypeScript",
      "Vite + Tailwind CSS",
      "MapLibre",
      "Open-Meteo (Météo-France, ECMWF)",
      "NASA MUR (temperatura da água)",
      "Cloudinary",
      "Web Push + PWA",
      "Render + Vercel",
      "GitHub Actions (CI)",
    ],
    features: [
      "Mapa com a previsão de 27 picos: ondas, vento, maré, clima e água",
      "Alertas do mar no celular (melhor hora, 1 metrão, Uaradei)",
      "Sessões com fotos, curtidas, comentários e nota dos juízes",
      "Resumo do surfista por mês, ano ou tudo, com calendário e recordes",
      "Conquistas em selos (sessões, horas, picos, ondas, constância)",
      "Imagens e vídeos animados para o story e o feed do Instagram",
    ],
    learningOutcomes: [
      "API REST em C# com .NET e arquitetura em camadas (Domain, Application, Infrastructure)",
      "236 testes no back-end (xUnit) e 48 no front-end (Vitest)",
      "Login com JWT, refresh token rotativo e limite de tentativas",
      "Integração com APIs de previsão e dados de satélite",
      "Notificações Web Push e app instalável (PWA)",
      "Deploy com Render, Neon e Vercel e CI no GitHub Actions",
    ],
    links: {
      visit: "https://sasurfwaves.vercel.app",
      github: "https://github.com/nsawork/sasurfco",
    },
    author: "Sá Surf Waves",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "2",
    title: "MyCash: Controle de Despesas (TCC)",
    video: "/videos/mycash-tcc.mp4",
    slug: "painel-controle-financeiro",
    description:
      "Projeto de TCC: sistema web para controle de despesas pessoais com recomendações automáticas e o assistente Cashinho.",
    detailedDescription:
      "Sistema web desenvolvido como Trabalho de Conclusão de Curso em Análise e Desenvolvimento de Sistemas. Além de registrar receitas e despesas, o MyCash ajuda o usuário a mudar seus hábitos: ele define um limite de gastos do mês e metas de economia, separa mensalidades (faculdade, aluguel, luz) dos gastos livres e recebe recomendações geradas por um motor de regras (IA simbólica) que analisa os gastos e avisa quando algo foge do normal. As mensagens são apresentadas pelo Cashinho, um robô assistente animado. O sistema foi publicado na Vercel e avaliado por usuários reais com o questionário SUS, alcançando nota 71,4 em 7 avaliações válidas.",
    image: "/mycash-cashinho.png",
    tags: ["TCC", "FullStack", "IA por regras", "React", "Node.js", "MongoDB"],
    status: "online",
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "JWT Authentication",
      "Vercel",
    ],
    features: [
      "Assistente Cashinho com recomendações personalizadas",
      "Motor de regras com 10 recomendações (alertas e incentivos)",
      "Limite de gastos do mês e metas de economia",
      "Separação entre mensalidades e gastos livres",
      "Painel com gráficos e alertas do mês",
      "Exportação para Excel e página de avaliação do sistema",
    ],
    learningOutcomes: [
      "Arquitetura Full Stack com API REST",
      "IA simbólica baseada em regras",
      "Testes automatizados (19 de 19 aprovados)",
      "Avaliação de usabilidade com usuários reais (SUS 71,4)",
      "Deploy de front-end e API na Vercel com MongoDB Atlas",
      "Pesquisa e escrita de artigo científico",
    ],
    links: {
      visit: "https://mycash-tcc.vercel.app",
    },
    author: "MyCash · TCC ADS",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "8",
    title: "Sistema de Atendimento e Matrículas",
    video: "/videos/matriculas.mp4",
    slug: "sistema-matriculas",
    description:
      "Sistema web para uma instituição de ensino montar a oferta de turmas e os alunos fazerem a matrícula online, com as regras acadêmicas aplicadas automaticamente.",
    detailedDescription:
      "Projeto acadêmico desenvolvido em grupo no curso de Análise e Desenvolvimento de Sistemas. O sistema possui dois perfis: a instituição cadastra disciplinas com pré-requisitos, professores com carga máxima e monta a grade de turmas; o aluno consulta as ofertas, faz a matrícula, acompanha a própria grade de horários e informa o histórico de disciplinas concluídas. Construído com React e Firebase em uma arquitetura Serverless (Backend as a Service), sem servidor próprio: a autenticação fica no Firebase Authentication e os dados no Cloud Firestore, com atualização em tempo real e transações que impedem que dois alunos ocupem a última vaga ao mesmo tempo.",
    image: "/matriculas.png",
    imagePosition: "object-left",
    tags: ["FullStack", "React", "Firebase", "Serverless", "Projeto em Grupo"],
    status: "local",
    techStack: [
      "React",
      "React Router",
      "Bootstrap",
      "Firebase Authentication",
      "Cloud Firestore",
      "JavaScript",
      "Serverless (BaaS)",
    ],
    features: [
      "Login e cadastro com perfis de aluno e instituição",
      "Rotas protegidas por perfil",
      "Cadastro de disciplinas com pré-requisitos (sem ciclos)",
      "Cadastro de professores com carga máxima de turmas",
      "Montagem da oferta de turmas em grade de horários",
      "Matrícula com checagem de vagas, conflito de horário e pré-requisitos",
      "Grade de horários do aluno e cancelamento de matrícula",
      "Atualização das vagas em tempo real",
    ],
    learningOutcomes: [
      "Arquitetura Serverless com Backend as a Service",
      "Autenticação e controle de acesso com Firebase",
      "Modelagem de dados NoSQL no Cloud Firestore",
      "Transações para evitar conflitos em acessos simultâneos",
      "Implementação de regras de negócio no front-end com React",
      "Trabalho em equipe com Git e GitHub",
    ],
    links: {
      github: "https://github.com/victrfiuza/trab",
    },
    author: "Projeto em grupo – ADS",
    authorAvatar: "/Hexagonal.png",
  },
  {
  id: "1",

  title: "Website Fotógrafo",

  video: "/videos/sasurfvideo.mp4",

  slug: "sa-surf",

  description:
    "Site profissional desenvolvido para apresentar trabalhos de fotografia e produção audiovisual aérea voltados ao surf, esportes, marcas e projetos comerciais.",

  detailedDescription:
    "Projeto autoral desenvolvido para a Sá.Surf, marca dedicada à produção audiovisual e captação aérea com drone. O site foi criado para apresentar trabalhos, serviços e projetos de forma visual e profissional, com foco em surf, esportes, lifestyle, eventos, imóveis e produções comerciais. A experiência combina vídeos, fotografias, animações e navegação responsiva para valorizar o conteúdo audiovisual e facilitar o contato com potenciais clientes.",

  image: "/sasurfimage.PNG",

  tags: [
    "Frontend",
    "React",
    "TypeScript",
    "Vite",
    "Framer Motion",
    "Lenis",
    "Drone",
    "Audiovisual",
  ],

  status: "online",

  techStack: [
    "React",
    "TypeScript",
    "Vite",
    "Framer Motion",
    "Lenis",
    "CSS",
    "Design Responsivo",
    "Vercel",
  ],

  features: [
    "Portfólio visual de produções audiovisuais",
    "Apresentação de serviços de captação aérea",
    "Galeria de projetos com fotografias e vídeos",
    "Experiência responsiva para diferentes dispositivos",
    "Animações e transições utilizando Framer Motion",
    "Rolagem suave com Lenis",
    "Integração com Instagram e WhatsApp",
    "Apresentação de projetos comerciais e esportivos",
  ],

  learningOutcomes: [
    "Desenvolvimento de interfaces modernas com React e TypeScript",
    "Criação de experiências visuais para projetos audiovisuais",
    "Implementação de animações e transições com Framer Motion",
    "Utilização de Lenis para navegação e rolagem suave",
    "Otimização de conteúdo visual para diferentes dispositivos",
    "Publicação e deploy de aplicações utilizando Vercel",
    "Desenvolvimento de um projeto autoral para apresentação profissional",
  ],

  links: {
    visit: "https://sa-surf.vercel.app",
    github: "https://github.com/nsawork/sa-surf",
  },

  author: "Sá.Surf",

  authorAvatar: "/Hexagonal.png",
},
  {
    id: "3",
    title: "Portfólio Profissional",
    video: "/videos/byliliv.mp4",
    slug: "portfolio-byliliv",
    description:
      "Página profissional desenvolvida para apresentação de trabalhos, informações e projetos de uma especialista em marketing.",
    detailedDescription:
      "Um portfólio profissional desenvolvido com HTML, CSS e JavaScript e banco de dados Supabase para apresentar a trajetória, trabalhos e projetos de uma especialista em marketing. O projeto foi criado com foco em uma interface leve, responsiva e objetiva, proporcionando uma experiência simples e profissional para apresentação de informações.",
    image: "/curatebylili.png",
    tags: ["Freelancer", "HTML", "CSS", "JavaScript", "Frontend", "Supabase", "Dados"],
    status: "online",
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "GitHub Pages",
      "Supabase",
      "Design Responsivo",
    ],
    features: [
      "Página profissional personalizada",
      "Apresentação de informações e projetos",
      "Layout responsivo para diferentes dispositivos",
      "Estrutura leve sem dependência de frameworks",
      "Hospedagem utilizando GitHub Pages",
      "Interface focada em experiência do usuário",
    ],
    learningOutcomes: [
      "Desenvolvimento de interfaces com HTML, CSS e JavaScript",
      "Criação de páginas responsivas",
      "Banco de dados Supabase para adicionar experiências",
      "Publicação e hospedagem utilizando GitHub Pages",
      "Aplicação de conceitos de UI e apresentação visual",
      "Desenvolvimento de projetos para clientes reais",
    ],
    links: {
      visit: "https://nsawork.github.io/lumecreativ/",
      github: "https://github.com/nsawork/lumecreativ",
    },
    author: "Portifólio Profissional",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "4",
    title: "Bot de Previsão de Ondas WhatsApp",
    video: "/videos/whatsvideo.mp4",
    slug: "bot-previsao-onda",
    description:
      "Bot de automação em Python que envia previsões de ondas para surfistas personalizadas para múltiplos contatos via WhatsApp.",
    detailedDescription:
      "Um sistema de automação desenvolvido em Python que integra WhatsApp Web e planilhas Excel para enviar mensagens personalizadas de previsão de surf para diversos contatos. Criado para facilitar a comunicação de previsões de ondas para surfistas, comunidades e negócios que precisam enviar atualizações recorrentes.",
    image: "/whatsImage.jpeg",
    tags: ["Python", "Automação", "WhatsApp", "Produtividade"],
    status: "local",
    techStack: [
      "Python",
      "OpenPyXL",
      "PyAutoGUI",
      "WhatsApp Web",
      "Excel",
      "Agendador de Tarefas Windows",
    ],
    features: [
      "Envio automático de mensagens pelo WhatsApp Web",
      "Leitura de contatos através de planilhas Excel",
      "Mensagens personalizadas através de arquivo de texto",
      "Execução automática utilizando o Agendador de Tarefas do Windows",
      "Comunicação personalizada com múltiplos contatos",
      "Configuração simples e fácil utilização",
    ],
    learningOutcomes: [
      "Desenvolvimento de automações com Python",
      "Automação de navegador utilizando PyAutoGUI",
      "Manipulação de arquivos Excel com OpenPyXL",
      "Criação de ferramentas para otimização de processos",
      "Agendamento e execução automática de scripts",
      "Resolução de problemas reais através de tecnologia",
    ],
    links: {
      github: "https://github.com/nsawork/BotPrevisaoDeSurfPython",
    },
    author: "Automação WhatsApp Web",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "5",
    title: "Scanner de Segurança Web",
    video: "/videos/scannervideo.mp4",
    slug: "web-security-scanner",
    description:
      "Aplicação web em Python para análise básica de segurança em aplicações web, identificando configurações e possíveis vulnerabilidades.",
    detailedDescription:
      "Uma ferramenta de análise de segurança desenvolvida com Python e Flask que realiza verificações em aplicações web. O sistema analisa headers de segurança, utilização de HTTPS, cookies e gera relatórios com informações sobre possíveis falhas de configuração.",
    image: "/scannerimage.png",
    tags: ["Python", "Flask", "Cibersegurança", "AppSec"],
    status: "local",
    techStack: ["Python", "Flask", "Requests", "HTML", "CSS", "Análise HTTP"],
    features: [
      "Análise de headers de segurança HTTP",
      "Verificação de utilização de HTTPS",
      "Identificação de cookies da aplicação",
      "Geração automática de relatórios",
      "Histórico de análises realizadas",
      "Interface web interativa",
    ],
    learningOutcomes: [
      "Fundamentos de segurança em aplicações web (AppSec)",
      "Desenvolvimento backend utilizando Flask",
      "Manipulação de requisições HTTP",
      "Análise de configurações de segurança",
      "Integração entre backend e frontend",
      "Organização e estruturação de aplicações web",
    ],
    links: {
      
      github: "https://github.com/nsawork/web-security-scanner",
      
    },
    author: "Scanner de Segurança Web",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "6",
    title: "Controle de Estoque",
    video: "/videos/controleEstoque.mp4",
    slug: "controle-de-estoque",
    description:
      "Aplicação web para gerenciamento de estoque desenvolvida com Flask e SQLite, permitindo cadastro e controle de produtos.",
    detailedDescription:
      "Uma aplicação Full Stack desenvolvida com Python e Flask para gerenciamento de estoque. O sistema possui uma API REST com endpoints CRUD (GET, POST, PUT e DELETE), responsável pela criação, consulta, atualização e remoção de produtos. Os dados são armazenados utilizando SQLite e a aplicação conta com uma interface web simples para interação do usuário.",
    image: "/controleEstoque.png",
    imagePosition: "object-left",
    tags: ["Python", "Flask", "SQLite", "API REST"],
    status: "local",
    techStack: ["Python", "Flask", "SQLite", "HTML", "CSS", "JSON", "API REST"],
    features: [
      "Cadastro de novos produtos",
      "Listagem de produtos cadastrados",
      "Atualização de informações do estoque",
      "Remoção de produtos",
      "API REST com endpoints CRUD",
      "Armazenamento local utilizando SQLite",
    ],
    learningOutcomes: [
      "Desenvolvimento de APIs utilizando Flask",
      "Implementação de operações CRUD",
      "Integração entre aplicação e banco de dados SQLite",
      "Manipulação de dados em formato JSON",
      "Estruturação de aplicações backend",
      "Conceitos fundamentais de desenvolvimento Full Stack",
    ],
    links: {
     
      github: "https://github.com/nsawork/controleEstoque",
      
    },
    author: "Automação de Cadastrar Produtos",
    authorAvatar: "/Hexagonal.png",
  },
  {
    id: "7",
    title: "Automação de Cadastro de Produtos",
    video: "/videos/cadastro.mp4",
    slug: "automacao-cadastro-produtos",
    description:
      "Automação em Python para cadastro em massa de produtos em sistemas web.",
    detailedDescription:
      "Projeto desenvolvido em Python para automatizar tarefas repetitivas de cadastro de produtos em sistemas web. A aplicação utiliza PyAutoGUI para controlar mouse e teclado, captura de posições na tela e leitura de dados estruturados em arquivos CSV. O objetivo é reduzir o trabalho manual, aumentar a produtividade e permitir o cadastro de múltiplos produtos de forma rápida e eficiente.",
    image: "/cadastropy.jpeg",
    tags: ["Python", "Automação", "PyAutoGUI", "CSV", "RPA"],
    status: "local",
    techStack: ["Python", "PyAutoGUI", "Pandas", "CSV", "Automação Desktop"],
    features: [
      "Cadastro automático de múltiplos produtos",
      "Leitura de dados através de arquivo CSV",
      "Automação de mouse e teclado",
      "Preenchimento automático de formulários",
      "Login automático no sistema",
      "Redução de tarefas manuais repetitivas",
    ],
    learningOutcomes: [
      "Automação de processos utilizando Python",
      "Manipulação e leitura de arquivos CSV",
      "Controle de interface gráfica com PyAutoGUI",
      "Criação de scripts para produtividade",
      "Estruturação de dados para automações",
      "Aplicação prática de RPA (Robotic Process Automation)",
    ],
    links: {
      github: "https://github.com/nsawork/AutomacoesDeTarefasBOT",
    },
    author: "Automações de Tarefas",
    authorAvatar: "/Hexagonal.png",
  },
];

/* -------------------------
   Helper utilities
   ------------------------- */

/** Return a project by slug or null */
export function getProjectBySlug(
  slug: string | undefined | null,
): Project | null {
  // defensive normalization: decode URI components, coerce to string, trim
  const normalized = decodeURIComponent(String(slug ?? "")).trim();
  if (!normalized) return null;
  return projects.find((p) => p.slug === normalized) ?? null;
}
/** Return all slugs (useful for generateStaticParams or getStaticPaths) */
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

/** Compose the canonical URL for a project (useful in UIs) */
export function getProjectUrl(project: Project | { slug: string }) {
  return `/projects/${project.slug}`;
}

/** Return all projects (shallow copy) */
export function getAllProjects(): Project[] {
  return [...projects];
}
