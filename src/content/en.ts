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
        description:
          "A small statically typed language that compiles to WebAssembly. The compiler emits the .wasm binary byte by byte, with a type checker and error messages that suggest fixes.",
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
        description:
          "Compiles regular expressions into a Thompson NFA, a DFA and a minimal DFA, then animates the automaton matching the input step by step.",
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
        description:
          "Paste JSON samples and get TypeScript types, Zod schemas and JSON Schema. Samples are merged, so missing fields become optional and conflicting types become unions or enums.",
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
