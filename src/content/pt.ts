import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Rodrigo Gomes · Engenheiro de Dados e Desenvolvedor Full Stack",
    description:
      "Engenheiro de Dados e Desenvolvedor Full Stack em São Paulo. Plataformas de dados, pipelines ETL e aplicações web com TypeScript, React, Next.js, Node.js e PostgreSQL.",
  },
  nav: {
    experience: "Experiência",
    projects: "Projetos",
    skills: "Tecnologias",
    education: "Formação",
    contact: "Contato",
  },
  switchLanguage: { label: "English", href: "/en" },
  hero: {
    role: "Engenheiro de Dados · Desenvolvedor Full Stack",
    location: "São Paulo, Brasil",
    summary: [
      "Desenvolvo aplicações web e sistemas orientados a dados, do pipeline que coleta a informação até a tela que a apresenta.",
      "Trabalho principalmente com TypeScript, React, Next.js, Node.js e PostgreSQL, e uso IA para automatizar etapas do desenvolvimento e dos fluxos de dados.",
    ],
    cta: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experiência",
    jobs: [
      {
        company: "Nsights",
        url: "https://n-sights.ai",
        logo: "/logos/nsights.webp",
        about: "Plataforma de inteligência para decisões de alto impacto.",
        role: "Engenheiro de Dados",
        period: "nov 2025 – atual",
        highlights: [
          "Desenvolvo e opero a plataforma de dados da empresa: 133 bases públicas integradas e 982 milhões de registros.",
          "Automatizei a coleta com 141 workflows no GitHub Actions e alertas no Slack que apontam a causa de cada falha; 17 fontes protegidas por CAPTCHA passaram a ser coletadas com Browserbase.",
          "Integrei busca na web e LLMs da OpenAI à reconciliação de empresas, elevando a identificação de marca para CNPJ de 47% para 80%.",
          "Implementei pipelines ETL em C# (.NET 9) e TypeScript para a base CNPJ da Receita Federal, com 69 milhões de empresas e busca com autocomplete.",
          "Estruturei o deploy em Kubernetes na DigitalOcean com GitOps via ArgoCD, com CI obrigatório e 6.996 testes automatizados.",
        ],
        stack: ["TypeScript", "NestJS", "PostgreSQL", "DuckDB", "C# / .NET 9", "Kubernetes", "ArgoCD", "GitHub Actions", "OpenAI"],
      },
      {
        company: "Grupo Permaneo",
        url: "https://grupopermaneo.com.br",
        logo: "/logos/permaneo.svg",
        about: "Grupo de educação, marketing e tecnologia.",
        role: "Desenvolvedor de Software Pleno",
        period: "abr 2025 – mai 2026",
        highlights: [
          "Desenvolvi e mantive a esteira de pagamentos integrada à Hotmart, incluindo Single Sign-On entre várias plataformas.",
          "Estruturei a infraestrutura com Docker e AWS App Runner, usando ECR, S3, Cognito, Lambda, API Gateway e SQS.",
          "Configurei pipelines de CI/CD no GitLab CI, testes unitários com cobertura e avisos de deploy no Slack.",
        ],
        stack: ["Node.js", "PostgreSQL", "AWS", "Docker", "GitLab CI", "Jest", "Vitest"],
      },
      {
        company: "IB3 Global Solutions",
        url: "https://www.ib3global.com",
        logo: "/logos/ib3.webp",
        about: "Soluções científicas, técnicas e operacionais para missões complexas.",
        role: "Desenvolvedor de Software Pleno",
        period: "jan 2025 – ago 2025",
        highlights: [
          "Projetei e desenvolvi o rastreamento de inventário em tempo real com Supabase Realtime.",
          "Implementei tipagem de ponta a ponta com tRPC e TypeScript, reduzindo em 90% os erros em tempo de execução.",
          "Desenvolvi os fluxos de recebimento de materiais, com validação de formulários e controle de acesso por perfil via Supabase Auth.",
        ],
        stack: ["React 19", "Next.js 15", "TypeScript", "tRPC", "Supabase", "Mantine", "Vitest", "Playwright"],
      },
      {
        company: "Groundzero",
        url: "https://www.groundzerogz.com.br",
        logo: "/logos/groundzero.webp",
        about: "Engenharia de decisão para empresários e executivos.",
        role: "Desenvolvedor Full Stack Pleno",
        period: "jan 2023 – dez 2024",
        highlights: [
          "Liderei o desenvolvimento de uma plataforma SaaS multi-tenant com autenticação OAuth 2.0 e JWT.",
          "Integrei Stripe e Mercado Pago com gestão automática de assinaturas.",
          "Implementei monitoramento com Datadog Browser RUM, melhorando em 40% as métricas de experiência do usuário.",
          "Criei a biblioteca de componentes no Storybook e uma PWA com funcionamento offline.",
        ],
        stack: ["React", "TypeScript", "Stripe", "Mercado Pago", "Datadog", "Storybook", "Firebase", "AWS"],
      },
      {
        company: "RR Solutions",
        about: "Desenvolvimento web sob demanda.",
        role: "Desenvolvedor Freelancer",
        period: "jun 2020 – dez 2023",
        highlights: [
          "Entreguei projetos web para empresas de diferentes setores, adaptando-me à metodologia e aos prazos de cada equipe.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projetos",
    intro:
      "Projetos pessoais feitos do zero para entender como as ferramentas que uso todo dia funcionam por dentro. Todos rodam no navegador.",
    demo: "Abrir demo",
    code: "Código",
    items: [
      {
        name: "tinysql",
        slug: "tinysql",
        description:
          "Um motor de SQL escrito do zero: lexer, parser, planejador, otimizador (predicate pushdown, hash join) e executor. Carregue um CSV e consulte com JOIN, GROUP BY e funções de agregação.",
        stack: ["TypeScript", "React", "Vitest"],
      },
      {
        name: "kiwi",
        slug: "kiwi-lang",
        description:
          "Uma linguagem com tipagem estática que compila para WebAssembly. O compilador gera o binário .wasm byte a byte, com type checker e mensagens de erro com sugestões.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        description:
          "Compila expressões regulares em NFA (Thompson), DFA e DFA mínimo, e anima o autômato reconhecendo a entrada passo a passo.",
        stack: ["TypeScript", "React", "SVG"],
      },
      {
        name: "json2types",
        slug: "json2types",
        description:
          "Cole um JSON e receba tipos TypeScript e schemas Zod, com inferência de campos opcionais, unions e objetos aninhados.",
        stack: ["TypeScript", "Zod", "React"],
      },
    ],
  },
  skills: {
    title: "Tecnologias",
    groups: [
      { name: "Linguagens", items: ["TypeScript", "JavaScript", "SQL", "C# (.NET)", "PHP"] },
      { name: "Front-end", items: ["React", "Next.js", "Tailwind CSS", "tRPC", "React Query", "Zustand", "Storybook"] },
      { name: "Back-end", items: ["Node.js", "NestJS", "Supabase", "Laravel", "OAuth 2.0 / JWT"] },
      { name: "Dados", items: ["PostgreSQL", "DuckDB", "MotherDuck", "Pipelines ETL"] },
      { name: "Infra", items: ["AWS", "Docker", "Kubernetes", "ArgoCD", "GitHub Actions", "GitLab CI", "Vercel"] },
      { name: "Testes", items: ["Jest", "Vitest", "Playwright"] },
    ],
  },
  education: {
    title: "Formação",
    items: [
      { school: "Universidade Anhembi Morumbi", course: "Ciência da Computação", period: "2025 – 2029" },
      { school: "Universidade Anhembi Morumbi", course: "Administração", period: "2025 – 2029" },
      { school: "Centro Universitário FMU", course: "Análise e Desenvolvimento de Sistemas", period: "2024 – 2026" },
      { school: "ETEC Carlos de Campos", course: "Técnico em Design Gráfico", period: "2022 – 2023" },
    ],
    languagesTitle: "Idiomas",
    languages: ["Português (nativo)", "Inglês (intermediário)", "Espanhol (intermediário)"],
  },
  contact: {
    title: "Contato",
    text: "Quer conversar sobre uma vaga ou um projeto? Me mande um e-mail ou uma mensagem no LinkedIn.",
  },
  footer: "Rodrigo Gomes",
};
