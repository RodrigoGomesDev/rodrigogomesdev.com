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
    items: [
      {
        name: "tinysql",
        slug: "tinysql",
        description:
          "A SQL engine written from scratch: lexer, parser, planner, optimizer (predicate pushdown, hash joins) and executor. Load a CSV and query it with JOINs, GROUP BY and aggregates.",
        stack: ["TypeScript", "React", "Vitest"],
      },
      {
        name: "kiwi",
        slug: "kiwi-lang",
        description:
          "A small statically typed language that compiles to WebAssembly. The compiler emits the .wasm binary byte by byte, with a type checker and error messages that suggest fixes.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        description:
          "Compiles regular expressions into a Thompson NFA, a DFA and a minimal DFA, then animates the automaton matching the input step by step.",
        stack: ["TypeScript", "React", "SVG"],
      },
      {
        name: "json2types",
        slug: "json2types",
        description:
          "Paste JSON and get TypeScript types and Zod schemas, with inference for optional fields, unions and nested objects.",
        stack: ["TypeScript", "Zod", "React"],
      },
    ],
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
};
