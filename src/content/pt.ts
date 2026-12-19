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
    details: "Detalhes",
    items: [
      {
        name: "tinysql",
        slug: "tinysql",
        description:
          "Um motor de SQL escrito do zero: lexer, parser, planejador, otimizador (predicate pushdown, hash join) e executor. Carregue um CSV e consulte com JOIN, GROUP BY e funções de agregação.",
        stack: ["TypeScript", "React", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/tinysql/",
        codeUrl: "https://github.com/RodrigoGomesDev/tinysql",
        page: {
          lead: "Um motor SQL escrito do zero em TypeScript que roda inteiro no navegador.",
          what: [
            "O tinysql recebe uma consulta SQL, planeja, otimiza e executa sobre tabelas em memória, sem banco de dados, parser ou biblioteca de SQL por baixo. Todas as etapas, do lexer ao executor, foram escritas à mão.",
            "Na demo você pode soltar um CSV (ou usar os conjuntos de dados de filmes, avaliações e países que vêm junto), consultar com JOINs, GROUP BY, HAVING e agregações, e ver o plano que o motor realmente executou, com quantas linhas cada operador produziu. Nada sai do navegador.",
          ],
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Transforma a consulta em palavras-chave, identificadores, literais e operadores, guardando a posição de cada token no texto. Um modo tolerante nunca lança erro; é ele que o editor usa para o realce de sintaxe.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Descida recursiva com uma função por nível de precedência (OR → AND → NOT → predicados → + - || → * / % → unário → primário). Gera uma AST tipada.",
            },
            {
              name: "Planner",
              file: "planner.ts",
              output: "plano lógico",
              text: "Resolve cada nome no catálogo, valida onde agregações podem aparecer e as regras de GROUP BY, infere os tipos do resultado e monta uma árvore de operadores lógicos.",
            },
            {
              name: "Otimizador",
              file: "optimizer.ts",
              output: "plano otimizado",
              text: "Baseado em regras: constant folding, predicate pushdown (até dentro da leitura da tabela, sem passar para o lado direito de um LEFT JOIN) e poda de colunas. Um cross join com igualdade no WHERE vira hash join.",
            },
            {
              name: "Executor",
              file: "executor.ts",
              output: "linhas",
              text: "Modelo Volcano: cada operador é um generator que puxa linhas dos filhos sob demanda, então o LIMIT interrompe o trabalho cedo. Joins por igualdade usam hash join; GROUP BY e DISTINCT usam tabelas hash.",
            },
          ],
          decisions: [
            {
              title: "Ids estáveis para colunas",
              text: "Cada coluna que passa pelo plano tem um id em vez de uma posição, então o otimizador pode mover filtros e projeções sem renumerar nada.",
            },
            {
              title: "Execução sob demanda com generators",
              text: "Os generators do JavaScript deixam o modelo Volcano quase trivial de escrever e dão o encerramento antecipado do LIMIT sem código extra.",
            },
            {
              title: "Expressões compiladas uma vez",
              text: "As expressões viram closures com as posições das colunas já resolvidas, então o trabalho por linha é só chamar funções.",
            },
            {
              title: "Erros que apontam o problema",
              text: "Erros de sintaxe, semânticos e de execução trazem linha e coluna, um trecho da consulta com um acento circunflexo (^) sob o token e sugestões \"você quis dizer…?\" por distância de edição.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core não importa nada de DOM nem de React (uma regra do ESLint garante isso), então o mesmo motor roda na demo, nos testes e embutido neste site.",
            },
          ],
          testing: {
            stats: [
              { value: "290", label: "testes (Vitest)" },
              { value: "~98%", label: "de cobertura de instruções do motor" },
            ],
            text: "Os testes cobrem cada etapa isoladamente e o pipeline completo de ponta a ponta:",
            items: [
              "lexer e parser, incluindo precedência de operadores e todos os caminhos de erro de sintaxe, com checagem de linha e coluna;",
              "semântica de expressões: lógica de três valores com NULL, LIKE, IN e todas as funções escalares;",
              "ordenação, DISTINCT, LIMIT/OFFSET, casos de borda de agregação e joins inner, left, cross, self e de três tabelas;",
              "cada regra do otimizador, além de uma checagem de que planos otimizados e não otimizados retornam o mesmo resultado;",
              "consultas de ponta a ponta nos conjuntos de dados da demo, comparadas com cálculos feitos em JavaScript puro.",
            ],
          },
          limitations: [
            "Só SELECT: sem INSERT/UPDATE, subconsultas, CTEs, funções de janela, UNION ou joins RIGHT/FULL.",
            "Sem CAST e sem um tipo de data de verdade; datas são strings ISO, o que basta para comparações e SUBSTR.",
            "O otimizador é baseado em regras, não em custo: a ordem dos joins segue a consulta e a tabela hash é sempre montada com a entrada da direita.",
            "Tudo roda na thread principal e em memória; arquivos muito grandes precisariam de um Web Worker e armazenamento colunar.",
          ],
          examples: [
            {
              title: "Filmes mais bem avaliados",
              sql: `SELECT m.title,
       ROUND(AVG(r.score), 2) AS avg_score,
       COUNT(*) AS votes
FROM movies m
JOIN ratings r ON r.movie_id = m.id
WHERE m.year >= 2000
GROUP BY m.title
HAVING COUNT(*) >= 3
ORDER BY avg_score DESC
LIMIT 10;`,
            },
            {
              title: "Filmes por continente",
              sql: `SELECT c.continent,
       COUNT(DISTINCT m.id) AS movies,
       ROUND(AVG(m.runtime_min)) AS avg_runtime
FROM movies m
JOIN countries c ON c.code = m.country_code
GROUP BY c.continent
ORDER BY movies DESC;`,
            },
            {
              title: "Erro com sugestão",
              sql: `SELECT titel, year
FROM movies
WHERE genre = 'Drama';`,
            },
          ],
        },
      },
    ],
    page: {
      back: "Todos os projetos",
      what: "O que é",
      how: "Como funciona",
      howIntro: "Uma consulta passa por cinco etapas. Cada uma é um módulo separado em src/core.",
      diagramLabel: "Pipeline: o texto SQL passa pelo lexer, parser, planner, otimizador e executor, que devolve as linhas.",
      decisions: "Decisões técnicas",
      testing: "Testes",
      limitations: "Limitações",
      links: "Links",
      console: {
        title: "Experimente",
        intro: "O próprio motor, rodando nesta página. Consulte as tabelas de exemplo movies, ratings e countries.",
        editorLabel: "Consulta SQL",
        run: "Executar",
        running: "Executando…",
        load: "Carregar o console",
        loading: "Carregando o motor…",
        tables: "Tabelas",
        row: "linha",
        rows: "linhas",
        truncated: "mostrando as primeiras",
        errors: { syntax: "Erro de sintaxe", semantic: "Erro", runtime: "Erro de execução", csv: "Erro no CSV" },
        at: "linha {line}, coluna {column}",
        empty: "A consulta não retornou linhas.",
      },
    },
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
  activity: {
    title: "Atividade",
    summary: "{n} contribuições no GitHub no último ano",
    none: "Nenhuma contribuição em {date}",
    one: "1 contribuição em {date}",
    many: "{n} contribuições em {date}",
    less: "menos",
    more: "mais",
    source: "perfil",
  },
  cv: {
    download: "Baixar currículo",
    summary: "Resumo",
    portfolio: "Portfólio",
    stack: "Tecnologias",
  },
  palette: {
    open: "Abrir paleta de comandos",
    title: "Paleta de comandos",
    placeholder: "Digite um comando…",
    empty: "Nenhum comando encontrado.",
    groups: { navigate: "Navegar", projects: "Projetos", actions: "Ações" },
    goTo: "Ir para",
    openProject: "Abrir",
    copyEmail: "Copiar e-mail",
    copied: "Copiado!",
    openLinkedin: "Abrir LinkedIn",
    openGithub: "Abrir GitHub",
    switchLanguage: "Ver em inglês",
    downloadCv: "Baixar currículo (PDF)",
    keys: { move: "navegar", run: "executar", close: "fechar" },
  },
};
