import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Rodrigo Gomes · Data Engineer and Full Stack Developer",
    description:
      "Data Engineer and Full Stack Developer in São Paulo, Brazil. Data platforms, ETL pipelines and web applications with TypeScript, React, Next.js, Node.js and PostgreSQL.",
  },
  nav: {
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
  },
  switchLanguage: { label: "Português", href: "/pt" },
  hero: {
    role: "Data Engineer · Full Stack Developer",
    location: "São Paulo, Brazil",
    summary: [
      "I build web applications and data-driven systems, from the pipeline that collects the data to the screen that presents it.",
      "I work mostly with TypeScript, React, Next.js, Node.js and PostgreSQL, and use AI to automate parts of development and data workflows.",
    ],
    cta: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        company: "Nsights",
        url: "https://n-sights.ai",
        logo: "/logos/nsights.webp",
        about: "Decision intelligence for high-stakes decisions.",
        role: "Data Engineer",
        period: "Nov 2025 – Present",
        highlights: [
          "Build and operate the company's data platform: 133 public data sources integrated and 982 million records.",
          "Automated collection with 141 GitHub Actions workflows and Slack alerts that point to the cause of each failure; 17 CAPTCHA-protected sources are now collected with Browserbase.",
          "Added web search and OpenAI LLMs to company matching, raising brand-to-CNPJ identification from 47% to 80%.",
          "Built ETL pipelines in C# (.NET 9) and TypeScript for Brazil's federal company registry: 69 million companies with autocomplete search.",
          "Set up Kubernetes deployments on DigitalOcean with GitOps via ArgoCD, mandatory CI and 6,996 automated tests.",
        ],
        stack: ["TypeScript", "NestJS", "PostgreSQL", "DuckDB", "C# / .NET 9", "Kubernetes", "ArgoCD", "GitHub Actions", "OpenAI"],
      },
      {
        company: "Grupo Permaneo",
        url: "https://grupopermaneo.com.br",
        logo: "/logos/permaneo.svg",
        about: "Education, marketing and technology group.",
        role: "Software Developer",
        period: "Apr 2025 – May 2026",
        highlights: [
          "Built and maintained the payment pipeline integrated with Hotmart, including Single Sign-On across several platforms.",
          "Set up the infrastructure on Docker and AWS App Runner, using ECR, S3, Cognito, Lambda, API Gateway and SQS.",
          "Configured GitLab CI/CD pipelines, unit tests with coverage and Slack deploy notifications.",
        ],
        stack: ["Node.js", "PostgreSQL", "AWS", "Docker", "GitLab CI", "Jest", "Vitest"],
      },
      {
        company: "IB3 Global Solutions",
        url: "https://www.ib3global.com",
        logo: "/logos/ib3.webp",
        about: "Scientific, technical and operational solutions for complex missions.",
        role: "Software Developer",
        period: "Jan 2025 – Aug 2025",
        highlights: [
          "Designed and built real-time inventory tracking with Supabase Realtime.",
          "Implemented end-to-end type safety with tRPC and TypeScript, cutting runtime errors by 90%.",
          "Built the material-receiving flows, with form validation and role-based access control via Supabase Auth.",
        ],
        stack: ["React 19", "Next.js 15", "TypeScript", "tRPC", "Supabase", "Mantine", "Vitest", "Playwright"],
      },
      {
        company: "Groundzero",
        url: "https://www.groundzerogz.com.br",
        logo: "/logos/groundzero.webp",
        about: "Decision engineering for business owners and executives.",
        role: "Full Stack Developer",
        period: "Jan 2023 – Dec 2024",
        highlights: [
          "Led the development of a multi-tenant SaaS platform with OAuth 2.0 and JWT authentication.",
          "Integrated Stripe and Mercado Pago with automated subscription management.",
          "Added Datadog Browser RUM monitoring, improving user-experience metrics by 40%.",
          "Built the Storybook component library and an offline-capable PWA.",
        ],
        stack: ["React", "TypeScript", "Stripe", "Mercado Pago", "Datadog", "Storybook", "Firebase", "AWS"],
      },
      {
        company: "RR Solutions",
        about: "Web development on demand.",
        role: "Freelance Developer",
        period: "Jun 2020 – Dec 2023",
        highlights: [
          "Delivered web projects for companies in different industries, adapting to each team's process and deadlines.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projects",
    intro:
      "Personal projects built from scratch to understand how the tools I use every day work inside. They all run in the browser.",
    demo: "Live demo",
    code: "Code",
    details: "Details",
    items: [
      {
        name: "tinysql",
        slug: "tinysql",
        description:
          "A SQL engine written from scratch: lexer, parser, planner, optimizer (predicate pushdown, hash joins) and executor. Load a CSV and query it with JOINs, GROUP BY and aggregates.",
        stack: ["TypeScript", "React", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/tinysql/",
        codeUrl: "https://github.com/RodrigoGomesDev/tinysql",
        page: {
          lead: "A SQL engine written from scratch in TypeScript that runs entirely in the browser.",
          what: [
            "tinysql takes a SQL query, plans it, optimizes it and runs it over in-memory tables, with no database, parser or SQL library underneath. Every stage, from the lexer to the executor, is hand-written.",
            "In the demo you can drop in a CSV (or use the bundled movies, ratings and countries datasets), query it with JOINs, GROUP BY, HAVING and aggregates, and see the query plan the engine actually ran, with the number of rows each operator produced. Nothing leaves the browser.",
          ],
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Turns the query into keywords, identifiers, literals and operators, recording a source span for every token. A tolerant mode never throws; the editor uses it for syntax highlighting.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Recursive descent with one function per precedence level (OR → AND → NOT → predicates → + - || → * / % → unary → primary). It builds a typed AST.",
            },
            {
              name: "Planner",
              file: "planner.ts",
              output: "logical plan",
              text: "Resolves every name against the catalog, checks aggregate placement and GROUP BY rules, infers result types and emits a tree of logical operators.",
            },
            {
              name: "Optimizer",
              file: "optimizer.ts",
              output: "optimized plan",
              text: "Rule-based: constant folding, predicate pushdown (down into the table scan, never below the right side of a LEFT JOIN) and projection pruning. A cross join with an equality in WHERE becomes a hash join.",
            },
            {
              name: "Executor",
              file: "executor.ts",
              output: "rows",
              text: "Volcano model: every operator is a generator that pulls rows from its children on demand, so LIMIT stops upstream work early. Equality joins use a hash join; GROUP BY and DISTINCT are hash-based.",
            },
          ],
          decisions: [
            {
              title: "Stable column ids",
              text: "Each column flowing through the plan gets an id instead of a position, so the optimizer can move filters and projections around without renumbering anything.",
            },
            {
              title: "Pull-based execution with generators",
              text: "JavaScript generators make the Volcano model almost free to write, and they give early termination for LIMIT without extra code.",
            },
            {
              title: "Expressions compiled once",
              text: "Expressions are compiled into closures with column positions already resolved, so the per-row work is just function calls.",
            },
            {
              title: "Errors that point at the problem",
              text: "Syntax, semantic and runtime errors carry the line and column, an excerpt with a caret under the token, and \"did you mean …?\" suggestions based on edit distance.",
            },
            {
              title: "A framework-free core",
              text: "src/core has no DOM or React imports (an ESLint rule enforces it), so the same engine runs in the demo, in tests and embedded on this site.",
            },
          ],
          testing: {
            stats: [
              { value: "237", label: "tests (Vitest)" },
              { value: "~97%", label: "statement coverage of the engine" },
            ],
            text: "The tests cover each stage on its own and the whole pipeline end to end:",
            items: [
              "lexer and parser, including operator precedence and every syntax error path with line/column checks;",
              "expression semantics: three-valued logic with NULL, LIKE, IN, and every scalar function;",
              "sorting, DISTINCT, LIMIT/OFFSET, aggregation edge cases and inner, left, cross, self and three-way joins;",
              "each optimizer rule, plus a check that optimized and unoptimized plans return identical results;",
              "end-to-end queries on the bundled datasets compared against plain JavaScript computations.",
            ],
          },
          limitations: [
            "Only SELECT: no INSERT/UPDATE, subqueries, CTEs, window functions, UNION or RIGHT/FULL joins.",
            "No CAST and no real date type; dates are ISO strings, which is enough for comparisons and SUBSTR.",
            "The optimizer is rule-based, not cost-based: join order follows the query and the hash table is always built on the right input.",
            "Everything runs on the main thread and in memory; very large files would need a Web Worker and columnar storage.",
          ],
          examples: [
            {
              title: "Top rated movies",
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
              title: "Movies by continent",
              sql: `SELECT c.continent,
       COUNT(DISTINCT m.id) AS movies,
       ROUND(AVG(m.runtime_min)) AS avg_runtime
FROM movies m
JOIN countries c ON c.code = m.country_code
GROUP BY c.continent
ORDER BY movies DESC;`,
            },
            {
              title: "Error with a hint",
              sql: `SELECT titel, year
FROM movies
WHERE genre = 'Drama';`,
            },
          ],
        },
      },
    ],
    page: {
      back: "All projects",
      what: "What it is",
      how: "How it works",
      howIntro: "A query goes through five stages. Each one is a separate module in src/core.",
      diagramLabel: "Pipeline: SQL text goes through the lexer, parser, planner, optimizer and executor, which returns rows.",
      decisions: "Key technical decisions",
      testing: "Testing",
      limitations: "Limitations",
      links: "Links",
      console: {
        title: "Try it",
        intro: "The engine itself, running in this page. Query the sample tables movies, ratings and countries.",
        editorLabel: "SQL query",
        run: "Run",
        running: "Running…",
        load: "Load the console",
        loading: "Loading the engine…",
        tables: "Tables",
        row: "row",
        rows: "rows",
        truncated: "showing the first",
        errors: { syntax: "Syntax error", semantic: "Error", runtime: "Runtime error", csv: "CSV error" },
        at: "line {line}, column {column}",
        empty: "The query returned no rows.",
      },
    },
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Languages", items: ["TypeScript", "JavaScript", "SQL", "C# (.NET)", "PHP"] },
      { name: "Front-end", items: ["React", "Next.js", "Tailwind CSS", "tRPC", "React Query", "Zustand", "Storybook"] },
      { name: "Back-end", items: ["Node.js", "NestJS", "Supabase", "Laravel", "OAuth 2.0 / JWT"] },
      { name: "Data", items: ["PostgreSQL", "DuckDB", "MotherDuck", "ETL pipelines"] },
      { name: "Infrastructure", items: ["AWS", "Docker", "Kubernetes", "ArgoCD", "GitHub Actions", "GitLab CI", "Vercel"] },
      { name: "Testing", items: ["Jest", "Vitest", "Playwright"] },
    ],
  },
  education: {
    title: "Education",
    items: [
      { school: "Anhembi Morumbi University", course: "B.Sc. Computer Science", period: "2025 – 2029" },
      { school: "Anhembi Morumbi University", course: "B.A. Business Administration", period: "2025 – 2029" },
      { school: "FMU University Center", course: "Systems Analysis and Development", period: "2024 – 2026" },
      { school: "ETEC Carlos de Campos", course: "Graphic Design (technical course)", period: "2022 – 2023" },
    ],
    languagesTitle: "Languages",
    languages: ["Portuguese (native)", "English (intermediate)", "Spanish (intermediate)"],
  },
  contact: {
    title: "Contact",
    text: "Want to talk about a role or a project? Send me an email or a message on LinkedIn.",
  },
  footer: "Rodrigo Gomes",
  activity: {
    title: "Activity",
    summary: "{n} contributions on GitHub in the last year",
    none: "No contributions on {date}",
    one: "1 contribution on {date}",
    many: "{n} contributions on {date}",
    less: "less",
    more: "more",
    source: "profile",
  },
  cv: {
    download: "Download CV",
    summary: "Summary",
    portfolio: "Portfolio",
    stack: "Stack",
  },
  palette: {
    open: "Open command palette",
    title: "Command palette",
    placeholder: "Type a command…",
    empty: "No matching commands.",
    groups: { navigate: "Navigate", projects: "Projects", actions: "Actions" },
    goTo: "Go to",
    openProject: "Open",
    copyEmail: "Copy email",
    copied: "Copied!",
    openLinkedin: "Open LinkedIn",
    openGithub: "Open GitHub",
    switchLanguage: "View in Portuguese",
    downloadCv: "Download CV (PDF)",
    keys: { move: "move", run: "run", close: "close" },
  },
};
