export const METADATA = {
  author: "Rodrigo Gomes",
  title: "Portfolio | Rodrigo Gomes",
  description:
    "Rodrigo Gomes — Full Stack Developer from São Paulo, Brazil. React, Next.js, TypeScript and Node.js.",
  siteUrl: "https://rodrigogomesdev-com.vercel.app",
  keywords: [
    "Rodrigo Gomes",
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ].join(", "),
  language: "Portuguese",
  themeColor: "#000000",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto: rodrigogomessims@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/rodrigogomesdev/",
  },
  {
    name: "github",
    url: "https://github.com/RodrigoGomesDev",
  },
  {
    name: "youtube",
    url: "https://www.youtube.com/@rodrigogomesdev"
  }
  // {
  //   name: "instagram",
  //   url: "https://www.instagram.com/.../",
  // },
  // {
  //   name: "twitter",
  //   url: "https://x.com/...",
  // },
];

export const SKILLS = {
  languagesAndTools: [
    "html",
    "css",
    "javascript",
    "typescript",
    "sass",
    "nodejs",
    "webpack",
    "vite",
    "firebase",
    "figma",
    "tanstack-query",
  ],
  librariesAndFrameworks: [
    "react",
    "redux",
    "nextjs",
    "tailwindcss",
    "styledcomponents",
    "antdesign",
    "chakra-ui",
  ],
  databases: ["mysql", "mongodb"],
  other: ["git", "sanity-io"],
};

export const PROJECTS = [
  {
    name: "Museu do Ipiranga",
    image: "/projects/museu-ipiranga.webp",
    blurImage: "/projects/blur/museu-ipiranga-blur.webp",
    description:
      "Multilingual website concept for the Museu do Ipiranga, built as my technical school final project 🏛️",
    gradient: ["#1F3B57", "#3E6A8F"],
    url: "https://github.com/RodrigoGomesDev/TCC-museu-ipiranga",
    tech: ["react", "sass"],
  },
];

// Experience tabs, most recent first. Each company has a role, a period and a
// list of highlights; `image` (optional) is shown next to the highlights on
// desktop, otherwise a gradient card with the company name is shown.
export const WORK_CONTENTS = [
  {
    company: "N-sights AI",
    value: "nsights",
    role: "Data Engineer",
    period: "Nov 2025 – Present",
    items: [
      {
        title: "Data platform",
        description:
          "Built and operate the company's data platform: 133 public data sources integrated and 982 million records.",
      },
      {
        title: "Automated collection",
        description:
          "141 GitHub Actions workflows (125 scheduled) with Slack alerts that point to the cause of each failure. Unlocked 17 sources behind CAPTCHA and geo-blocking with Browserbase.",
      },
      {
        title: "AI-assisted matching",
        description:
          "Company reconciliation with web search and OpenAI LLMs, raising brand-to-CNPJ identification from 47% to 80%. Automated enrichment of 9.9 million CNPJs with 89.8% coverage.",
      },
      {
        title: "ETL pipelines",
        description:
          "ETL in C# (.NET 9) and TypeScript for Brazil's federal company registry: 69 million companies with full-text search and autocomplete.",
      },
      {
        title: "Infrastructure",
        description:
          "Kubernetes on DigitalOcean with GitOps via ArgoCD, promoting to production the exact image validated in staging. Moved 65 workflows to self-hosted runners; mandatory CI with 6,996 automated tests.",
      },
    ],
  },
  {
    company: "Grupo Permaneo",
    value: "permaneo",
    role: "Software Developer",
    period: "Apr 2025 – May 2026",
    items: [
      {
        title: "Payments",
        description:
          "Built and maintained a payment pipeline integrated with Hotmart, including Single Sign-On flows across multiple platforms.",
      },
      {
        title: "Cloud infrastructure",
        description:
          "Set up the project on Docker and AWS App Runner, using ECR, S3, Cognito, Lambda, API Gateway and SQS.",
      },
      {
        title: "CI/CD and quality",
        description:
          "GitLab CI pipelines for continuous delivery, unit tests with coverage and Slack deploy notifications. Advanced SQL and Node.js scripts for critical business rules and integrations.",
      },
    ],
  },
  {
    company: "IB3 Global Solutions",
    value: "ib3",
    role: "Software Developer",
    period: "Jan 2025 – Aug 2025",
    items: [
      {
        title: "Real-time inventory",
        description:
          "Designed and built real-time inventory tracking with Supabase Realtime, plus material-receiving flows with advanced form validation.",
      },
      {
        title: "End-to-end type safety",
        description:
          "tRPC and TypeScript across the stack, cutting runtime errors by 90%. Role-based access control with Supabase Auth.",
      },
      {
        title: "Performance and testing",
        description:
          "State management with React Query and Zustand; tests with Vitest and Playwright. Stack: React 19, Next.js 15, Mantine UI, Tailwind CSS.",
      },
    ],
  },
  {
    company: "Groundzero",
    value: "groundzero",
    role: "Full Stack Developer",
    period: "Jan 2023 – Dec 2024",
    image: "/experience/groundzero.jpg",
    items: [
      {
        title: "Multi-tenant SaaS",
        description:
          "Led the development of a multi-tenant SaaS platform with OAuth 2.0 and JWT authentication.",
      },
      {
        title: "Payments and subscriptions",
        description:
          "Integrated Stripe and Mercado Pago with automated subscription management.",
      },
      {
        title: "User experience",
        description:
          "Datadog Browser RUM monitoring that improved user-experience metrics by 40%, an offline-capable PWA and a QR code system for product tracking and authentication.",
      },
      {
        title: "Engineering practices",
        description:
          "Component-driven development with Storybook, ESLint/Prettier/Husky quality gates and a documented component library for onboarding.",
      },
    ],
  },
  {
    company: "RR Solutions",
    value: "rrsolutions",
    role: "Freelance Developer",
    period: "Jun 2020 – Dec 2023",
    items: [
      {
        title: "Freelance projects",
        description:
          "Delivered web projects for companies in different industries, adapting to each team's methodology, tight deadlines and demanding requirements.",
      },
    ],
  },
];

export const GTAG = "G-5HCTL2TJ5W";
