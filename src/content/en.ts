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
      "I apply AI to data: getting structured data out of messy sources, answering questions about a database in plain language, and measuring the quality and cost of LLM pipelines. My background is full stack, with TypeScript, Python, Node.js, React and PostgreSQL.",
      "As a Data Engineer, I used LLMs and web search to raise brand-to-company matching from 47% to 80%. On my own, I trained a 97.5M-parameter language model from scratch.",
    ],
    cta: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experience",
    engagement: {
      role: "Software and Data Engineer · Contractor",
      period: "May 2023 – Present",
      text: "Since 2023 I have worked as an independent contractor. Below, each client with the length of the contract.",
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
          "Automated collection with 141 GitHub Actions workflows and Slack alerts that point to the cause of each failure; 17 CAPTCHA-protected sources are now collected with Browserbase.",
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
          "Looked after the back end of the main news portals the agency serves.",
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
          "Delivered web projects for companies in different industries, adapting to each team's process and deadlines.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projects",
    intro:
      "A language model, a browser, a SQL engine and a compiler, written from scratch to understand every part. Kov is the IDE I work in every day, and the finished projects have a live demo.",
    demo: "Live demo",
    code: "Code",
    details: "Details",
    wip: "In development",
    carousel: { label: "Projects", prev: "Previous project", next: "Next project", show: "Show" },
    hobby: {
      link: "off the clock",
      title: "Off the clock: Pens down",
      intro: "Projects I make for fun, nothing to do with work.",
      back: "Back to the portfolio",
      all: "Off the clock",
      open: "Open",
      scroll: "Scroll to open",
      prev: "Previous project",
      next: "Next project",
      packs: { label: "Pick a pack", prev: "Previous pack", next: "Next pack", play: "Auto-play", pause: "Stop", series: "Series", cards: "cards" },
      walls: { label: "App theme", dia: "Day", noite: "Night", rosa: "Pink" },
    },
    items: [
      {
        name: "Koklo",
        slug: "koklo",
        image: "/projects/koklo-en.jpg",
        kicker: "Mac browser",
        accent: "#5FB7C9",
        featured: true,
        wip: true,
        description:
          "A native Mac browser that remembers what you read: it finds any sentence, even offline, and shows the way back to the page. Swift, no dependencies.",
        stack: ["Swift", "SwiftUI", "AppKit", "WebKit", "SQLite"],
        codeUrl: "https://github.com/RodrigoGomesDev/koklo",
        page: {
          lead: "A Mac browser that remembers what you read and shows the way back to it.",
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
              label: "of the memory kept on the Mac",
            },
          ],
          what: [
            "Koklo is a native Mac browser. The engine that draws pages is the WebKit that ships with macOS; everything else, from the sidebar to the memory, is written here with no third-party libraries. The name comes from the Greek kokhlos, a spiral shell.",
            "It starts from a common problem: you read something, close the tab and never find it again. Koklo keeps the text of what you read, finds any sentence offline, opens the page at that paragraph and says why it came first. It also draws the way to the current page, from the search to the last link.",
            "For daily use: tabs in a sidebar, folders, spaces, themes, split view, one field for everything and idle tabs that give the computer its memory back. The project is in development.",
          ],
          gallery: [
            {
              src: "/projects/koklo/en/new-tab.jpg",
              caption: "The new tab: most opened sites, today's way, what to pick up from yesterday and what was left for later.",
            },
            {
              src: "/projects/koklo/en/memory.jpg",
              caption: "Memory finds a sentence you have read and says why that page came first.",
            },
            {
              src: "/projects/koklo/en/field.jpg",
              caption: "One field for addresses, search, what you have read and commands.",
            },
          ],
          howIntro: "What you read goes through four steps, all on the computer.",
          diagram: {
            input: "open page",
            label: "From an open page to an answer: reading, index, search and question.",
            frame: "all on the Mac",
          },
          pipeline: [
            {
              name: "reading",
              file: "Scripts.swift",
              output: "paragraphs",
              text: "A page counts as read after 15 seconds on screen or past half of its scroll. The text is kept paragraph by paragraph.",
            },
            {
              name: "index",
              file: "Store.swift",
              output: "SQLite + FTS5",
              text: "Paragraphs go into a SQLite full-text index that ignores accents. Addresses that differ only after the # count as one page.",
            },
            {
              name: "search",
              file: "Memory.swift",
              output: "ranked pages",
              text: "Ranking weighs the whole phrase, reading time, how far you scrolled, how often you came back and how recently you read it. Each result shows those reasons.",
            },
            {
              name: "question",
              file: "Asking.swift",
              output: "answer with sources",
              text: "The model that ships with macOS answers only from passages you read and says which one each sentence came from. If it cannot find it, it says so.",
            },
          ],
          decisions: [
            {
              title: "WebKit rather than an engine of its own",
              text: "A page engine is years of work. The system's WebKit is fast and kept up to date by Apple, which leaves the effort for what makes this browser different.",
            },
            {
              title: "Memory stays on the computer",
              text: "No account and no telemetry. Private windows, form fields, passwords and excluded sites are never kept, and you can erase a page, a site or a day.",
            },
            {
              title: "Tabs that sleep carefully",
              text: "An idle tab gives its memory back, unless it is making sound, using camera or microphone, has something typed, or is pinned mail or chat.",
            },
            {
              title: "Answers without making things up",
              text: "An answer has to point to the passages it used. Orders written inside a page are treated as text, not as instructions.",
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
            text: "The data rules are kept apart from the interface and tested on their own. The debug app also tests itself, browsing a local site.",
            items: [
              "memory, path, search and the single field are covered by tests;",
              "a self-test mode that opens pages, splits the view and checks the result;",
              "a mode that takes a picture of every screen, always with made-up data.",
            ],
          },
          limitations: [
            "Mac only, macOS 26 or newer; the interface is in Portuguese.",
            "The app is signed on the machine that builds it, so there is no ready-made download.",
            "Becoming the default browser, signing in to services and protected video have not been checked.",
            "Part of the tab handling calls private WebKit functions, which a macOS update may change.",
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
          "A 97.5M-parameter language model built from scratch: tokenizer, transformer, pretraining on 1.9 billion tokens, fine-tuning and evaluation.",
        stack: ["Python", "PyTorch", "MLX", "Transformer", "BPE", "Fine-tuning"],
        page: {
          lead: "A 97.5M-parameter language model, written from scratch and trained until it could hold a conversation. It runs on my Mac, with no internet.",
          facts: [
            {
              value: "97.5M",
              label: "parameters",
            },
            {
              value: "1.9B",
              label: "tokens read in pretraining",
            },
            {
              value: "0",
              label: "weights from other models",
            },
            {
              value: "$0",
              label: "on GPUs, free on Kaggle",
            },
          ],
          what: [
            "KIEV is a GPT-style language model where every part is code from this project: the tokenizer, the transformer, the training loop, the fine-tuning, the exam and the chat. It uses no weights from another model and has no teacher model.",
            "Training has two stages. In pretraining it reads 1.9 billion tokens of web and Wikipedia text in Portuguese (71%) and English (26%), plus books, and learns to predict the next piece. Then comes fine-tuning, on conversations and lessons from open datasets written by people, so it learns to answer. The chat runs entirely on the computer.",
            "It is an alpha, still in development: it holds a conversation and answers direct questions, but still gets facts and sums wrong. Each new version is measured on a fixed exam, not only by its training loss.",
          ],
          howIntro: "From raw text to an answer in the chat.",
          diagram: {
            input: "text",
            label: "From raw text to the chat: gathering, tokenizer, pretraining, fine-tuning and chat.",
          },
          pipeline: [
            {
              name: "gathering",
              file: "data.py",
              output: "corpus",
              text: "Collects public-domain books, web pages and Wikipedia, cleans them and holds part out that the model never sees, used only to measure error.",
            },
            {
              name: "tokenizer",
              file: "bpe.py",
              output: "16k tokens",
              text: "A byte-level BPE written from scratch: it learns which pairs most often appear together and merges them. It encodes and decodes any text without losing anything.",
            },
            {
              name: "pretrain",
              file: "train.py",
              output: "base model",
              text: "A 12-layer transformer, width 768 and a 1,024-token context, with RoPE, SwiGLU and RMSNorm. Trained with AdamW on a cosine schedule: about 30 hours on a free Kaggle T4, in three sessions.",
            },
            {
              name: "finetune",
              file: "conversa.py",
              output: "model that answers",
              text: "Short training runs on open conversation datasets and 30,000 lessons of questions, reading and sums. Only KIEV's lines count towards the loss, and it learns where to stop.",
            },
            {
              name: "chat",
              file: "chat.py",
              output: "answer",
              text: "A local page with versions, source reading, a repetition brake and a notebook where you can teach it the right answer.",
            },
          ],
          decisions: [
            {
              title: "No teacher model",
              text: "Distilling another AI would be faster, but the voice and the answers would no longer be its own. It studies open datasets, plus a small personality seed written for the project.",
            },
            {
              title: "Two implementations, one model",
              text: "MLX on the Mac and PyTorch on NVIDIA cards, with the same names and the same weights file. Tests check that both produce the same numbers, and training on two cards reaches the same weights as on one, to the seventh decimal.",
            },
            {
              title: "Evaluation beyond the loss",
              text: "A fixed exam on facts, reading, sums, identity and English. The reading questions are about made-up things, so the answer is only in the text given. In the first round of lessons, correct facts went from 10 to 16 out of 27.",
            },
            {
              title: "No experiment deleted",
              text: "Each run becomes a file with its goal, data, result and conclusion, including the ones that failed.",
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
            text: "Tests cover the model's math and the path of the data:",
            items: [
              "the tokenizer encodes and decodes any text without losing anything;",
              "the hand-written attention matches the optimised version;",
              "one training step on the Mac and on NVIDIA reaches the same weights.",
            ],
          },
          limitations: [
            "It often gets facts and sums wrong and sometimes repeats itself.",
            "It is small next to commercial models, which have hundreds of billions of parameters.",
            "The code is not public yet.",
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
          "A live, htop-style dashboard of what I am building on GitHub: commits, PRs, CI and deploys, with the whole day replayed in 60 seconds. No server.",
        stack: ["TypeScript", "React", "GitHub GraphQL", "GitHub Actions", "Vite", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/workbench/",
        codeUrl: "https://github.com/RodrigoGomesDev/workbench",
        page: {
          lead: "What is being built on my GitHub right now, live, and the whole day in 60 seconds.",
          facts: [
            { value: "9", label: "public repositories tracked" },
            { value: "10 min", label: "between collector runs" },
            { value: "60 s", label: "to replay 24 hours" },
            { value: "0", label: "servers of its own" },
          ],
          what: [
            "workbench gathers what happens in my public repositories: commits landing on the main branch, pull requests opened and merged, GitHub Actions runs and deploys. The page is a terminal dashboard: a repos panel with a sparkline per hour, the day's numbers as meters, the latest runs marked OK, FAIL or RUN, and the log with filters. At the top, the feed status and the São Paulo clock.",
            "Press space and the chosen day plays in 60 seconds: the sparklines, meters and runs show only what had happened at each moment. Any of the last 8 days can be picked with < and >; today's replay stops at the current time. Everything also works with the mouse, in Portuguese and English.",
          ],
          howIntro:
            "A collector runs on GitHub Actions every 10 minutes and publishes a JSON file; the page loads it and fills the gap with the public events API until the next run.",
          diagram: {
            input: "GitHub API",
            label: "Pipeline: the collector queries the GitHub API, normalizes everything into one event model, publishes the feed on a data branch, and the page loads the feed, merges live events and builds the replay of the day.",
          },
          pipeline: [
            {
              name: "Query",
              file: "collector/",
              output: "GraphQL + REST",
              text: "One GraphQL query, with an aliased field per repository, fetches commits on the main branch, the latest pull requests and deployments with their latest status. Actions runs come from the REST API, filtered by date. A repository that does not resolve is reported and skipped without failing the run.",
            },
            {
              name: "Normalize",
              file: "normalize.ts",
              output: "events",
              text: "Everything becomes the same event model: kind, repository, start, end, status, title and link. Only commits I authored count (Kov is a fork, so upstream commits stay out), merge commits are dropped because the PR already shows them, and the collector's own runs are hidden so they do not become noise.",
            },
            {
              name: "Publish",
              file: "collect.yml",
              output: "feed.json",
              text: "The feed for the last 8 days goes to a data branch as a single commit that is replaced on every run, so the history of main stays about code. The page reads the file through raw.githubusercontent.com, which already has CORS and a CDN.",
            },
            {
              name: "Live",
              file: "useWorkbench.ts",
              output: "page",
              text: "The page reloads the feed every 2 minutes and polls GitHub's public events API every 60 seconds with an ETag, so unchanged responses (304) cost no rate limit. Pushes and PRs newer than the feed show up right away, only for listed repositories, without duplicates once the next collection arrives.",
            },
            {
              name: "Replay",
              file: "replay.ts",
              output: "60s",
              text: "The chosen day is built from the same event model, with each event placed by its minute in São Paulo time. During the animation a binary search finds how many events have happened in each frame, and a run shows RUN until the replay passes its end. The bar under the day tabs jumps to wherever you click.",
            },
          ],
          decisions: [
            {
              title: "No server in the first version",
              text: "GitHub Actions as the collector, a branch as storage and GitHub Pages as hosting: all free, with nothing to keep running. Latency is in minutes, and the events API with ETags covers the gap between runs.",
            },
            {
              title: "An explicit list of repositories",
              text: "The page only shows repositories from a fixed list in the code, never \"every public repo\". A repository made public by mistake, or one that is not a personal project, does not appear without a reviewed change.",
            },
            {
              title: "One event model for everything",
              text: "Commits, PRs, CI runs and deploys all become the same LabEvent type. The repos panel, the day's numbers, the runs, the log and the replay read the same array, and the code shared by the collector and the page cannot import anything from Node (an ESLint rule).",
            },
            {
              title: "The day is São Paulo's",
              text: "Every day and minute calculation uses Intl with America/Sao_Paulo, in the collector and in the browser, so yesterday's replay is the same in any time zone the page is opened from.",
            },
            {
              title: "Few requests per run",
              text: "One GraphQL query covers every repository at once, and Actions runs are one REST call per repository, filtered to the 8-day window. Each run makes about a dozen requests with the workflow's own token, far below the hourly limit.",
            },
            {
              title: "Collect after CI, not alongside it",
              text: "On the first day, a push started the collector at the same time as the repository's own CI and deploy, and the feed recorded them as in progress until the next run. The collector now also runs when those workflows finish, and records the real outcome.",
            },
          ],
          testing: {
            stats: [
              { value: "51", label: "tests (Vitest)" },
              { value: "0", label: "real API calls in the tests" },
            ],
            text: "The tests use real API responses recorded as fixtures:",
            items: [
              "normalizing commits, PRs, deployments and Actions runs, including authorship, merge commits and the collector's own runs;",
              "the whole collection with a mocked fetch: a sorted feed with every kind of event, a repository that does not resolve, and a repository without Actions (404);",
              "day and minute math in São Paulo time, around midnight;",
              "the replay: only the part of the day that has passed, runs clipped at midnight, the status during a run, and the day's numbers;",
              "the text screen: every line is exactly the same width at 40, 57, 99, 100 and 132 columns, titles with emoji do not break the grid, and the filter and loading states come out right;",
              "the live merge: listed repositories only, only events newer than the feed, no duplicates, and both shapes of a merged PR in the events API.",
            ],
          },
          limitations: [
            "Near real time, not instant: commits and CI runs appear within 10 minutes (GitHub Actions schedules can run late), pushes and PRs within a minute through the events API.",
            "The public events API no longer lists the commits of each push, so the live feed shows the push and the commits arrive with the next collection.",
            "Public activity only: private repositories and work outside GitHub do not appear.",
            "The next milestone replaces polling with webhooks and an open connection to the browser, for latency in seconds.",
          ],
        },
      },
      {
        name: "twinboard",
        slug: "twinboard",
        kicker: "Distributed systems",
        accent: "#EF476F",
        featured: true,
        description: "A Trello-style board that works offline, synced by a CRDT written from scratch. One screen shows two devices converging, with every conflict explained.",
        stack: ["TypeScript", "React", "IndexedDB", "CRDT", "Cloudflare Workers", "Vite", "Vitest", "Playwright"],
        demoUrl: "https://rodrigogomesdev.github.io/twinboard/",
        codeUrl: "https://github.com/RodrigoGomesDev/twinboard",
        page: {
          lead: "A board that works offline, and a screen to watch two devices reach the same board, rule by rule.",
          facts: [
            { value: "0", label: "dependencies in the merge package" },
            { value: "6", label: "merge rules, one per kind of data" },
            { value: "1,000", label: "random histories per property test" },
            { value: "166", label: "tests, 23 of them in the browser" },
          ],
          what: [
            "twinboard is a team board: lists, cards, labels, members, points and comments. You can add cards and lists, drag cards between lists or move them with the keyboard, and open a card to edit it. Every edit is an operation saved in IndexedDB, so the board works offline and comes back the same after a reload.",
            "The Two devices screen shows the same board on a laptop and a phone that went offline and were edited apart, some of it on the same cards. Bring both online and the ten changes cross one at a time: the feed says what each one did and, for every clash, which one won and why. Both end with the same board, and while they are apart you can edit either one and make your own conflicts.",
            "The Open on your phone button makes a link and a QR code for the same board. Anyone who opens the link sees and edits it live, and edits made offline reach the other screens when the connection is back.",
          ],
          howIntro: "Every edit becomes an operation with a clock, and the board on screen is a pure function of the operations a device holds: devices with the same operations show the same board, whatever order they arrived in.",
          diagram: {
            input: "edit",
            label: "Pipeline: an edit becomes an operation with a hybrid logical clock, goes into the IndexedDB log, the board is computed from the log by a pure fold, and on reconnect each side receives only what it is missing, with the rule that settled each conflict.",
          },
          pipeline: [
            {
              name: "Stamp",
              file: "hlc.ts",
              output: "operation",
              text: "Every edit becomes an operation with an id, a device and a hybrid logical clock: wall time, a counter and the device id. The clock never goes backwards, even if the system clock does, and breaks ties the same way on every device.",
            },
            {
              name: "Store",
              file: "store.ts",
              output: "IndexedDB",
              text: "The operation goes into a log in IndexedDB before anything else. Nothing waits for a server, and a reload rebuilds the board from the log. The saved-changes count only moves after the write completes.",
            },
            {
              name: "Compute",
              file: "fold.ts",
              output: "board",
              text: "State is a pure fold over the operations: field registers (last writer wins), one position register per card, labels in an add-wins set, comments in a grow-only list and delete as a tombstone. Order inside a list uses fractional keys with the device id appended.",
            },
            {
              name: "Reconnect",
              file: "merge.ts",
              output: "transfers",
              text: "Each device keeps a version vector and sends only the operations the other lacks, in clock order. Every step on screen is the fold of the operations that have arrived so far, so stepping back costs the same as stepping forward.",
            },
            {
              name: "Explain",
              file: "explain.ts",
              output: "rule",
              text: "For every arriving operation, explain() looks for the other side's operations made while apart and says which rule decided and who won. The interface turns that into plain sentences, in English and Portuguese.",
            },
          ],
          decisions: [
            {
              title: "Own CRDT, no library",
              text: "Yjs or Automerge would handle sync, but they hide exactly the part this project is about. The merge package has no runtime dependencies (checked in CI) and runs the same in a browser, a worker and Node, SHA-256 state hash included.",
            },
            {
              title: "One rule per kind of data",
              text: "Title and points are field registers, the position is a single register, labels are an add-wins set, comments only grow and delete wins over edits. Editing the title on one device and the points on the other is never a conflict, and a card moved to two lists at once is never duplicated.",
            },
            {
              title: "Position as one register",
              text: "Column and order key live in a single register, following Martin Kleppmann's paper on moving elements in list CRDTs: two concurrent moves pick one winner instead of leaving the card in two lists.",
            },
            {
              title: "State as a function of the log",
              text: "There is no mutable state outside the log. That makes the property tests possible (any delivery order must give the same hash) and lets the two-device screen step back and forth without undoing anything.",
            },
            {
              title: "The server is just one more device",
              text: "Live sync goes through a Cloudflare Worker with one Durable Object per board. It stores and forwards operations with the same merge package the browser uses and never settles a conflict, so the board keeps working if it goes down.",
            },
            {
              title: "Product first, mechanism second",
              text: "The first version opened on a technical merge demo. The home page became the board, the two devices got their own screen with plain sentences, and clocks, operations and hashes moved to the How sync works page.",
            },
          ],
          testing: {
            stats: [
              { value: "143", label: "unit and property tests (Vitest)" },
              { value: "23", label: "browser tests (Playwright)" },
            ],
            text: "CI runs lint, types, tests, the build and the browser tests on every push and pull request:",
            items: [
              "convergence: devices make random edits and partial syncs, and every shuffled, duplicated delivery must give the same SHA-256 state hash (1,000 cases); a card is never in two lists;",
              "order keys: there is always a key between two neighbours, and two devices inserting into the same gap get different keys;",
              "the two-device scenario: ten transfers in clock order, the rule for each conflict and both boards equal at the end;",
              "SHA-256 against the FIPS 180-4 test vectors;",
              "in the browser: a new card, a keyboard move and a rename survive a reload; the two devices end with identical boards; two tabs and a simulated phone follow the same board live, offline edits included.",
            ],
          },
          limitations: [
            "There are no accounts or passwords: anyone with the link to a shared board can see and edit it. Each board takes up to 5,000 edits and 20 screens, and is deleted 30 days after its last edit.",
            "A card's position is last writer wins: when two people move the same card at the same time, one move is discarded, on purpose, so the card can never be duplicated.",
            "Card numbers (TB-n) are picked locally, so two offline copies can create two cards with the same number. The cards stay distinct; only the label repeats.",
            "No accounts: one workspace, saved in the browser.",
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
        description: "A mod about surviving among dinosaurs in Minecraft, made as a hobby and published on CurseForge. 28 species at real size move in herds, duel, build nests, and can be tamed and ridden. The models, textures and animations are mine, generated by Python code. It has its own site with a wiki in three languages.",
        stack: ["Java", "Python", "GeckoLib", "Architectury", "Blockbench", "Three.js"],
        demoUrl: "https://terrassic.vercel.app",
        demoLabel: "Open site",
        moreLinks: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/terrassic" }],
        codeUrl: "https://github.com/RodrigoGomesDev/terrassic",
        page: {
          lead: "Build a camp, raise a dinosaur and survive the Cretaceous, in a Minecraft mod with its own models, behaviour and art.",
          facts: [
            { value: "28", label: "species living in the world" },
            { value: "1 m", label: "per block, from the largest known fossil" },
            { value: "1,600+", label: "downloads on CurseForge" },
            { value: "2", label: "Minecraft versions: 1.20.1 and 1.21.1" },
          ],
          what: [
            "Terrassic brings the Late Cretaceous to Minecraft: Tyrannosaurus, Triceratops, Spinosaurus, Quetzalcoatlus, Mosasaurus and others, each with its own model, colours, animations, nest and voice. Sizes follow the largest well-documented fossil of each species, with one block standing for one metre.",
            "They behave like animals. Herds keep a sentinel awake and run together, packs hunt the weakest prey, rivals duel until one backs down, and Maiasaura mothers cover their eggs with leaves. You can knock a creature out with a blowgun or raise it from the egg, feed it, saddle it, and walk, swim or fly away. Around that there is primitive building, a Field Notebook and world rules you change from inside the game.",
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
        coverCaption: "An open pack and the cards that come out of it.",
        description: "A game about opening packs and collecting My Little Pony cards, in the style of Pokémon TCG Pocket. The pack is 3D: you spin it, tear it with your finger and reveal the cards one by one. It has a collection, missions, a shop and achievements, and runs on Android and in the browser. The cards are by Kayou.",
        stack: ["TypeScript", "React", "Three.js", "Capacitor", "Cloudflare D1", "Zustand"],
        demoUrl: "https://rodrigogomesdev-com.vercel.app/demos/pony-tcg/index.html?lang=en",
        demoLabel: "Play",
        page: {
          lead: "The My Little Pony TCG only exists on paper. This is the digital game it was missing, for opening packs and collecting the cards.",
          facts: [
            { value: "2,908", label: "cards" },
            { value: "16", label: "collections" },
            { value: "6 h", label: "to earn a pack" },
            { value: "1%", label: "chance of an all-rare pack" },
          ],
          what: [
            "The game gives you a pack every 6 hours and stores up to 4. You pick a collection, spin the pack in your hand, tear it along the cut line and go through the five cards one at a time. The rarer ones change the light, the sound and the pace of the opening.",
            "Around that there is an album with filters, daily missions, achievements, a shop that takes duplicate cards, the Magic Pick and a profile drawn as a membership card. The version you can play here is the same app, with every card and progress saved in your browser.",
          ],
          gallery: [
            { src: "/projects/pony-tcg/title.webp", caption: "The title screen." },
            { src: "/projects/pony-tcg/home.webp", caption: "Choosing the pack of the day." },
            { src: "/projects/pony-tcg/tear.webp", caption: "Tearing along the line with a finger." },
            { src: "/projects/pony-tcg/card.webp", caption: "A Crown card, the rarest kind." },
            { src: "/projects/pony-tcg/album.webp", caption: "The collection." },
            { src: "/projects/pony-tcg/missions.webp", caption: "Daily missions." },
            { src: "/projects/pony-tcg/shop.webp", caption: "Duplicates become sparkles in the shop." },
            { src: "/projects/pony-tcg/profile.webp", caption: "The collector's card." },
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
        description: "An app for running a shared home: pantry and shopping list, each person's weekly menu, packed lunches, chores, bills and pet care, with phone reminders at the right time. It works offline and catches up on its own when the connection returns.",
        stack: ["TypeScript", "Next.js", "React", "Supabase", "Tailwind CSS", "Web Push"],
        demoUrl: "https://www.toca.work",
        demoLabel: "Open app",
        page: {
          lead: "The whole home in one app: what is in the pantry, what everyone eats this week, whose turn it is to take out the trash and what is left at the end of the month.",
          facts: [
            { value: "64", label: "releases shipped" },
            { value: "9", label: "modules a home turns on or off" },
            { value: "3", label: "themes: day, night and pink" },
            { value: "35", label: "screens" },
          ],
          what: [
            "Each home turns on only what it uses. The pantry knows what is running out and builds the shopping list, the menu plans breakfast, lunch and dinner for each person and warns when an ingredient is missing, chores rotate between housemates and bills show what is left in the month. An assistant understands requests like \"we're out of milk\" or \"chicken for dinner tomorrow\".",
            "Its newest look is glass. The app sits on a wall with window light and a palm's shadow, and the cards, the bottom bar and the sheets let the wall show through, blurred. In dark mode it is the same wall at night. It installs on a phone, has an Android version and keeps everything on the device so it works without signal.",
          ],
          gallery: [
            { src: "/projects/toca/light-hoje.webp", caption: "Today: what comes next and what needs you." },
            { src: "/projects/toca/light-despensa.webp", caption: "The pantry, with what is running out." },
            { src: "/projects/toca/light-folha.webp", caption: "A pantry item, on a glass sheet." },
            { src: "/projects/toca/light-cardapio.webp", caption: "The weekly menu, per person." },
            { src: "/projects/toca/dark-hoje.webp", caption: "The same wall, at night." },
            { src: "/projects/toca/dark-compras.webp", caption: "Things the home wants, with price and priority." },
            { src: "/projects/toca/pink-despensa.webp", caption: "The pink theme." },
            { src: "/projects/toca/pink-aparencia.webp", caption: "Picking a theme." },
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
          "A daily pipeline for Brazil's 27 state capitals: weather and air quality gated by contracts and 18 checks, stored as Parquet and queried in the browser.",
        stack: ["TypeScript", "DuckDB", "Parquet", "Zod", "GitHub Actions"],
        demoUrl: "https://rodrigogomesdev.github.io/clima-capitais/",
        codeUrl: "https://github.com/RodrigoGomesDev/clima-capitais",
        page: {
          lead: "A small, complete data pipeline that runs every morning and publishes a dashboard with no backend.",
          facts: [
            { value: "27", label: "state capitals" },
            { value: "2", label: "Open-Meteo APIs" },
            { value: "18", label: "quality checks per day" },
            { value: "06:17", label: "daily run, São Paulo time" },
          ],
          what: [
            "clima-capitais collects the previous day's weather and air quality for Brazil's 27 state capitals. A scheduled GitHub Actions run fetches the data from Open-Meteo, checks it against data contracts and quality rules, writes it into a Parquet lake partitioned by day with DuckDB, rebuilds a few SQL models (7-day averages, anomalies, rankings) and commits the snapshot to the repository.",
            "The dashboard has no server: it runs DuckDB-WASM in the browser and queries those Parquet files directly. Every panel shows the SQL behind it and how long it took, and a console at the bottom accepts any DuckDB query over the daily, hourly, rolling_7d, anomalies and rankings views.",
          ],
          howIntro:
            "Every morning one workflow runs four steps and commits the result; a second one republishes the dashboard. A day is each capital's own local calendar day, so daily highs and lows mean what you expect.",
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
              text: "One request per capital and API for the whole window (a day or a backfill range), at most 4 in flight. Network errors, timeouts, 429 and 5xx are retried with exponential backoff and jitter, honoring Retry-After; any other 4xx fails at once.",
            },
            {
              name: "Validate",
              file: "src/validate",
              output: "rows",
              text: "zod contracts for the raw payloads and for the rows that will be written, then 18 checks per day: contract, completeness, physical ranges, uniqueness, daily-vs-hourly consistency and freshness. A failing day is not loaded, its report is still written and the run exits non-zero.",
            },
            {
              name: "Load",
              file: "src/load",
              output: "Parquet",
              text: "Validated rows go through the DuckDB appender into zstd Parquet, one file per day and dataset under date=YYYY-MM-DD/. Each file is written to a temp path and renamed over the old one only if its SHA-256 changed.",
            },
            {
              name: "Transform",
              file: "sql/*.sql",
              output: "marts",
              text: "Plain DuckDB SQL, run in file order: 7-day rolling means over calendar days, a z-score for five metrics against each capital's previous 30 days, and daily rankings with deterministic tie-breaking. The results are exported as Parquet marts plus a small JSON for the page header.",
            },
            {
              name: "Publish",
              file: "pages.yml",
              output: "browser",
              text: "If the data changed, the workflow commits it as \"data: snapshot DATE (N rows, M checks passed)\" and the Pages workflow rebuilds the dashboard, which ships the lake next to the app. If nothing changed, there is no commit.",
            },
          ],
          layout: {
            title: "The lake",
            text: "Everything lives in the repository, so every snapshot is a commit you can diff.",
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
              text: "A partition is always replaced as a whole, never appended to. Rows are sorted by key, DuckDB runs single-threaded with fixed Parquet options and nothing time-dependent goes into the data, so the same input gives the same bytes. If the SHA-256 matches, the old file stays: re-running a day leaves git status clean.",
            },
            {
              title: "Contracts at both edges",
              text: "Source contracts check every API payload (all variables present, well-formed timestamps, every series as long as time); a capital that breaks them is dropped and reported, never half-loaded. Lake contracts are strict objects pinned to the current schema_version, so unknown keys are rejected.",
            },
            {
              title: "Partitioned by local day",
              text: "Hive-style date=YYYY-MM-DD partitions, one file per day, make re-running or backfilling a day a single-file operation. The day is each capital's local one (Rio Branco is UTC-5), and the run waits until 06:17 in São Paulo, when that day has ended everywhere in Brazil.",
            },
            {
              title: "DuckDB in the browser",
              text: "DuckDB-WASM registers each Parquet file under its lake path, so the dashboard uses the same views and Hive layout as the pipeline. The files are tens of KB, so each is fetched with one plain GET, and the hourly partitions are downloaded in parallel the first time a query needs them.",
            },
            {
              title: "Failures you can read",
              text: "Failing checks list the offending values (AC 2026-12-05T03:00 temperature_c=57.2) in the job summary, so a red run is debuggable without downloading anything. Reports carry no timestamps, so they only change when the data does.",
            },
            {
              title: "A plan for schema changes",
              text: "Every row carries schema_version and every reader uses union_by_name, so an additive column leaves old partitions alone. Breaking changes bump the version and rewrite history with a backfill or a SQL migration, one partition at a time.",
            },
          ],
          testing: {
            stats: [
              { value: "60", label: "tests (Vitest)" },
              { value: "0", label: "real HTTP calls: the APIs are mocked" },
            ],
            text: "The tests cover every layer, including the idempotency guarantees:",
            items: [
              "the HTTP client: retries with backoff and jitter, Retry-After, no retry on other 4xx, hung requests turned into timeouts, and the concurrency limit;",
              "contracts: malformed payloads rejected, a broken capital dropped with the reason, one local day sliced out of a multi-day response;",
              "each quality check failing on bad data and naming the offending value, with the same report for the same input;",
              "the lake: byte-identical files on a re-run, input order not changing the bytes, a partition replaced when the source changes;",
              "the pipeline: a backfill followed by a re-run changes nothing, and a day that fails its checks is not loaded but still gets its report;",
              "the SQL models: rolling windows over calendar days, an anomaly flagged without false positives, deterministic rankings and an idempotent second run.",
            ],
          },
          limitations: [
            "Model data, not measurements: weather comes from Open-Meteo's forecast models for past days and air quality from CAMS global forecasts at about 40 km resolution. Good for comparing capitals and spotting trends, not a substitute for local monitoring stations.",
            "One coordinate per capital, not an average over the city's area.",
            "Open-Meteo may revise recent past days, so re-running an older day can update its partition; history is not frozen.",
            "These endpoints keep about 92 past days, so a backfill cannot go further back.",
            "The browser downloads the DuckDB engine (about 8 MB compressed) on the first visit.",
            "The first 14 days of the lake have no anomaly scores, because there is not enough baseline yet.",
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
          "A SQL engine written from scratch in TypeScript: parser, planner, optimizer with predicate pushdown and hash joins, and executor. Queries CSVs in the browser.",
        stack: ["TypeScript", "React", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/tinysql/",
        codeUrl: "https://github.com/RodrigoGomesDev/tinysql",
        page: {
          lead: "A SQL engine written from scratch in TypeScript that runs entirely in the browser.",
          what: [
            "tinysql takes a SQL query, plans it, optimizes it and runs it over in-memory tables, with no database, parser or SQL library underneath. Every stage, from the lexer to the executor, is hand-written.",
            "In the demo you can drop in a CSV (or use the bundled movies, ratings and countries datasets), query it with JOINs, GROUP BY, HAVING and aggregates, and see the query plan the engine actually ran, with the number of rows each operator produced. Nothing leaves the browser.",
          ],
          howIntro: "A query goes through five stages. Each one is a separate module in src/core.",
          diagram: {
            input: "SQL",
            label: "Pipeline: SQL text goes through the lexer, parser, planner, optimizer and executor, which returns rows.",
          },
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
              { value: "290", label: "tests (Vitest)" },
              { value: "~98%", label: "statement coverage of the engine" },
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
      {
        name: "kiwi",
        slug: "kiwi-lang",
        kicker: "Compiler",
        description:
          "A typed language whose hand-written compiler emits WebAssembly byte by byte, with a type checker and errors that suggest the fix.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
        demoUrl: "https://rodrigogomesdev.github.io/kiwi-lang/",
        codeUrl: "https://github.com/RodrigoGomesDev/kiwi-lang",
        page: {
          lead: "A small statically typed language whose compiler, written from scratch in TypeScript, writes WebAssembly bytes directly.",
          what: [
            "Kiwi has int, float and bool, immutable let and mutable var, type inference for locals, recursion, if as an expression, while and for loops over ranges, and short-circuit && and ||. The compiler turns a program into a standard WebAssembly 1.0 module without wabt, binaryen or LLVM: it writes the LEB128 integers, sections and opcodes itself, and the browser runs the result.",
            "The playground has a CodeMirror editor with inline error squiggles and tabs for the program output, the tokens, the typed AST, the WAT text and a section-by-section hex view. Compile time and module size update as you type, and programs run in a Web Worker with a 5-second limit, so an infinite loop cannot freeze the page.",
          ],
          howIntro:
            "A program goes through four compiler stages and then runs on the browser's own WebAssembly engine. Each stage is a separate module in src/core.",
          diagram: {
            input: "source",
            label: "Pipeline: Kiwi source goes through the lexer, parser, type checker and code generator, which writes .wasm bytes that the runtime executes to produce the program output.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Greedy matching for punctuation; character literals such as 'a' become ints. An invalid character is reported and lexing keeps going.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Recursive descent for statements and Pratt precedence climbing for expressions. After a syntax error, panic-mode recovery skips to the next statement, so one typo does not hide the rest of the file.",
            },
            {
              name: "Checker",
              file: "checker.ts",
              output: "typed AST",
              text: "Two passes: first it collects every function signature, so declaration order does not matter and mutual recursion works, then it checks the bodies and annotates the AST with types and local slots.",
            },
            {
              name: "Codegen",
              file: "codegen.ts",
              output: ".wasm",
              text: "Walks the typed AST and writes the instructions, then assembles the type, import, function, export, code and name sections with a small LEB128 byte writer (wasm/encoding.ts).",
            },
            {
              name: "Runtime",
              file: "runtime.ts",
              output: "output",
              text: "Instantiates the module with WebAssembly.instantiate, provides the host imports (print_int, print_float, print_bool, putc), calls main and turns traps such as division by zero into readable messages.",
            },
          ],
          decisions: [
            {
              title: "No assembler underneath",
              text: "The compiler emits the binary format directly instead of printing WAT and handing it to another tool. The WAT tab comes from a disassembler written for this project, which decodes the bytes just produced and takes names from the module's name section.",
            },
            {
              title: "Loops as block, loop, block",
              text: "Every loop is lowered to an outer block, a loop and an inner block, so break and continue become plain br instructions to fixed labels.",
            },
            {
              title: "Lowering that keeps the semantics",
              text: "a && b becomes an if, so b only runs when needed; a for loop evaluates its upper bound once into a hidden local; int(x) uses i32.trunc_sat_f64_s, so NaN and out-of-range values clamp instead of trapping.",
            },
            {
              title: "Types for diverging and broken code",
              text: "The checker uses a never type for code that does not finish (an if whose branches all return) and an error type that stops one mistake from causing a cascade. After a never expression the compiler emits unreachable, so the module stays valid.",
            },
            {
              title: "Errors that suggest a fix",
              text: "Every diagnostic has a line, a column and a caret, many come with a hint such as \"did you mean `count`?\" or \"convert with `float(...)`\", and the checker keeps going after a type error, so several problems show up at once.",
            },
            {
              title: "A framework-free core",
              text: "src/core has no DOM or React imports (an ESLint rule enforces it), so the compiler runs the same way in Node, in a worker and in the browser.",
            },
          ],
          testing: {
            stats: [{ value: "125", label: "tests (Vitest)" }],
            text: "The tests cover each part of the compiler and then run real programs:",
            items: [
              "lexer and parser, including precedence and recovery that reports several syntax errors at once;",
              "type errors, including the \"did you mean …?\" suggestions for unknown names;",
              "LEB128 encoding and the disassembler;",
              "end-to-end runs that compile programs, instantiate them with WebAssembly.instantiate and check what they print, including recursion, mutual recursion and runtime errors such as division by zero and stack overflow;",
              "every bundled example program.",
            ],
          },
          limitations: [
            "No strings, arrays or structs: text output goes through putc. Linear memory, fixed-size arrays and string literals in a data segment would be the next step.",
            "No globals or top-level constants; everything lives inside functions.",
            "No optimization passes: constant folding only covers negative literals.",
            "while and for are statements only: they produce no value, and there is no loop with break value.",
            "An inclusive range that ends at 2147483647 never stops, because the counter wraps.",
            "Programs in the playground are stopped after 5 seconds.",
          ],
        },
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        kicker: "Automata",
        description:
          "A regex compiler that builds an NFA, a DFA and a minimal DFA, draws all three and animates the match step by step.",
        stack: ["TypeScript", "React", "SVG"],
        demoUrl: "https://rodrigogomesdev.github.io/regex-automata/",
        codeUrl: "https://github.com/RodrigoGomesDev/regex-automata",
        page: {
          lead: "A regular-expression compiler that builds an NFA, a DFA and a minimal DFA, draws all three and animates the match.",
          what: [
            "regex-automata takes a pattern such as (a|b)*abb and compiles it the way the textbooks describe: Thompson's construction for an NFA, subset construction for a DFA and Moore's algorithm for the minimal DFA. The lexer, the parser and every construction are hand-written, and JavaScript's RegExp is never used for matching, only as an oracle in the tests.",
            "The demo shows the AST and the three automata side by side, with the state count of each stage (NFA 14 → DFA 5 → minimal 4 for that pattern). You can play the match step by step, with the active states, the transition just taken and the current character highlighted, and see every match in a test string. The pattern and the input live in the URL, so a link reproduces the view.",
          ],
          howIntro: "A pattern goes through five stages, from text to a minimal DFA. Each one is a separate module in src/core.",
          diagram: {
            input: "pattern",
            label: "Pipeline: the pattern goes through the lexer, the parser, Thompson's construction, subset construction and Moore minimization, which produces the minimal DFA.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Turns the pattern into tokens. Character classes, escapes and . are resolved here into CharSets: sorted, disjoint ranges of UTF-16 code units.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Recursive descent over alternation → concatenation → repetition → atom. The AST keeps source spans, so syntax errors point at the exact position (\"Nothing to repeat at position 2\").",
            },
            {
              name: "Thompson",
              file: "nfa.ts",
              output: "ε-NFA",
              text: "Builds an ε-NFA with one start and one accept state. ^ and $ become zero-width assertion edges that the ε-closure only follows when they hold.",
            },
            {
              name: "Subset",
              file: "dfa.ts",
              output: "DFA",
              text: "The alphabet is first split into disjoint symbol classes (alphabet.ts), so [a-z] is one transition instead of 26. Then each set of NFA states becomes a DFA state, flagged as accepting or as accepting only at the end of the input, which is how $ works.",
            },
            {
              name: "Moore",
              file: "dfa.ts",
              output: "minimal DFA",
              text: "Refines the partition of states, including an explicit dead state, until it stops changing. States that can never accept disappear and the rest are renumbered in breadth-first order.",
            },
          ],
          decisions: [
            {
              title: "Leftmost-longest matching",
              text: "findAll looks for the leftmost-longest match, which is POSIX semantics and what a DFA gives naturally. A full match is a single pass over the minimal DFA.",
            },
            {
              title: "The NFA drives the animation",
              text: "simulateNfa records the set of active states at every input position, so the animation shows how the automaton gets to the answer, not only the answer.",
            },
            {
              title: "Symbol classes instead of characters",
              text: "Splitting the code-unit space at every range boundary keeps the DFA small and the drawings readable, even with classes like \\w or negated sets.",
            },
            {
              title: "Bounded construction",
              text: "Subset construction can grow exponentially, so it stops at 5,000 DFA states and reports the cap instead of freezing the tab.",
            },
            {
              title: "A framework-free core",
              text: "src/core exposes a small API (new Regex(p).matches, findAll, compile with stats), and ESLint stops it from importing the UI or touching the DOM.",
            },
          ],
          testing: {
            stats: [
              { value: "139", label: "tests (Vitest)" },
              { value: "~99%", label: "line coverage of src/core" },
            ],
            text: "Most tests focus on one stage: char sets, lexer, parser and error positions, NFA, alphabet partitioning, DFA, minimization, matching and traces. A seeded property-based suite also generates random patterns and inputs and checks that:",
            items: [
              "full-match results agree with new RegExp('^(?:p)$');",
              "whether there is any match agrees with RegExp.prototype.test;",
              "the first match starts at the same index as RegExp.exec, is never shorter and is itself a valid match;",
              "the NFA simulation, the DFA and the minimal DFA accept exactly the same strings;",
              "minimization never adds states and is idempotent.",
            ],
          },
          limitations: [
            "No captures, backreferences, lookaround, lazy quantifiers or word boundaries; they need more than a plain DFA. Lazy quantifiers and lookaround are rejected with a clear error.",
            "Leftmost-longest instead of leftmost-first: a|ab on \"ab\" matches \"ab\" here and \"a\" in JavaScript. Whether there is a match and where it starts are always the same.",
            "No flags (i, m, s, u), and matching works on UTF-16 code units, like a RegExp without flags.",
            "Subset construction can blow up exponentially, for example with (a|b)*a(a|b){12}; it stops at 5,000 DFA states. A lazy DFA would be the next step.",
            "findAll restarts the DFA at every position, so it is O(n²) in the worst case.",
            "Large NFAs, with hundreds of states, are drawn correctly but get dense.",
          ],
        },
      },
      {
        name: "json2types",
        slug: "json2types",
        kicker: "Developer tool",
        description:
          "TypeScript types, Zod schemas and JSON Schema inferred from many JSON samples, with optionals, unions and enums. Tests compile what it emits.",
        stack: ["TypeScript", "Zod", "React"],
        demoUrl: "https://rodrigogomesdev.github.io/json2types/",
        codeUrl: "https://github.com/RodrigoGomesDev/json2types",
        page: {
          lead: "Turns one or more JSON samples into TypeScript types, Zod schemas and JSON Schema, live, in the browser.",
          what: [
            "Most JSON-to-types tools look at one document and type exactly what they see. json2types merges every sample you give it: fields missing from some samples become optional, null becomes | null, conflicting types become unions, a small set of repeated codes becomes an enum, and identical objects share one named type.",
            "The input can be a single object, an array of objects, NDJSON or several concatenated documents. Dates, emails, UUIDs and URLs become Zod validators and JSON Schema formats, and a Validate tab builds a real Zod schema from the inferred model and checks every sample against it. Invalid JSON is reported with the line, the column and a caret under the character.",
          ],
          howIntro:
            "The input goes through five steps, from raw text to generated code. The model in the middle is plain data, and each output format is a separate emitter in src/core.",
          diagram: {
            input: "JSON",
            label: "Pipeline: JSON text is parsed into samples, merged into one shape, turned into a draft type, named into a model and emitted as TypeScript, Zod and JSON Schema.",
          },
          pipeline: [
            {
              name: "Parse",
              file: "parse.ts",
              output: "samples",
              text: "A small scanner finds where each document starts and ends and reports precise syntax errors; each document is then decoded with JSON.parse.",
            },
            {
              name: "Shape",
              file: "shape.ts",
              output: "Shape",
              text: "Every value becomes a Shape: counters for null, boolean, integer and float, plus slots for strings (distinct values, detected formats), arrays and objects (a shape per key and how many objects had it). join merges two shapes slot by slot.",
            },
            {
              name: "Decide",
              file: "infer.ts",
              output: "draft",
              text: "A field is optional when it appeared in fewer objects than its parent, nullable when nulls were seen, and a union when several slots are filled. A string becomes a format, an enum or plain string.",
            },
            {
              name: "Name",
              file: "infer.ts",
              output: "Model",
              text: "Each object gets a structural signature that ignores key order. Identical signatures share one type, named after the key where it first appears (shipping_address → ShippingAddress, items → Item), with the parent name added on collisions (CartItem).",
            },
            {
              name: "Emit",
              file: "emit-*.ts",
              output: "code",
              text: "Renders the model as TypeScript, Zod or JSON Schema (draft 2020-12). Definitions come bottom-up, so every type is declared after the types it references, as Zod requires.",
            },
          ],
          decisions: [
            {
              title: "Merging as a lattice",
              text: "join is associative and commutative (up to key order), so the result does not depend on how the samples are ordered or grouped.",
            },
            {
              title: "Formats that match the validators",
              text: "Date-time, date, email, UUID and URL detection mirrors Zod's own patterns, so every value detected as a format passes the emitted validator.",
            },
            {
              title: "One model, many emitters",
              text: "The Model is a plain, serializable description, and the TypeScript, Zod and JSON Schema emitters render it independently, without touching inference.",
            },
            {
              title: "Validation without eval",
              text: "The Validate tab builds a Zod schema from the model at runtime instead of evaluating the generated code.",
            },
            {
              title: "Output that fits the project",
              text: "interface or type, a?: T or a?: T | undefined for exactOptionalPropertyTypes, readonly, export and the enum threshold are all options, remembered in localStorage.",
            },
            {
              title: "A framework-free core",
              text: "src/core has no DOM or React dependencies, so the same infer and emit functions run in the demo and in the tests.",
            },
          ],
          testing: {
            stats: [{ value: "150", label: "tests (Vitest)" }],
            text: "Besides unit tests for the parser, format detection, naming, the shape lattice, the inference rules and the exact emitter output, the suite checks the generated code end to end:",
            items: [
              "generated TypeScript is compiled with the TypeScript compiler API together with every sample, under each declaration style (including exactOptionalPropertyTypes), and must produce zero diagnostics; a contradicting sample must fail;",
              "generated Zod code is type-checked against the real zod package, its inferred types must be mutually assignable with the TypeScript output, and the code is executed to validate the samples;",
              "generated JSON Schema is compiled with Ajv (draft 2020-12, strict mode, formats) and must validate the samples;",
              "every bundled example goes through the same checks.",
            ],
          },
          limitations: [
            "Enum detection is a heuristic: a field whose samples repeat a couple of short codes can become an enum. The threshold can be raised or the detection turned off.",
            "Objects at the same position always merge into one type; discriminated unions (events whose shape depends on an event field) are not detected yet.",
            "Objects with dynamic keys, such as IDs, are typed with fixed keys instead of Record<string, T>.",
            "Number formats (int32, int64, ranges) and string patterns are not inferred.",
            "Recursive structures are not detected; each nesting level gets its own type.",
            "Inference runs on the main thread, so inputs of several megabytes make typing less smooth.",
          ],
        },
      },
    ],
    page: {
      back: "All projects",
      what: "What it is",
      how: "How it works",
      decisions: "Key technical decisions",
      testing: "Testing",
      limitations: "Limitations",
      source: "Data source",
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
  cube: {
    label: "Rubik's cube drawn in ASCII characters, slowly spinning. Drag to rotate it.",
  },
  kov: {
    title: "Kov",
    kicker: "My IDE",
    description:
      "The IDE I code in with AI agents, built on T3 Code: my own database panel, HTTP client, MCP server for the agents, account switching and visual identity.",
    stack: ["TypeScript", "React", "Effect", "Electron", "PostgreSQL", "MCP"],
    accent: "#A56BE0",
    details: "Details",
    code: "Code",
    page: {
      back: "Back",
      tagline: "My IDE for coding with AI agents.",
      lead: "I use Kov every day. Several conversations with agents run at once, each in its own project and branch, with the diff, the terminal, the database and the APIs next to them.",
      origin: "Kov starts from T3 Code, an open-source project. On top of it I built the database panel with AI, the HTTP client, the MCP server that gives agents access to the data, mid-conversation account switching and the visual identity.",
      shotsTitle: "Inside",
      heroAlt: "Kov screens in perspective (chat with a diff, database and HTTP client) over a violet plate with the logo.",
      shots: [
        { id: "conversa", label: "Chat", alt: "Kov with the project list on the left, a conversation with an agent in the middle and the code diff on the right." },
        { id: "banco", label: "Database", alt: "Kov's database panel with a SQL query written by the agent and its result grid." },
        { id: "http", label: "HTTP", alt: "Kov's HTTP client with a webhook request and its JSON response, next to the chat." },
      ],
      builtTitle: "What Kov does",
      features: [
        { title: "Database with AI", text: "A Postgres panel per project: tables, a SQL editor with suggestions from the schema, AI that writes and fixes queries, history and Excel export." },
        { title: "Agents that read the data", text: "Its own MCP server lets agents query the project's databases, APIs and logs, read-only by default." },
        { title: "HTTP client", text: "Requests in the panel next to the chat, saved per project and sent through the server." },
        { title: "Many models and accounts", text: "Claude, Codex, Cursor, OpenCode and others in the same interface. You can switch LLM accounts mid-conversation without losing context, and usage shows up after every reply." },
        { title: "Parallel conversations", text: "Several conversations with agents at once, each in its own project and worktree, so they don't get in each other's way." },
        { title: "Diffs, reviews and pull requests", text: "The diff of every change next to the chat, pull request reviews and integration with GitHub, GitLab, Bitbucket and Azure DevOps." },
        { title: "Terminal and browser", text: "A terminal in every conversation and a built-in browser to see the page the agent is working on." },
        { title: "Agents that delegate", text: "An agent can split a task with other agents, and tasks can be scheduled to run on their own." },
        { title: "Notifications and voice", text: "A notice when a conversation finishes or needs you, and voice dictation in the message box." },
        { title: "Themes and shortcuts", text: "Themes in Kov's palette and configurable keyboard shortcuts." },
      ],
      soonTitle: "Coming soon",
      soon: [
        { title: "Mobile app", text: "Follow and reply to conversations from your phone." },
        { title: "Cloud agents", text: "Conversations running on a server, without keeping the laptop on." },
      ],
      identity: {
        title: "Visual identity",
        text: "The visual identity is mine: the mark, the type, the interface colors and the icons. Below is the guide I made to keep it all consistent.",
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
        text: "The brand outside the IDE: a web page, the icon on a phone and in the dock, notifications, a terminal screen, the link card and stickers.",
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
    note: "Programming is the most fun part of my day. I like to understand a problem in depth, build the solution and see someone use what I made. I take every delivery seriously, because my work is an important part of who I am.",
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
