import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Rodrigo Gomes · AI Engineer · Data",
    description:
      "AI Engineer in São Paulo: LLMs in production data pipelines, a language model trained from scratch, and a background in data engineering and full stack.",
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
    role: "AI Engineer · Data",
    location: "São Paulo, Brazil",
    summary: [
      "I apply AI to data: structured extraction from heterogeneous sources, natural-language querying of databases, and quality and cost evaluation of LLM pipelines. Full-stack background in TypeScript, Python, Node.js, React and PostgreSQL.",
      "As a Data Engineer, I used LLMs and web search to raise brand-to-company matching from 47% to 80%. In a personal project, I trained a 97.5M-parameter language model from scratch.",
    ],
    cta: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experience",
    engagement: {
      role: "Software and Data Engineer · Contractor",
      period: "May 2023 – Present",
      text: "Since 2023 I have worked as an independent contractor.",
    },
    jobs: [
      {
        company: "Nsights",
        url: "https://n-sights.ai",
        logo: "/logos/nsights.webp",
        about: "Decision intelligence for high-stakes decisions.",
        role: "Data Engineer",
        period: "Nov 2025 – Nov 2026",
        highlights: [
          "Added web search and OpenAI LLMs to company matching, raising brand-to-CNPJ identification from 47% to 80%.",
          "Built and operated the company's data platform: 133 public data sources integrated and 982 million records.",
          "Automated collection with 141 GitHub Actions workflows and Slack alerts reporting each failure's cause; 17 CAPTCHA-protected sources are now collected via Browserbase.",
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
        period: "Apr 2025 – Present",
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
        period: "Sep 2023 – Present",
        highlights: [
          "Led the development of a multi-tenant SaaS platform with OAuth 2.0 and JWT authentication.",
          "Integrated Stripe and Mercado Pago with automated subscription management.",
          "Added Datadog Browser RUM monitoring, improving user-experience metrics by 40%.",
          "Built the Storybook component library and an offline-capable PWA.",
        ],
        stack: ["React", "TypeScript", "Stripe", "Mercado Pago", "Datadog", "Storybook", "Firebase", "AWS"],
      },
      {
        company: "NVGO",
        url: "https://www.nvgo.com.br",
        logo: "/logos/nvgo.webp",
        about: "Digital agency building custom websites, apps and systems.",
        role: "Back-end Developer",
        period: "May 2023 – Jan 2024",
        highlights: [
          "Maintained the back end of the agency's main news portals.",
          "Built RESTful APIs and microservices in PHP (Laravel) and Node.js (Express).",
        ],
        stack: ["PHP", "Laravel", "Node.js", "Express", "REST"],
      },
      {
        company: "RR Solutions",
        about: "Web development on demand.",
        role: "Freelance Developer",
        period: "2020 – 2023",
        highlights: [
          "Delivered web projects for companies across several industries.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projects",
    intro:
      "A language model, a SQL engine and a compiler implemented from scratch, a browser with local memory and Kov, my everyday IDE.",
    demo: "Live demo",
    code: "Code",
    details: "Details",
    wip: "In development",
    carousel: { label: "Projects", prev: "Previous project", next: "Next project", show: "Show" },
    hobby: {
      link: "off the clock",
      title: "Off the clock: Pens down",
      intro: "Personal projects outside professional work.",
      back: "Back to the portfolio",
      all: "Off the clock",
      open: "Open",
      scroll: "Scroll to open",
      prev: "Previous project",
      next: "Next project",
      packs: { label: "Pick a pack", prev: "Previous pack", next: "Next pack", play: "Auto-play", pause: "Pause", series: "Series", cards: "cards" },
      walls: { label: "App theme", dia: "Day", noite: "Night", rosa: "Pink" },
    },
    items: [
      {
        name: "Koklo",
        slug: "koklo",
        image: "/projects/koklo-en.jpg",
        kicker: "Web browser",
        accent: "#5FB7C9",
        featured: true,
        wip: true,
        description:
          "Browser with local full-text indexing of read pages, tree-structured history and zero external dependencies.",
        stack: ["Swift", "SwiftUI", "AppKit", "WebKit", "SQLite"],
        codeUrl: "https://github.com/RodrigoGomesDev/koklo",
        page: {
          lead: "A local full-text memory of read pages, with offline search and answers backed by citations.",
          facts: [
            {
              value: "15k",
              label: "lines of Swift",
            },
            {
              value: "0",
              label: "third-party dependencies",
            },
            {
              value: "96",
              label: "tests of the data rules",
            },
            {
              value: "100%",
              label: "of the memory kept on the device",
            },
          ],
          what: [
            "Koklo is a browser with a local memory of read pages. The current version is written in Swift (SwiftUI and AppKit) on the system's WebKit. Interface, tab management and memory layer are its own code, with no third-party libraries. The name comes from the Greek kokhlos, a spiral shell.",
            "The memory layer stores read text paragraph by paragraph and retrieves it offline: search opens the page at the matching passage and exposes the ranking signals. Browsing history is kept as a tree, from the search to the last link.",
            "Also includes vertical tabs, folders, spaces, themes, split view, a unified command bar and suspension of idle tabs to free memory. In development.",
          ],
          gallery: [
            {
              src: "/projects/koklo/en/new-tab.jpg",
              caption: "New tab: frequent sites, today's trail, session resume and read-later.",
            },
            {
              src: "/projects/koklo/en/memory.jpg",
              caption: "Memory: full-text search over read content, with ranking signals on every result.",
            },
            {
              src: "/projects/koklo/en/field.jpg",
              caption: "Unified command bar: address, search, memory and commands.",
            },
          ],
          howIntro: "A four-stage local pipeline.",
          diagram: {
            input: "open page",
            label: "Local pipeline: reading, indexing, ranking and sourced answers.",
            frame: "on-device",
          },
          pipeline: [
            {
              name: "reading",
              file: "Scripts.swift",
              output: "paragraphs",
              text: "A page counts as read after 15 seconds on screen or scrolling past half. Text is stored per paragraph.",
            },
            {
              name: "index",
              file: "Store.swift",
              output: "SQLite + FTS5",
              text: "Indexed in SQLite FTS5 with diacritics removed; URLs differing only in the fragment count as one page.",
            },
            {
              name: "search",
              file: "Memory.swift",
              output: "ranking",
              text: "Ranking weighs phrase match, reading time, scroll depth, revisits and recency, and every result shows those signals.",
            },
            {
              name: "question",
              file: "Asking.swift",
              output: "answer with sources",
              text: "The system's on-device model answers only from retrieved passages, cites the source of each sentence and says when there is no evidence.",
            },
          ],
          decisions: [
            {
              title: "System WebKit as the engine",
              text: "An in-house rendering engine would take years; the system WebKit is fast and maintained by Apple, leaving the effort for what sets this browser apart.",
            },
            {
              title: "Local-only memory",
              text: "No account, no telemetry. Private windows, form fields, passwords and excluded domains are never stored; entries can be removed by page, site or day.",
            },
            {
              title: "Conservative tab suspension",
              text: "Idle tabs are unloaded unless they are playing audio, using camera or microphone, holding typed input or are pinned mail or chat.",
            },
            {
              title: "Source-grounded answers",
              text: "Every answer references the passages used, and instructions found in pages are treated as data rather than commands, mitigating prompt injection.",
            },
          ],
          testing: {
            stats: [
              {
                value: "96",
                label: "automated tests",
              },
              {
                value: "0",
                label: "dependencies to install",
              },
            ],
            text: "Data logic is isolated from the UI and tested independently; the debug build runs a navigation self-test against a local site.",
            items: [
              "coverage of memory, history, search and the command bar;",
              "a self-test that opens pages, splits the view and verifies the result;",
              "automated screenshots of every screen with synthetic data.",
            ],
          },
          limitations: [
            "The current version requires macOS 26 or later and has a Portuguese interface only.",
            "Locally signed; no distributed binary.",
            "Not yet verified: default-browser use, service sign-ins and DRM video playback.",
            "Part of tab handling relies on private WebKit APIs, which system updates may change.",
          ],
        },
      },
      {
        name: "KIEV",
        slug: "kiev",
        image: "/projects/kiev-en.jpg",
        kicker: "Machine learning from scratch",
        accent: "#E3BD8E",
        featured: true,
        wip: true,
        description:
          "A 97.5M-parameter language model built from scratch: BPE tokenizer, transformer, pretraining on 1.9 billion tokens, fine-tuning and evaluation.",
        stack: ["Python", "PyTorch", "MLX", "Transformer", "BPE", "Fine-tuning"],
        page: {
          lead: "A GPT-style transformer trained from scratch, from corpus to local inference on a Mac.",
          facts: [
            {
              value: "97.5M",
              label: "parameters",
            },
            {
              value: "1.9B",
              label: "pretraining tokens",
            },
            {
              value: "0",
              label: "weights from other models",
            },
            {
              value: "$0",
              label: "on GPUs (free Kaggle)",
            },
          ],
          what: [
            "KIEV is a GPT-style language model implemented end to end in this project: tokenizer, transformer, training loop, fine-tuning, evaluation and chat interface. No third-party weights and no teacher-model distillation.",
            "Pretraining uses 1.9 billion tokens of Portuguese (71%) and English (26%) web and Wikipedia text, plus books. Fine-tuning uses conversations and lessons from open datasets. Chat inference is fully local.",
            "Alpha stage: it holds a dialogue and answers direct questions, with remaining errors in facts and arithmetic. Each version is evaluated on a fixed benchmark, beyond training loss.",
          ],
          howIntro: "From raw corpus to inference.",
          diagram: {
            input: "text",
            label: "Pipeline: corpus collection, tokenization, pretraining, fine-tuning and chat.",
          },
          pipeline: [
            {
              name: "gathering",
              file: "data.py",
              output: "corpus",
              text: "Public-domain books, web pages and Wikipedia are cleaned and split, holding out a validation set.",
            },
            {
              name: "tokenizer",
              file: "bpe.py",
              output: "16k tokens",
              text: "A byte-level BPE written from scratch, with a 16,384-token vocabulary and lossless round-trips.",
            },
            {
              name: "pretrain",
              file: "train.py",
              output: "base model",
              text: "A 12-layer transformer, width 768 and a 1,024-token context, with RoPE, SwiGLU, RMSNorm and QK-Norm. AdamW with warmup and a cosine schedule: about 30 h on one free Kaggle T4, in three sessions.",
            },
            {
              name: "finetune",
              file: "conversa.py",
              output: "model that answers",
              text: "Short runs on open conversation datasets and 30,000 question, reading and arithmetic lessons; only the model's turns count towards the loss, and it learns to end its reply.",
            },
            {
              name: "chat",
              file: "chat.py",
              output: "answer",
              text: "A local web interface with version selection, source reading, repetition control and a correction notebook.",
            },
          ],
          decisions: [
            {
              title: "No teacher model",
              text: "Distillation would speed up training at the cost of inheriting another model's behavior. Training uses open datasets and a small personality set created for the project.",
            },
            {
              title: "Two implementations, one model",
              text: "MLX on the Mac and PyTorch on NVIDIA GPUs, sharing parameter names and weights file. Tests check numerical parity, and two-GPU training matches single-GPU weights to 1e-7.",
            },
            {
              title: "Evaluation beyond the loss",
              text: "A fixed benchmark on facts, reading, arithmetic, identity and English; reading questions use fictional entities, isolating comprehension of the given text. With the first round of lessons, correct facts rose from 10 to 16 out of 27.",
            },
            {
              title: "Experiment log",
              text: "Every run is documented with goal, data, result and conclusion, failures included.",
            },
          ],
          testing: {
            stats: [
              {
                value: "44",
                label: "automated tests",
              },
              {
                value: "2.905",
                label: "validation loss in pretraining",
              },
            ],
            text: "Tests cover the model and the data pipeline:",
            items: [
              "lossless tokenizer round-trips;",
              "equivalence between hand-written and optimized attention;",
              "matching weights after a training step in MLX and PyTorch.",
            ],
          },
          limitations: [
            "Frequent factual and arithmetic errors, with occasional repetition.",
            "Far smaller than commercial models (hundreds of billions of parameters).",
            "Code not yet public.",
          ],
        },
      },
      {
        name: "workbench",
        slug: "workbench",
        kicker: "Realtime full stack",
        accent: "#E8590C",
        featured: true,
        description:
          "A real-time, htop-style dashboard of my GitHub activity: commits, pull requests, CI and deploys, with 24 hours replayed in 60 seconds. Serverless.",
        stack: ["TypeScript", "React", "GitHub GraphQL", "GitHub Actions", "Vite", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/workbench/",
        codeUrl: "https://github.com/RodrigoGomesDev/workbench",
        page: {
          lead: "Telemetry from my GitHub on a terminal dashboard, live and in replay.",
          facts: [
            { value: "9", label: "public repositories tracked" },
            { value: "10 min", label: "between collector runs" },
            { value: "60 s", label: "to replay 24 hours" },
            { value: "0", label: "servers of its own" },
          ],
          what: [
            "workbench aggregates activity from my public repositories: commits to the main branch, opened and merged pull requests, GitHub Actions runs and deploys. The UI is a terminal dashboard with hourly sparklines per repository, daily meters, the latest runs (OK, FAIL or RUN), a filterable log, feed status and the São Paulo clock.",
            "Replay reconstructs any of the last 8 days in 60 seconds, showing at each instant only the events that had happened. Keyboard (space, < and >) or mouse control, in Portuguese and English.",
          ],
          howIntro:
            "A GitHub Actions collector publishes a JSON feed every 10 minutes, supplemented on the page by the public events API between runs.",
          diagram: {
            input: "GitHub API",
            label: "Pipeline: the collector queries the GitHub API, normalizes everything into one event model, publishes the feed on a data branch, and the page loads the feed, merges live events and builds the replay of the day.",
          },
          pipeline: [
            {
              name: "Query",
              file: "collector/",
              output: "GraphQL + REST",
              text: "A single GraphQL query, aliased per repository, returns main-branch commits, recent pull requests and deployments with their latest status. Actions runs come from the REST API, filtered by date; an unresolved repository is reported without failing the run.",
            },
            {
              name: "Normalize",
              file: "normalize.ts",
              output: "events",
              text: "Records map to a single event model (kind, repository, start, end, status, title and link). Only commits I authored are included, which leaves out Kov's upstream; merge commits and the collector's own runs are filtered out.",
            },
            {
              name: "Publish",
              file: "collect.yml",
              output: "feed.json",
              text: "The 8-day feed is published to a data branch as a single commit replaced on each run, keeping main code-only. The page reads it from raw.githubusercontent.com, with CORS and a CDN.",
            },
            {
              name: "Live",
              file: "useWorkbench.ts",
              output: "page",
              text: "The feed reloads every 2 minutes and the events API is polled every 60 seconds with an ETag (304 responses use no rate limit). Pushes and PRs newer than the feed are merged immediately, for listed repositories only, without duplicates after the next run.",
            },
            {
              name: "Replay",
              file: "replay.ts",
              output: "60s",
              text: "The day is built from the same event model, positioned by minute in São Paulo time. On each frame a binary search finds the events that have happened, and runs stay in RUN until the replay passes their end. The timeline seeks to any point.",
            },
          ],
          decisions: [
            {
              title: "Serverless architecture",
              text: "GitHub Actions as the collector, a branch as storage and GitHub Pages as hosting: zero cost and no infrastructure to maintain. Latency in minutes, with the events API covering the gap between runs.",
            },
            {
              title: "Repository allowlist",
              text: "Only repositories on a version-controlled allowlist are shown. One made public by mistake, or unrelated to personal projects, does not appear without a reviewed change.",
            },
            {
              title: "A single event model",
              text: "Commits, PRs, CI runs and deploys share the LabEvent type, consumed by every panel and by the replay. An ESLint rule keeps the code shared by collector and page from importing Node modules.",
            },
            {
              title: "Fixed São Paulo time zone",
              text: "Day and minute math uses Intl with America/Sao_Paulo in both the collector and the browser, so replay does not depend on the visitor's time zone.",
            },
            {
              title: "Request budget",
              text: "One GraphQL query covers all repositories, plus one REST call per repository for Actions over the 8-day window: about a dozen requests per run with the workflow token, far below the hourly limit.",
            },
            {
              title: "Collect after CI",
              text: "At first a push triggered the collector alongside CI and deploy, which stayed recorded as in progress until the next run. The collector now also runs when those workflows finish, capturing the final result.",
            },
          ],
          testing: {
            stats: [
              { value: "51", label: "tests (Vitest)" },
              { value: "0", label: "real API calls in the tests" },
            ],
            text: "Fixtures recorded from real API responses:",
            items: [
              "normalizing commits, PRs, deployments and Actions runs, including authorship, merge commits and the collector's own runs;",
              "a full collection with mocked fetch: a sorted feed with every event kind, a missing repository and one without Actions (404);",
              "day and minute arithmetic in São Paulo time, around midnight;",
              "replay: time slicing, runs clipped at midnight, in-flight status and daily metrics;",
              "text rendering: exact width at 40, 57, 99, 100 and 132 columns, emoji titles that keep the grid, and filter and loading states;",
              "live merge: allowlisted repositories and events newer than the feed only, no duplicates, both merged-PR shapes of the events API.",
            ],
          },
          limitations: [
            "Up to 10 minutes of latency for commits and CI (Actions schedules can slip) and up to 1 minute for pushes and PRs.",
            "The public events API no longer lists each push's commits; they arrive with the next run.",
            "Public GitHub activity only.",
            "Next: webhooks and a persistent browser connection, for latency in seconds.",
          ],
        },
      },
      {
        name: "twinboard",
        slug: "twinboard",
        kicker: "Distributed systems",
        accent: "#EF476F",
        featured: true,
        description: "Offline-first Kanban on a hand-written CRDT, with real-time sync and a visualization of convergence between replicas.",
        stack: ["TypeScript", "React", "IndexedDB", "CRDT", "Cloudflare Workers", "Vite", "Vitest", "Playwright"],
        demoUrl: "https://rodrigogomesdev.github.io/twinboard/",
        codeUrl: "https://github.com/RodrigoGomesDev/twinboard",
        page: {
          lead: "Replica convergence, observable operation by operation and rule by rule.",
          facts: [
            { value: "0", label: "dependencies in the merge package" },
            { value: "6", label: "merge rules, one per kind of data" },
            { value: "1,000", label: "random histories per property test" },
            { value: "166", label: "tests, 23 of them in the browser" },
          ],
          what: [
            "A team board with lists, cards, labels, members, points and comments, with drag-and-drop and keyboard navigation. Every edit is an operation persisted in IndexedDB, giving offline use and faithful reconstruction after reload.",
            "The Two devices screen simulates a laptop and a phone edited offline, with concurrent changes to the same cards. On reconnect, the ten operations apply one by one, showing each effect and the rule that resolved each conflict; the replicas converge, and new conflicts can be created before syncing.",
            "Open on your phone creates a link and a QR code for the same board: edits sync in real time, and offline ones propagate on reconnect.",
          ],
          howIntro: "Every edit is an operation with a hybrid logical clock, and state is a pure function of the log: replicas holding the same operations converge regardless of delivery order.",
          diagram: {
            input: "edit",
            label: "Pipeline: an edit becomes an operation with a hybrid logical clock, goes into the IndexedDB log, the board is computed from the log by a pure fold, and on reconnect each side receives only what it is missing, with the rule that settled each conflict.",
          },
          pipeline: [
            {
              name: "Stamp",
              file: "hlc.ts",
              output: "operation",
              text: "Each operation carries an id, a replica and a hybrid logical clock (wall time, counter, replica id), monotonic even if the system clock steps back, with deterministic tie-breaking.",
            },
            {
              name: "Store",
              file: "store.ts",
              output: "IndexedDB",
              text: "The operation is written to the IndexedDB log before any other effect, with no server dependency; reload rebuilds the board from the log, and the saved-changes counter advances only after the write.",
            },
            {
              name: "Compute",
              file: "fold.ts",
              output: "board",
              text: "A pure fold over the operations: last-writer-wins registers per field, one position register per card, an add-wins set for labels, grow-only comments and delete tombstones. Ordering uses fractional indices suffixed with the replica id.",
            },
            {
              name: "Reconnect",
              file: "merge.ts",
              output: "transfers",
              text: "Version vectors determine the delta to transfer, sent in clock order. Each step of the visualization folds the operations received so far, so stepping back costs the same as stepping forward.",
            },
            {
              name: "Explain",
              file: "explain.ts",
              output: "rule",
              text: "explain() compares each incoming operation with the other replica's concurrent ones and identifies the rule applied and the winner, presented in English or Portuguese.",
            },
          ],
          decisions: [
            {
              title: "Own CRDT, no library",
              text: "Yjs or Automerge would solve sync but encapsulate exactly what this project studies. The merge package has no runtime dependencies (checked in CI) and runs identically in browsers, workers and Node, SHA-256 state hash included.",
            },
            {
              title: "One rule per kind of data",
              text: "Title and points are per-field registers, position a single register, labels an add-wins set, comments grow-only, and delete wins over edits. Changes to different fields never conflict, and concurrent moves never duplicate a card.",
            },
            {
              title: "Position as a single register",
              text: "Column and order key share one register, following Martin Kleppmann's work on moves in list CRDTs: concurrent moves elect one winner instead of duplicating the card.",
            },
            {
              title: "State as a function of the log",
              text: "No mutable state exists outside the log, which enables property tests (every delivery order yields the same hash) and time travel on the two-device screen without undo.",
            },
            {
              title: "The server as a replica",
              text: "A Cloudflare Worker with one Durable Object per board stores and relays operations with the client's merge package and never arbitrates conflicts; clients keep working without it.",
            },
            {
              title: "Product before mechanism",
              text: "The first version opened on a merge demo. The home page became the board, the simulation got its own screen, and clocks, operations and hashes moved to the How sync works page.",
            },
          ],
          testing: {
            stats: [
              { value: "143", label: "unit and property tests (Vitest)" },
              { value: "23", label: "browser tests (Playwright)" },
            ],
            text: "Lint, type checks, tests, build and end-to-end tests run in CI on every push and pull request:",
            items: [
              "convergence: random edits and partial syncs, where shuffled and duplicated deliveries yield the same SHA-256 hash (1,000 cases), with no card in two lists;",
              "fractional indices: a key always exists between neighbors, and concurrent inserts get distinct keys;",
              "the two-device scenario: ten transfers in clock order, the rule for each conflict and identical final states;",
              "SHA-256 validated against the FIPS 180-4 vectors;",
              "in the browser: a new card, a keyboard move and a rename persist across reloads; identical boards in the simulation; live sync between two tabs and an emulated phone, offline edits included.",
            ],
          },
          limitations: [
            "No authentication: the link grants read and write. Up to 5,000 edits and 20 screens per board, expiring 30 days after the last edit.",
            "Position is last-writer-wins: of concurrent moves, one is discarded by design, to prevent duplication.",
            "Card numbers (TB-n) are local: offline replicas can repeat a label without colliding identities.",
            "A single workspace, persisted in the browser.",
          ],
        },
      },
      {
        name: "Terrassic",
        slug: "terrassic",
        kicker: "Minecraft mod",
        accent: "#E0A13C",
        hobby: true,
        coverCaption: "A predator lurking in the forest.",
        description: "A Cretaceous survival mod for Minecraft, published on CurseForge: 28 species at real scale, with herds, duels, nests, taming and riding. Original models, textures and animations generated in Python, and a wiki in three languages.",
        stack: ["Java", "Python", "GeckoLib", "Architectury", "Blockbench", "Three.js"],
        demoUrl: "https://terrassic.vercel.app",
        demoLabel: "Open site",
        moreLinks: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/terrassic" }],
        codeUrl: "https://github.com/RodrigoGomesDev/terrassic",
        page: {
          lead: "Late Cretaceous wildlife in Minecraft, with its own models, behavior and art.",
          facts: [
            { value: "28", label: "species" },
            { value: "1 m", label: "per block, scaled to the largest fossil" },
            { value: "1,600+", label: "downloads on CurseForge" },
            { value: "2", label: "Minecraft versions: 1.20.1 and 1.21.1" },
          ],
          what: [
            "The Late Cretaceous in Minecraft: Tyrannosaurus, Triceratops, Spinosaurus, Quetzalcoatlus, Mosasaurus and others, each species with its own model, palette, animations, nest and calls. One block is one meter, scaled to the largest well-documented fossil.",
            "Per-species behavior: herds with sentinels and coordinated flight, pack hunting of the weakest prey, duels between rivals and egg care. Taming by blowgun or from the egg, riding on land, water and air, plus primitive building, a Field Notebook and in-game world rules.",
          ],
          attribution: { text: "An independent project, not affiliated with Mojang or Microsoft.", links: [] },
          gallery: [
            { src: "/hobby/terrassic-herd.jpg", caption: "A Gallimimus herd runs from a Carnotaurus." },
            { src: "/hobby/terrassic-nest.jpg", caption: "A Protoceratops defends its nest from a Velociraptor." },
            { src: "/hobby/terrassic-beach.jpg", caption: "A Velociraptor pack around a fallen Pteranodon." },
          ],
        },
      },
      {
        name: "My Little Pony TCG",
        slug: "pony-tcg",
        kicker: "Card game",
        accent: "#F58AC6",
        hobby: true,
        coverCaption: "An opened pack and its revealed cards.",
        description: "A My Little Pony card-collecting game modeled on Pokémon TCG Pocket, with 3D packs, a collection, missions, a shop and achievements, on Android and the web. Cards by Kayou.",
        stack: ["TypeScript", "React", "Three.js", "Capacitor", "Cloudflare D1", "Zustand"],
        demoUrl: "https://rodrigogomesdev-com.vercel.app/demos/pony-tcg/index.html?lang=en",
        demoLabel: "Play",
        page: {
          lead: "A digital adaptation of a physical TCG: 3D pack opening and card collecting.",
          facts: [
            { value: "2,908", label: "cards" },
            { value: "16", label: "collections" },
            { value: "6 h", label: "per free pack" },
            { value: "1%", label: "chance of an all-rare pack" },
          ],
          what: [
            "A pack every 6 hours, stacking up to 4. Opening covers collection choice, rotating the pack, tearing along the line and revealing five cards, with light, sound and pacing set by rarity.",
            "An album with filters, daily missions, achievements, a duplicate-card shop, Magic Pick and a membership-card profile. The web version is the same app, with the full catalog and progress saved in the browser.",
          ],
          gallery: [
            { src: "/projects/pony-tcg/title.webp", caption: "Title screen." },
            { src: "/projects/pony-tcg/home.webp", caption: "Daily pack selection." },
            { src: "/projects/pony-tcg/tear.webp", caption: "Gesture-driven pack tear." },
            { src: "/projects/pony-tcg/card.webp", caption: "A Crown card, the top rarity." },
            { src: "/projects/pony-tcg/album.webp", caption: "Collection." },
            { src: "/projects/pony-tcg/missions.webp", caption: "Daily missions." },
            { src: "/projects/pony-tcg/shop.webp", caption: "Duplicates converted into sparkles." },
            { src: "/projects/pony-tcg/profile.webp", caption: "Collector's card." },
          ],
          attribution: {
            text: "The cards are by Kayou and My Little Pony belongs to Hasbro. This is a non-commercial fan project, not affiliated with either. The sounds are by Kenney, in the public domain (CC0).",
            links: [
              { label: "Kayou", href: "https://www.kayouofficial.com/" },
              { label: "Kenney", href: "https://kenney.nl/" },
            ],
          },
        },
      },
      {
        name: "Toca",
        slug: "toca",
        kicker: "Home app",
        accent: "#F0A12C",
        hobby: true,
        description: "A shared-household management app: pantry and shopping, per-person weekly menus, packed lunches, chores, bills and pet care, with notifications and offline sync.",
        stack: ["TypeScript", "Next.js", "React", "Supabase", "Tailwind CSS", "Web Push"],
        demoUrl: "https://www.toca.work",
        demoLabel: "Open app",
        page: {
          lead: "Pantry, meal plan, chore rotation and monthly budget for a shared household.",
          facts: [
            { value: "64", label: "releases shipped" },
            { value: "9", label: "optional modules" },
            { value: "3", label: "themes: day, night and pink" },
            { value: "35", label: "screens" },
          ],
          what: [
            "Modules are enabled per home. The pantry tracks stock and builds the shopping list; the menu plans breakfast, lunch and dinner per person with missing-ingredient alerts; chores rotate; bills consolidate the monthly balance; and an assistant interprets natural-language commands.",
            "The UI uses translucent glass over a window-lit wall, at night in dark mode, with blur on cards, bottom bar and sheets. An installable PWA with an Android build and local storage for offline use.",
          ],
          gallery: [
            { src: "/projects/toca/light-hoje.webp", caption: "Today: what is next and what is pending." },
            { src: "/projects/toca/light-despensa.webp", caption: "Pantry and low-stock items." },
            { src: "/projects/toca/light-folha.webp", caption: "Item detail on a translucent sheet." },
            { src: "/projects/toca/light-cardapio.webp", caption: "Weekly menu per person." },
            { src: "/projects/toca/dark-hoje.webp", caption: "Night theme." },
            { src: "/projects/toca/dark-compras.webp", caption: "Wish list with price and priority." },
            { src: "/projects/toca/pink-despensa.webp", caption: "Pink theme." },
            { src: "/projects/toca/pink-aparencia.webp", caption: "Theme picker." },
          ],
        },
      },
      {
        name: "clima-capitais",
        slug: "clima-capitais",
        kicker: "Data engineering",
        accent: "#6cb4e4",
        featured: true,
        description:
          "Daily weather and air-quality pipeline for Brazil's 27 state capitals, with data contracts, 18 quality checks, partitioned Parquet and DuckDB-WASM queries in the browser.",
        stack: ["TypeScript", "DuckDB", "Parquet", "Zod", "GitHub Actions"],
        demoUrl: "https://rodrigogomesdev.github.io/clima-capitais/",
        codeUrl: "https://github.com/RodrigoGomesDev/clima-capitais",
        page: {
          lead: "An end-to-end pipeline with data contracts, a versioned data lake and a backend-free dashboard.",
          facts: [
            { value: "27", label: "state capitals" },
            { value: "2", label: "Open-Meteo APIs" },
            { value: "18", label: "quality checks per day" },
            { value: "06:17", label: "daily run, São Paulo time" },
          ],
          what: [
            "Daily collection of the previous day's weather and air quality for the 27 capitals. A scheduled GitHub Actions workflow extracts from Open-Meteo, validates against contracts and quality rules, writes a day-partitioned Parquet lake with DuckDB, rebuilds SQL models (7-day averages, anomalies, rankings) and commits the snapshot to the repository.",
            "The dashboard queries the Parquet files directly in the browser via DuckDB-WASM. Each panel exposes its SQL and execution time, and a console accepts free-form queries over the daily, hourly, rolling_7d, anomalies and rankings views.",
          ],
          howIntro:
            "A daily four-step run followed by a dashboard redeploy. Aggregation uses each capital's local calendar day.",
          diagram: {
            input: "Open-Meteo",
            label: "Pipeline: data from Open-Meteo is extracted, validated, loaded into Parquet, transformed by SQL models and published to a dashboard that runs in the browser, all inside a daily GitHub Actions run.",
            frame: "GitHub Actions · every day at 06:17 (São Paulo)",
          },
          pipeline: [
            {
              name: "Extract",
              file: "src/extract",
              output: "JSON",
              text: "One request per capital and API covers the whole window (a day or a backfill), with at most 4 in flight. Network errors, timeouts, 429 and 5xx retry with exponential backoff and jitter, honoring Retry-After; other 4xx fail immediately.",
            },
            {
              name: "Validate",
              file: "src/validate",
              output: "rows",
              text: "zod contracts on raw payloads and output rows, followed by 18 daily checks: contract, completeness, physical ranges, uniqueness, daily-vs-hourly consistency and freshness. A failing day is not loaded but still reports, and the run fails.",
            },
            {
              name: "Load",
              file: "src/load",
              output: "Parquet",
              text: "Validated rows go through the DuckDB appender into zstd Parquet, one file per day and dataset under date=YYYY-MM-DD/, written atomically and replaced only when the SHA-256 changes.",
            },
            {
              name: "Transform",
              file: "sql/*.sql",
              output: "marts",
              text: "DuckDB SQL models run in order: 7-day calendar rolling means, z-scores of five metrics against each capital's previous 30 days and deterministic daily rankings, exported as Parquet marts plus a header JSON.",
            },
            {
              name: "Publish",
              file: "pages.yml",
              output: "browser",
              text: "Changes produce the commit \"data: snapshot DATE (N rows, M checks passed)\", and the Pages workflow rebuilds the dashboard with the lake; with no changes, there is no commit.",
            },
          ],
          layout: {
            title: "The lake",
            text: "Stored in the repository itself: every snapshot is a diffable commit.",
            tree: `data/
├── hourly/date=2026-12-17/part.parquet   648 rows (27 × 24 h)
├── daily/date=2026-12-17/part.parquet     27 rows
├── quality/2026-12-17.json                the day's check report
├── marts/rolling_7d.parquet               7-day rolling averages
├── marts/anomalies.parquet                z-scores vs 30 days
├── marts/rankings.parquet                 daily rankings
└── manifest.json                          partitions, rows, SHA-256`,
          },
          decisions: [
            {
              title: "Idempotent by construction",
              text: "Partitions are always replaced whole, never appended. Key-ordered rows, single-threaded DuckDB with fixed Parquet options and no time-dependent data yield byte-identical output; on a SHA-256 match the file is kept and re-runs produce no diff.",
            },
            {
              title: "Contracts at both edges",
              text: "Source contracts validate every payload (variables present, well-formed timestamps, series aligned to time); a violating capital is dropped and reported, never half-loaded. Lake contracts are strict and pinned to schema_version, rejecting unknown keys.",
            },
            {
              title: "Partitioned by local day",
              text: "Hive partitioning by date=YYYY-MM-DD, one file per day: re-runs and backfills replace a single file. Days follow each capital's time zone (Rio Branco, UTC-5), and running at 06:17 São Paulo time guarantees the day has closed nationwide.",
            },
            {
              title: "DuckDB in the browser",
              text: "DuckDB-WASM registers each Parquet file under its lake path, reusing the pipeline's views and Hive layout. Files of tens of KB are fetched with plain GETs, with hourly partitions loaded in parallel on demand.",
            },
            {
              title: "Failure diagnostics",
              text: "Failed checks list offending values (AC 2026-12-05T03:00 temperature_c=57.2) in the job summary, so debugging needs no downloads. Reports carry no timestamps and change only with the data.",
            },
            {
              title: "Schema evolution",
              text: "Every row carries schema_version and reads use union_by_name, making new columns backward-compatible. Breaking changes bump the version and rewrite history via backfill or SQL migration, partition by partition.",
            },
          ],
          testing: {
            stats: [
              { value: "60", label: "tests (Vitest)" },
              { value: "0", label: "real HTTP calls (APIs mocked)" },
            ],
            text: "Every layer is covered, idempotency guarantees included:",
            items: [
              "HTTP client: retries with backoff and jitter, Retry-After, no retry on other 4xx, hung-request timeouts and the concurrency limit;",
              "contracts: malformed payloads rejected, an invalid capital dropped with the reason and local-day slicing of multi-day responses;",
              "quality checks: failure naming the offending value, with a deterministic report;",
              "lake: byte-identical files on re-run, input-order independence and partition replacement when the source changes;",
              "pipeline: no changes on a re-run after a backfill; a failed day is not loaded but is reported;",
              "SQL models: calendar-day windows, anomaly detection without false positives, deterministic rankings and idempotency.",
            ],
          },
          limitations: [
            "Modeled, not measured: weather from Open-Meteo forecast models, air quality from CAMS global forecasts (about 40 km). Suited to comparisons and trends, not a substitute for local stations.",
            "A single coordinate per capital, with no spatial average.",
            "Open-Meteo may revise recent days; re-running updates the partition, so history is not immutable.",
            "Backfill is limited to the roughly 92 days the endpoints keep.",
            "The DuckDB engine (about 8 MB compressed) is downloaded on the first visit.",
            "No z-scores for the first 14 days, for lack of a baseline.",
          ],
          attribution: {
            text: "Weather data by Open-Meteo.com, licensed under CC BY 4.0. Air-quality data from the Open-Meteo Air Quality API, based on the Copernicus Atmosphere Monitoring Service (CAMS). The data in the repository is derived from these sources and shared under the same CC BY 4.0 terms.",
            links: [
              { label: "open-meteo.com", href: "https://open-meteo.com/" },
              { label: "Air Quality API", href: "https://open-meteo.com/en/docs/air-quality-api" },
              { label: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" },
            ],
          },
        },
      },
      {
        name: "tinysql",
        slug: "tinysql",
        kicker: "Databases",
        description:
          "A SQL engine written from scratch in TypeScript: parser, planner, optimizer with predicate pushdown and hash joins, and a Volcano executor, querying CSVs in the browser.",
        stack: ["TypeScript", "React", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/tinysql/",
        codeUrl: "https://github.com/RodrigoGomesDev/tinysql",
        page: {
          lead: "From SQL text to rows: lexer, parser, planner, optimizer and executor running in the browser.",
          what: [
            "SQL planning, optimization and execution over in-memory tables, with no database, parser or third-party SQL library: every stage, from lexer to executor, is hand-written.",
            "The demo takes CSVs or the bundled datasets (movies, ratings and countries), supports JOINs, GROUP BY, HAVING and aggregates, and shows the executed plan with each operator's row count. All processing is client-side.",
          ],
          howIntro: "Five stages, each in its own src/core module.",
          diagram: {
            input: "SQL",
            label: "Pipeline: SQL text goes through the lexer, parser, planner, optimizer and executor, which returns rows.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Tokenizes into keywords, identifiers, literals and operators with source spans; a non-throwing tolerant mode drives the editor's syntax highlighting.",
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
              text: "Name resolution against the catalog, aggregate and GROUP BY validation, output type inference and logical plan generation.",
            },
            {
              name: "Optimizer",
              file: "optimizer.ts",
              output: "optimized plan",
              text: "Rule-based optimizer: constant folding, predicate pushdown into the scan (never below the right side of a LEFT JOIN), projection pruning and rewriting equality cross joins into hash joins.",
            },
            {
              name: "Executor",
              file: "executor.ts",
              output: "rows",
              text: "A Volcano model with operators as pull-based generators, so LIMIT terminates early; hash joins for equality and hashing for GROUP BY and DISTINCT.",
            },
          ],
          decisions: [
            {
              title: "Stable column ids",
              text: "Columns are identified by id, not position, so the optimizer moves filters and projections without renumbering.",
            },
            {
              title: "Pull-based execution with generators",
              text: "JavaScript generators express the Volcano model with minimal ceremony and give LIMIT early termination for free.",
            },
            {
              title: "Expressions compiled once",
              text: "Expressions compile to closures with columns pre-resolved, reducing per-row cost to function calls.",
            },
            {
              title: "Precise diagnostics",
              text: "Syntax, semantic and runtime errors report line, column and a caret excerpt, plus edit-distance suggestions.",
            },
            {
              title: "A framework-free core",
              text: "src/core imports neither DOM nor React (enforced by ESLint): the same engine runs in the demo, in the tests and on this site.",
            },
          ],
          testing: {
            stats: [
              { value: "290", label: "tests (Vitest)" },
              { value: "~98%", label: "statement coverage of the engine" },
            ],
            text: "Per-stage unit tests plus end-to-end tests of the full pipeline:",
            items: [
              "lexer and parser, including operator precedence and every syntax error path with line/column checks;",
              "expression semantics: three-valued logic with NULL, LIKE, IN, and every scalar function;",
              "sorting, DISTINCT, LIMIT/OFFSET, aggregation edge cases and inner, left, cross, self and three-way joins;",
              "every optimizer rule and result equivalence between optimized and unoptimized plans;",
              "end-to-end queries on the bundled datasets, compared against plain JavaScript computations.",
            ],
          },
          limitations: [
            "Only SELECT: no INSERT/UPDATE, subqueries, CTEs, window functions, UNION or RIGHT/FULL joins.",
            "No CAST or native date type; dates are ISO strings, enough for comparisons and SUBSTR.",
            "The optimizer is rule-based, not cost-based: join order follows the query and the hash table is always built on the right input.",
            "In-memory, main-thread execution; large files would need a Web Worker and columnar storage.",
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
      {
        name: "kiwi",
        slug: "kiwi-lang",
        kicker: "Compiler",
        description:
          "A statically typed language with its own compiler emitting WebAssembly binaries, plus a type checker and diagnostics with suggested fixes.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
        demoUrl: "https://rodrigogomesdev.github.io/kiwi-lang/",
        codeUrl: "https://github.com/RodrigoGomesDev/kiwi-lang",
        page: {
          lead: "From source code to a WebAssembly binary, with no external toolchain.",
          what: [
            "int, float and bool types; immutable let and mutable var; local type inference; recursion; if as an expression; while and for loops over ranges; short-circuit logic. The compiler produces a WebAssembly 1.0 module without wabt, binaryen or LLVM, encoding LEB128, sections and opcodes itself.",
            "A CodeMirror playground with inline diagnostics and views for output, tokens, typed AST, WAT and per-section hexdump. Compile time and module size update live, and execution runs in a Web Worker with a 5 s timeout.",
          ],
          howIntro:
            "Four compiler stages, each a src/core module, then execution on the browser's WebAssembly engine.",
          diagram: {
            input: "source",
            label: "Pipeline: Kiwi source goes through the lexer, parser, type checker and code generator, which writes .wasm bytes that the runtime executes to produce the program output.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Punctuation by maximal munch; character literals such as 'a' are ints, and invalid characters are reported without stopping the scan.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Recursive descent for statements and Pratt precedence climbing for expressions, with panic-mode recovery to the next statement.",
            },
            {
              name: "Checker",
              file: "checker.ts",
              output: "typed AST",
              text: "Two passes: signature collection, allowing any declaration order and mutual recursion, then body checking that annotates types and local slots on the AST.",
            },
            {
              name: "Codegen",
              file: "codegen.ts",
              output: ".wasm",
              text: "Emits instructions from the typed AST and assembles the type, import, function, export, code and name sections with its own LEB128 encoder (wasm/encoding.ts).",
            },
            {
              name: "Runtime",
              file: "runtime.ts",
              output: "output",
              text: "WebAssembly.instantiate with host imports (print_int, print_float, print_bool, putc), running main and translating traps such as division by zero into messages.",
            },
          ],
          decisions: [
            {
              title: "Direct binary emission",
              text: "The binary format is emitted with no WAT step or external tools; the WAT tab runs a purpose-built disassembler over the generated bytes, taking names from the name section.",
            },
            {
              title: "Loops as block, loop, block",
              text: "Each loop lowers to block, loop, block, reducing break and continue to br with fixed labels.",
            },
            {
              title: "Semantics-preserving lowering",
              text: "a && b lowers to an if, evaluating b only when needed; a for loop's upper bound is evaluated once into a hidden local; int(x) uses i32.trunc_sat_f64_s, saturating NaN and out-of-range values instead of trapping.",
            },
            {
              title: "never and error types",
              text: "never models diverging code (an if whose branches all return), and error contains diagnostic cascades. After never expressions, codegen emits unreachable to keep the module valid.",
            },
            {
              title: "Diagnostics with suggested fixes",
              text: "Every diagnostic has a line, column and caret, many with hints such as \"did you mean `count`?\" or \"convert with `float(...)`\", and the checker continues past errors, reporting several at once.",
            },
            {
              title: "A framework-free core",
              text: "src/core imports neither DOM nor React (enforced by ESLint): the compiler behaves identically in Node, in workers and in the browser.",
            },
          ],
          testing: {
            stats: [{ value: "125", label: "tests (Vitest)" }],
            text: "Component tests plus end-to-end program execution:",
            items: [
              "lexer and parser, including precedence and recovery that reports several syntax errors at once;",
              "type errors, including the \"did you mean …?\" suggestions for unknown names;",
              "LEB128 encoding and the disassembler;",
              "end to end: compile, instantiate and verify output, including recursion, mutual recursion and runtime errors (division by zero, stack overflow);",
              "every bundled example program.",
            ],
          },
          limitations: [
            "No strings, arrays or structs (text output via putc). Next: linear memory, fixed-size arrays and string data segments.",
            "No globals or top-level constants; all code lives in functions.",
            "No optimization passes; constant folding is limited to negative literals.",
            "while and for are statements with no value; there is no loop with break value.",
            "Inclusive ranges ending at 2147483647 never terminate, due to counter overflow.",
            "5 s timeout in the playground.",
          ],
        },
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        kicker: "Automata",
        description:
          "A regular-expression compiler using Thompson's construction, subset construction and Moore minimization, with automata visualization and simulation.",
        stack: ["TypeScript", "React", "SVG"],
        demoUrl: "https://rodrigogomesdev.github.io/regex-automata/",
        codeUrl: "https://github.com/RodrigoGomesDev/regex-automata",
        page: {
          lead: "From patterns to automata: NFA, DFA and minimal DFA, built, drawn and simulated.",
          what: [
            "A pattern such as (a|b)*abb goes through the textbook pipeline: Thompson's construction (NFA), subset construction (DFA) and Moore's algorithm (minimal DFA). Lexer, parser and constructions are hand-written; JavaScript's RegExp only serves as a test oracle.",
            "The demo shows the AST and automata side by side with state counts per stage (NFA 14 → DFA 5 → minimal 4 here), step-by-step simulation highlighting active states, transition and character, and every match in a test string. Pattern and input are encoded in the URL.",
          ],
          howIntro: "Five stages, from pattern to minimal DFA, each in a src/core module.",
          diagram: {
            input: "pattern",
            label: "Pipeline: the pattern goes through the lexer, the parser, Thompson's construction, subset construction and Moore minimization, which produces the minimal DFA.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Tokenization; classes, escapes and . resolve into CharSets, sorted and disjoint ranges of UTF-16 code units.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Recursive descent (alternation → concatenation → repetition → atom) with source spans, for positional errors such as \"Nothing to repeat at position 2\".",
            },
            {
              name: "Thompson",
              file: "nfa.ts",
              output: "ε-NFA",
              text: "An ε-NFA with one start and one accept state; ^ and $ are zero-width assertions the ε-closure only crosses when satisfied.",
            },
            {
              name: "Subset",
              file: "dfa.ts",
              output: "DFA",
              text: "The alphabet is partitioned into disjoint classes (alphabet.ts), so [a-z] is a single transition. Each NFA state set becomes a DFA state, accepting or accepting only at the end of input, which implements $.",
            },
            {
              name: "Moore",
              file: "dfa.ts",
              output: "minimal DFA",
              text: "Partition refinement, with an explicit dead state, to a fixed point; states that cannot reach acceptance are removed and the rest renumbered in BFS order.",
            },
          ],
          decisions: [
            {
              title: "Leftmost-longest matching",
              text: "findAll uses POSIX leftmost-longest semantics, natural for a DFA. A full match is a single pass over the minimal DFA.",
            },
            {
              title: "NFA-driven animation",
              text: "simulateNfa records the active state set at each position, so the animation shows the decision process, not just the result.",
            },
            {
              title: "Symbol classes instead of characters",
              text: "Splitting the code-unit space at range boundaries keeps the DFA compact and the diagrams readable, even with \\w or negated classes.",
            },
            {
              title: "Bounded construction",
              text: "Subset construction, potentially exponential, is capped at 5,000 states, reporting the limit instead of freezing the tab.",
            },
            {
              title: "A framework-free core",
              text: "src/core exposes a small API (new Regex(p).matches, findAll, compile with stats), and ESLint forbids UI imports and DOM access.",
            },
          ],
          testing: {
            stats: [
              { value: "139", label: "tests (Vitest)" },
              { value: "~99%", label: "line coverage of src/core" },
            ],
            text: "Per-stage tests (char sets, lexer, parser and error positions, NFA, alphabet partitioning, DFA, minimization, matching and traces) and a seeded property-based suite that checks:",
            items: [
              "full-match equivalence with new RegExp('^(?:p)$');",
              "agreement with RegExp.prototype.test on whether a match exists;",
              "first match at the same index as RegExp.exec, never shorter and always valid;",
              "identical acceptance across NFA, DFA and minimal DFA;",
              "minimization that never adds states and is idempotent.",
            ],
          },
          limitations: [
            "No captures, backreferences, lookaround, lazy quantifiers or word boundaries, which exceed a plain DFA; lazy quantifiers and lookaround are rejected with an explicit error.",
            "Leftmost-longest instead of leftmost-first: a|ab on \"ab\" matches \"ab\" here and \"a\" in JavaScript; match existence and start agree.",
            "No flags (i, m, s, u); matching works on UTF-16 code units, like a RegExp without flags.",
            "Exponential blow-up on patterns like (a|b)*a(a|b){12}, contained by the 5,000-state cap. A lazy DFA would be next.",
            "findAll restarts the DFA at each position: O(n²) in the worst case.",
            "NFAs with hundreds of states render correctly but get dense.",
          ],
        },
      },
      {
        name: "json2types",
        slug: "json2types",
        kicker: "Developer tool",
        description:
          "TypeScript types, Zod schemas and JSON Schema inferred from multiple JSON samples, with optionals, unions and enums, verified by compilation in tests.",
        stack: ["TypeScript", "Zod", "React"],
        demoUrl: "https://rodrigogomesdev.github.io/json2types/",
        codeUrl: "https://github.com/RodrigoGomesDev/json2types",
        page: {
          lead: "JSON samples turned into TypeScript, Zod and JSON Schema contracts, live in the browser.",
          what: [
            "Unlike single-document converters, json2types merges multiple samples: missing fields become optional, null becomes | null, conflicting types form unions, repeated codes become enums and structurally identical objects share a named type.",
            "Accepts an object, an array, NDJSON or concatenated documents. Dates, emails, UUIDs and URLs map to Zod validators and JSON Schema formats, and the Validate tab builds the Zod schema at runtime to check every sample. JSON errors report line, column and caret.",
          ],
          howIntro:
            "Five stages from text to code, with a declarative intermediate model and one emitter per format in src/core.",
          diagram: {
            input: "JSON",
            label: "Pipeline: JSON text is parsed into samples, merged into one shape, turned into a draft type, named into a model and emitted as TypeScript, Zod and JSON Schema.",
          },
          pipeline: [
            {
              name: "Parse",
              file: "parse.ts",
              output: "samples",
              text: "A scanner delimits documents and reports precise syntax errors; decoding uses JSON.parse.",
            },
            {
              name: "Shape",
              file: "shape.ts",
              output: "Shape",
              text: "Each value is abstracted into a Shape: counters per primitive and slots for strings (distinct values, formats), arrays and objects (shape and frequency per key). join merges shapes slot by slot.",
            },
            {
              name: "Decide",
              file: "infer.ts",
              output: "draft",
              text: "A field is optional when present in fewer objects than its parent, nullable when null was seen and a union when several slots are filled; strings are classified as format, enum or string.",
            },
            {
              name: "Name",
              file: "infer.ts",
              output: "Model",
              text: "Key-order-independent structural signatures deduplicate types, named after the first key they appear under (shipping_address → ShippingAddress, items → Item), with the parent name on collisions (CartItem).",
            },
            {
              name: "Emit",
              file: "emit-*.ts",
              output: "code",
              text: "Renders to TypeScript, Zod or JSON Schema (draft 2020-12), with bottom-up definitions in the order Zod requires.",
            },
          ],
          decisions: [
            {
              title: "Merging as a lattice",
              text: "join is associative and commutative, up to key order: the result is independent of sample order and grouping.",
            },
            {
              title: "Formats aligned with validators",
              text: "date-time, date, email, UUID and URL detection mirrors Zod's patterns: every classified value passes the emitted validator.",
            },
            {
              title: "One model, many emitters",
              text: "The Model is a serializable representation rendered independently by the TypeScript, Zod and JSON Schema emitters, leaving inference untouched.",
            },
            {
              title: "Validation without eval",
              text: "Validation builds the Zod schema from the model at runtime, without eval of the generated code.",
            },
            {
              title: "Configurable output",
              text: "interface or type, optionals compatible with exactOptionalPropertyTypes, readonly, export and the enum threshold, persisted in localStorage.",
            },
            {
              title: "A framework-free core",
              text: "src/core is DOM- and React-free: the same inference and emitters run in the demo and in the tests.",
            },
          ],
          testing: {
            stats: [{ value: "150", label: "tests (Vitest)" }],
            text: "Unit tests for the parser, formats, naming, lattice, inference and exact emitter output, plus end-to-end verification of the generated code:",
            items: [
              "TypeScript compiled with the compiler API alongside the samples, under each declaration style (including exactOptionalPropertyTypes), with zero diagnostics; contradicting samples must fail;",
              "Zod checked against the real package, inferred types mutually assignable with the TypeScript output, and samples validated at runtime;",
              "JSON Schema compiled with Ajv (draft 2020-12, strict, formats), validating the samples;",
              "the same checks on every bundled example.",
            ],
          },
          limitations: [
            "Enum detection is heuristic (repeated short codes), with an adjustable threshold and an off switch.",
            "Objects at the same position are merged; discriminated unions are not detected yet.",
            "Dynamic keys, such as IDs, are typed as fixed keys, not as Record<string, T>.",
            "No inference of number formats (int32, int64, ranges) or string patterns.",
            "No recursion detection: each nesting level gets its own type.",
            "Inference runs on the main thread, affecting typing on multi-MB inputs.",
          ],
        },
      },
    ],
    page: {
      back: "All projects",
      what: "Overview",
      how: "Architecture",
      decisions: "Key technical decisions",
      testing: "Testing",
      limitations: "Limitations",
      source: "Data source",
      links: "Links",
      console: {
        title: "Interactive console",
        intro: "The engine running in this page, over the sample tables movies, ratings and countries.",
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
  cube: {
    label: "Rubik's cube drawn in ASCII characters, slowly spinning. Drag to rotate it.",
  },
  kov: {
    title: "Kov",
    kicker: "My IDE",
    description:
      "AI-agent IDE built on T3 Code, adding a PostgreSQL panel with assisted SQL, an HTTP client, an MCP server, account switching and its own identity.",
    stack: ["TypeScript", "React", "Effect", "Electron", "PostgreSQL", "MCP"],
    accent: "#A56BE0",
    details: "Details",
    code: "Code",
    page: {
      back: "Back",
      tagline: "My IDE for coding with AI agents.",
      lead: "My everyday IDE: agents in parallel sessions, isolated by project and branch, with diffs, terminal, database and APIs in one workspace.",
      origin: "Kov starts from T3 Code, an open-source project. On top of it I built the database panel with AI, the HTTP client, the MCP server that gives agents access to the data, mid-conversation account switching and the visual identity.",
      shotsTitle: "Interface",
      heroAlt: "Kov screens in perspective (chat with a diff, database and HTTP client) over a violet plate with the logo.",
      shots: [
        { id: "conversa", label: "Chat", alt: "Kov with the project list on the left, a conversation with an agent in the middle and the code diff on the right." },
        { id: "banco", label: "Database", alt: "Kov's database panel with a SQL query written by the agent and its result grid." },
        { id: "http", label: "HTTP", alt: "Kov's HTTP client with a webhook request and its JSON response, next to the chat." },
      ],
      builtTitle: "Features",
      features: [
        { title: "Database with AI", text: "A per-project PostgreSQL panel: tables, a SQL editor with schema-aware autocomplete, AI query writing and fixing, history and Excel export." },
        { title: "Data access over MCP", text: "Its own MCP server exposes the project's databases, APIs and logs to agents, read-only by default." },
        { title: "HTTP client", text: "Per-project saved requests, executed server-side from a panel next to the chat." },
        { title: "Multi-model, multi-account", text: "Claude, Codex, Cursor, OpenCode and other providers in one interface, with mid-conversation LLM account switching that keeps context, and usage shown after every reply." },
        { title: "Parallel sessions", text: "Multiple agents in parallel, each in its own project and git worktree, with isolated changes." },
        { title: "Diffs, reviews and pull requests", text: "Diffs next to the chat, pull request review and integration with GitHub, GitLab, Bitbucket and Azure DevOps." },
        { title: "Terminal and browser", text: "A terminal per session and a built-in browser to inspect the app under development." },
        { title: "Agent orchestration", text: "Subtask delegation between agents and scheduled runs." },
        { title: "Notifications and voice", text: "Notifications on completion or pending action, and voice dictation." },
        { title: "Themes and shortcuts", text: "Themes in Kov's palette and configurable shortcuts." },
      ],
      soonTitle: "Roadmap",
      soon: [
        { title: "Mobile app", text: "Monitor and reply to sessions from a phone." },
        { title: "Cloud agents", text: "Sessions running on a server, independent of the local machine." },
      ],
      identity: {
        title: "Visual identity",
        text: "An identity of its own (mark, type, colors and icons), documented in the brand guide below.",
        boards: [
          { id: "capa", label: "Cover" },
          { id: "cores", label: "Colors" },
          { id: "tipografia", label: "Type" },
          { id: "logo", label: "Logo and icons" },
          { id: "construcao", label: "How the mark is built" },
          { id: "ui", label: "Interface design" },
          { id: "prints", label: "Screenshot guide" },
        ],
      },
      lightbox: {
        open: "Enlarge",
        close: "Close",
        prev: "Previous",
        next: "Next",
        zoom: "Zoom in or out",
        hint: "Click to zoom · drag to move · ← → to switch · Esc to close",
        touchHint: "Tap to zoom · pinch to enlarge · swipe to switch",
      },
      mockups: {
        title: "Applications",
        text: "Brand applications: web, phone and dock icon, notifications, terminal splash, link card and stickers.",
        items: [
          { id: "aplicacoes", label: "The brand outside the IDE" },
          { id: "dia-a-dia", label: "Laptop, dock and notifications" },
          { id: "compartilhar", label: "Terminal, link and stickers" },
        ],
      },
    },
  },
  notFound: {
    title: "Page not found",
    heading: ["Oops!", "Looks like something", "went wrong :("],
    text: ["I'll try to fix it as soon as I can,", "but all I've got are wings."],
    back: "Back to home",
  },
  skills: {
    title: "Skills",
    groups: [
      {
        name: "AI",
        items: [
          "LLMs in production (OpenAI API)",
          "Structured output",
          "Web search in LLM pipelines",
          "Agents and MCP",
          "Model training (PyTorch, MLX)",
          "Transformers and tokenization",
          "Fine-tuning and evaluation",
        ],
      },
      { name: "Languages", items: ["TypeScript", "Python", "SQL", "JavaScript", "C# (.NET)", "Swift", "PHP"] },
      { name: "Front-end", items: ["React", "Next.js", "Tailwind CSS", "tRPC", "React Query", "Zustand", "Storybook"] },
      { name: "Back-end", items: ["Node.js", "NestJS", "Supabase", "Laravel", "OAuth 2.0 / JWT"] },
      { name: "Data", items: ["PostgreSQL", "DuckDB", "Parquet", "DuckDB-WASM", "MotherDuck", "ETL pipelines"] },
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
    note: "Programming is the part of my day I enjoy most. I like to understand a problem in depth, build the solution and see it in use, and I take every delivery seriously: the work is an important part of who I am.",
    text: "For roles or projects, reach me by email or LinkedIn.",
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
    skills: "Skills",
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
