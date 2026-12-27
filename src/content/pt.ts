import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Rodrigo Gomes · Engenheiro de IA · Dados",
    description:
      "Engenheiro de IA em São Paulo: LLMs em pipelines de dados de produção, um modelo de linguagem treinado do zero e base em engenharia de dados e full stack.",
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
    role: "Engenheiro de IA · Dados",
    location: "São Paulo, Brasil",
    summary: [
      "Aplico IA a dados: extração estruturada de fontes heterogêneas, consulta a bancos de dados em linguagem natural e avaliação de qualidade e custo de pipelines com LLMs. Base full stack em TypeScript, Python, Node.js, React e PostgreSQL.",
      "Como Engenheiro de Dados, elevei de 47% para 80% a identificação de marca para CNPJ com LLMs e busca na web. Em projeto próprio, treinei do zero um modelo de linguagem de 97,5 milhões de parâmetros.",
    ],
    cta: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experiência",
    engagement: {
      role: "Engenheiro de Software e Dados · PJ",
      period: "mai 2023 – atual",
      text: "Desde 2023 trabalho como PJ.",
    },
    jobs: [
      {
        company: "Nsights",
        url: "https://n-sights.ai",
        logo: "/logos/nsights.webp",
        about: "Plataforma de inteligência para decisões de alto impacto.",
        role: "Engenheiro de Dados",
        period: "nov 2025 – nov 2026",
        highlights: [
          "Integrei busca na web e LLMs da OpenAI à reconciliação de empresas, elevando a identificação de marca para CNPJ de 47% para 80%.",
          "Desenvolvi e operei a plataforma de dados da empresa: 133 bases públicas integradas e 982 milhões de registros.",
          "Automatizei a coleta com 141 workflows no GitHub Actions e alertas no Slack com a causa de cada falha; 17 fontes protegidas por CAPTCHA passaram a ser coletadas via Browserbase.",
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
        period: "abr 2025 – atual",
        highlights: [
          "Desenvolvi e mantive a esteira de pagamentos integrada à Hotmart, incluindo Single Sign-On entre várias plataformas.",
          "Estruturei a infraestrutura com Docker e AWS App Runner, usando ECR, S3, Cognito, Lambda, API Gateway e SQS.",
          "Configurei pipelines de CI/CD no GitLab, testes unitários com cobertura e avisos de deploy no Slack.",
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
        period: "set 2023 – atual",
        highlights: [
          "Liderei o desenvolvimento de uma plataforma SaaS multi-tenant com autenticação OAuth 2.0 e JWT.",
          "Integrei Stripe e Mercado Pago com gestão automática de assinaturas.",
          "Implementei monitoramento com Datadog Browser RUM, melhorando em 40% as métricas de experiência do usuário.",
          "Criei a biblioteca de componentes no Storybook e uma PWA com funcionamento offline.",
        ],
        stack: ["React", "TypeScript", "Stripe", "Mercado Pago", "Datadog", "Storybook", "Firebase", "AWS"],
      },
      {
        company: "NVGO",
        url: "https://www.nvgo.com.br",
        logo: "/logos/nvgo.webp",
        about: "Agência de soluções digitais: sites, apps e sistemas sob medida.",
        role: "Desenvolvedor Back-end",
        period: "mai 2023 – jan 2024",
        highlights: [
          "Mantive o back-end dos principais portais de notícias atendidos pela agência.",
          "Construí APIs RESTful e microsserviços em PHP (Laravel) e Node.js (Express).",
        ],
        stack: ["PHP", "Laravel", "Node.js", "Express", "REST"],
      },
      {
        company: "RR Solutions",
        about: "Desenvolvimento web sob demanda.",
        role: "Desenvolvedor Freelancer",
        period: "2020 – 2023",
        highlights: [
          "Entreguei projetos web para empresas de diferentes setores.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projetos",
    intro:
      "Um modelo de linguagem, um motor SQL e um compilador implementados do zero, um navegador com memória local e o Kov, IDE de uso diário.",
    demo: "Abrir demo",
    code: "Código",
    details: "Detalhes",
    wip: "Em desenvolvimento",
    carousel: { label: "Projetos", prev: "Projeto anterior", next: "Próximo projeto", show: "Mostrar" },
    hobby: {
      link: "fora do expediente",
      title: "Fora do expediente: Larguei a caneta",
      intro: "Projetos pessoais fora do escopo profissional.",
      back: "Voltar ao portfólio",
      all: "Fora do expediente",
      open: "Abrir",
      scroll: "Role para abrir",
      prev: "Projeto anterior",
      next: "Próximo projeto",
      packs: { label: "Escolha um pacote", prev: "Pacote anterior", next: "Próximo pacote", play: "Reprodução automática", pause: "Pausar", series: "Série", cards: "cartas" },
      walls: { label: "Tema do app", dia: "Dia", noite: "Noite", rosa: "Rosa" },
    },
    items: [
      {
        name: "Koklo",
        slug: "koklo",
        kicker: "Navegador web",
        accent: "#5FB7C9",
        featured: true,
        wip: true,
        description:
          "Navegador com indexação full-text local das páginas lidas, histórico em árvore e zero dependências externas.",
        stack: ["Swift", "SwiftUI", "AppKit", "WebKit", "SQLite"],
        codeUrl: "https://github.com/RodrigoGomesDev/koklo",
        page: {
          lead: "Memória full-text local das páginas lidas, com busca offline e respostas ancoradas em citações.",
          facts: [
            {
              value: "15 mil",
              label: "linhas de Swift",
            },
            {
              value: "0",
              label: "dependências de terceiros",
            },
            {
              value: "96",
              label: "testes das regras de dados",
            },
            {
              value: "100%",
              label: "da memória guardada no dispositivo",
            },
          ],
          what: [
            "Koklo é um navegador com memória local das páginas lidas. A versão atual é escrita em Swift (SwiftUI e AppKit) sobre o WebKit do sistema. Interface, gerenciamento de abas e camada de memória são implementação própria, sem bibliotecas de terceiros. O nome vem do grego kokhlos, concha em espiral.",
            "A camada de memória persiste o texto lido por parágrafo e o recupera offline: a busca abre a página no trecho correspondente e expõe os sinais que definiram o ranking. O histórico de navegação é mantido em árvore, da busca ao último link.",
            "Inclui abas verticais, pastas, espaços, temas, split view, barra de comando unificada e suspensão de abas inativas para liberar memória. Em desenvolvimento.",
          ],
          gallery: [
            {
              src: "/projects/koklo/new-tab.jpg",
              caption: "Nova aba: sites frequentes, trilha do dia, retomada de sessão e leitura posterior.",
            },
            {
              src: "/projects/koklo/memory.jpg",
              caption: "Memória: busca full-text no conteúdo lido, com os critérios de ranking em cada resultado.",
            },
            {
              src: "/projects/koklo/field.jpg",
              caption: "Barra de comando unificada: endereço, busca, memória e comandos.",
            },
          ],
          howIntro: "Pipeline local em quatro estágios.",
          diagram: {
            input: "página aberta",
            label: "Pipeline local: leitura, indexação, ranking e respostas com fontes.",
            frame: "on-device",
          },
          pipeline: [
            {
              name: "leitura",
              file: "Scripts.swift",
              output: "parágrafos",
              text: "Uma página conta como lida após 15 segundos na tela ou rolagem além da metade. O texto é persistido por parágrafo.",
            },
            {
              name: "índice",
              file: "Store.swift",
              output: "SQLite + FTS5",
              text: "Indexação em SQLite FTS5 com remoção de diacríticos; URLs que diferem apenas no fragmento contam como a mesma página.",
            },
            {
              name: "busca",
              file: "Memory.swift",
              output: "ranking",
              text: "O ranking pondera correspondência da frase, tempo de leitura, profundidade de rolagem, revisitas e recência, e cada resultado explicita esses sinais.",
            },
            {
              name: "pergunta",
              file: "Asking.swift",
              output: "resposta com fontes",
              text: "O modelo on-device do sistema responde apenas a partir dos trechos recuperados, cita a origem de cada frase e declara quando não há evidência.",
            },
          ],
          decisions: [
            {
              title: "WebKit do sistema como motor",
              text: "Um motor de renderização próprio exigiria anos de trabalho; o WebKit do sistema é rápido e mantido pela Apple, o que concentra o esforço nos diferenciais do navegador.",
            },
            {
              title: "Memória exclusivamente local",
              text: "Sem conta e sem telemetria. Janelas privadas, campos de formulário, senhas e domínios excluídos nunca são persistidos; a remoção é possível por página, site ou dia.",
            },
            {
              title: "Suspensão conservadora de abas",
              text: "Abas inativas são descarregadas, exceto quando reproduzem áudio, usam câmera ou microfone, têm texto digitado ou são e-mail e mensageiros fixados.",
            },
            {
              title: "Respostas ancoradas nas fontes",
              text: "Toda resposta referencia os trechos usados, e instruções contidas nas páginas são tratadas como dados, não como comandos, como mitigação de prompt injection.",
            },
          ],
          testing: {
            stats: [
              {
                value: "96",
                label: "testes automatizados",
              },
              {
                value: "0",
                label: "dependências para instalar",
              },
            ],
            text: "A lógica de dados é isolada da interface e testada de forma independente; o build de desenvolvimento executa um autoteste de navegação contra um site local.",
            items: [
              "cobertura de memória, histórico, busca e barra de comando;",
              "autoteste que abre páginas, aplica split view e verifica o resultado;",
              "captura automatizada de todas as telas com dados sintéticos.",
            ],
          },
          limitations: [
            "A versão atual requer macOS 26 ou superior e tem interface apenas em português.",
            "Assinatura local, sem binário distribuído.",
            "Ainda não verificados: uso como navegador padrão, login em serviços e reprodução de vídeo com DRM.",
            "Parte do controle de abas depende de APIs privadas do WebKit, sujeitas a mudanças em atualizações do sistema.",
          ],
        },
      },
      {
        name: "KIEV",
        slug: "kiev",
        kicker: "Machine learning do zero",
        accent: "#E3BD8E",
        featured: true,
        wip: true,
        description:
          "Modelo de linguagem de 97,5 milhões de parâmetros implementado do zero: tokenizador BPE, transformer, pré-treino em 1,9 bilhão de tokens, fine-tuning e avaliação.",
        stack: ["Python", "PyTorch", "MLX", "Transformer", "BPE", "Fine-tuning"],
        page: {
          lead: "Um transformer no estilo GPT treinado do zero, do corpus à inferência local no Mac.",
          facts: [
            {
              value: "97,5M",
              label: "parâmetros",
            },
            {
              value: "1,9 bi",
              label: "tokens no pré-treino",
            },
            {
              value: "0",
              label: "pesos de outros modelos",
            },
            {
              value: "R$ 0",
              label: "em GPU (Kaggle gratuito)",
            },
          ],
          what: [
            "KIEV é um modelo de linguagem no estilo GPT implementado de ponta a ponta neste projeto: tokenizador, transformer, loop de treino, fine-tuning, avaliação e interface de chat. Não usa pesos de terceiros nem destilação de um modelo professor.",
            "O pré-treino usa 1,9 bilhão de tokens de web e Wikipédia em português (71%) e inglês (26%), além de livros. O fine-tuning usa conversas e lições de bases abertas. A inferência do chat é inteiramente local.",
            "Estágio alpha: sustenta diálogo e responde perguntas diretas, ainda com erros em fatos e aritmética. Cada versão é avaliada em um benchmark fixo, além da loss de treino.",
          ],
          howIntro: "Do corpus bruto à inferência.",
          diagram: {
            input: "texto",
            label: "Pipeline: coleta do corpus, tokenização, pré-treino, fine-tuning e chat.",
          },
          pipeline: [
            {
              name: "coleta",
              file: "data.py",
              output: "corpus",
              text: "Livros em domínio público, páginas web e Wikipédia são limpos e particionados, com um conjunto de validação reservado.",
            },
            {
              name: "tokenizador",
              file: "bpe.py",
              output: "16 mil tokens",
              text: "BPE em nível de byte implementado do zero, com vocabulário de 16.384 tokens e round-trip sem perdas.",
            },
            {
              name: "treino",
              file: "train.py",
              output: "modelo base",
              text: "Transformer de 12 camadas, largura 768 e contexto de 1.024 tokens, com RoPE, SwiGLU, RMSNorm e QK-Norm. AdamW com warmup e schedule cosseno: cerca de 30 h em uma GPU T4 gratuita do Kaggle, em três sessões.",
            },
            {
              name: "ajuste",
              file: "conversa.py",
              output: "modelo que responde",
              text: "Ciclos curtos sobre conversas de bases abertas e 30 mil lições de perguntas, leitura e aritmética; a loss considera apenas os turnos do modelo, que aprende a encerrar a resposta.",
            },
            {
              name: "chat",
              file: "chat.py",
              output: "resposta",
              text: "Interface web local com seleção de versões, leitura de fontes, controle de repetição e caderno de correções.",
            },
          ],
          decisions: [
            {
              title: "Sem modelo professor",
              text: "Destilação aceleraria o treino ao custo de herdar o comportamento de outro modelo. O treino usa bases abertas e um pequeno conjunto de personalidade criado para o projeto.",
            },
            {
              title: "Duas implementações, um modelo",
              text: "MLX no Mac e PyTorch em GPUs NVIDIA, com parâmetros e arquivo de pesos idênticos. Testes verificam a paridade numérica, e o treino em duas GPUs reproduz os pesos de uma com precisão de 1e-7.",
            },
            {
              title: "Avaliação além da loss",
              text: "Benchmark fixo de fatos, leitura, aritmética, identidade e inglês; as questões de leitura usam entidades fictícias, isolando a compreensão do texto. Com a primeira rodada de lições, os acertos em fatos subiram de 10 para 16 em 27.",
            },
            {
              title: "Registro de experimentos",
              text: "Cada execução é documentada com objetivo, dados, resultado e conclusão, incluindo as malsucedidas.",
            },
          ],
          testing: {
            stats: [
              {
                value: "44",
                label: "testes automatizados",
              },
              {
                value: "2,905",
                label: "loss de validação no pré-treino",
              },
            ],
            text: "Os testes cobrem o modelo e o pipeline de dados:",
            items: [
              "round-trip sem perdas no tokenizador;",
              "equivalência entre a atenção implementada à mão e a otimizada;",
              "paridade dos pesos após um passo de treino em MLX e PyTorch.",
            ],
          },
          limitations: [
            "Erros frequentes em fatos e aritmética, com repetições ocasionais.",
            "Escala muito inferior à dos modelos comerciais (centenas de bilhões de parâmetros).",
            "Código ainda não publicado.",
          ],
        },
      },
      {
        name: "workbench",
        slug: "workbench",
        kicker: "Full stack em tempo real",
        accent: "#E8590C",
        featured: true,
        description:
          "Dashboard em tempo real, no estilo htop, da minha atividade no GitHub: commits, pull requests, CI e deploys, com replay de 24 h em 60 s. Sem servidor.",
        stack: ["TypeScript", "React", "GitHub GraphQL", "GitHub Actions", "Vite", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/workbench/",
        codeUrl: "https://github.com/RodrigoGomesDev/workbench",
        page: {
          lead: "Telemetria do meu GitHub em um painel de terminal, ao vivo e em replay.",
          facts: [
            { value: "9", label: "repositórios públicos acompanhados" },
            { value: "10 min", label: "entre execuções do coletor" },
            { value: "60 s", label: "para reproduzir 24 horas" },
            { value: "0", label: "servidores próprios" },
          ],
          what: [
            "O workbench agrega a atividade dos meus repositórios públicos: commits na branch principal, pull requests abertos e mesclados, execuções do GitHub Actions e deploys. A interface é um painel de terminal com sparklines horárias por repositório, medidores diários, as últimas execuções (OK, FALHA ou RODA), log filtrável, status do feed e relógio de São Paulo.",
            "O replay reconstrói qualquer um dos últimos 8 dias em 60 segundos, exibindo a cada instante apenas os eventos já ocorridos. Controle por teclado (espaço, < e >) ou mouse, em português e inglês.",
          ],
          howIntro:
            "Um coletor no GitHub Actions publica um feed JSON a cada 10 minutos, complementado na página pela API pública de eventos entre coletas.",
          diagram: {
            input: "API do GitHub",
            label: "Pipeline: o coletor consulta a API do GitHub, normaliza tudo num modelo de evento, publica o feed num branch de dados, e a página carrega o feed, junta os eventos ao vivo e monta o replay do dia.",
          },
          pipeline: [
            {
              name: "Buscar",
              file: "collector/",
              output: "GraphQL + REST",
              text: "Uma única consulta GraphQL, com alias por repositório, retorna commits da branch principal, pull requests recentes e deploys com o último status. As execuções do Actions vêm da API REST, filtradas por data; um repositório não resolvido é reportado sem interromper a coleta.",
            },
            {
              name: "Normalizar",
              file: "normalize.ts",
              output: "eventos",
              text: "Os registros são mapeados para um modelo de evento único (tipo, repositório, início, fim, status, título e link). Entram apenas commits de minha autoria, o que exclui o upstream do Kov; commits de merge e execuções do próprio coletor são filtrados.",
            },
            {
              name: "Publicar",
              file: "collect.yml",
              output: "feed.json",
              text: "O feed dos últimos 8 dias é publicado em um branch data, em commit único substituído a cada execução, o que mantém a main apenas com código. A leitura usa raw.githubusercontent.com, com CORS e CDN.",
            },
            {
              name: "Ao vivo",
              file: "useWorkbench.ts",
              output: "página",
              text: "Recarga do feed a cada 2 minutos e polling da API de eventos a cada 60 segundos com ETag (respostas 304 não consomem rate limit). Pushes e PRs posteriores ao feed são mesclados na hora, apenas dos repositórios listados e sem duplicação na coleta seguinte.",
            },
            {
              name: "Replay",
              file: "replay.ts",
              output: "60s",
              text: "O dia é montado a partir do mesmo modelo de evento, posicionado por minuto no fuso de São Paulo. A cada quadro, uma busca binária determina os eventos já ocorridos, e execuções permanecem em RODA até o replay ultrapassar seu término. A timeline permite saltar para qualquer ponto.",
            },
          ],
          decisions: [
            {
              title: "Arquitetura sem servidor",
              text: "GitHub Actions como coletor, um branch como armazenamento e GitHub Pages como hospedagem: custo zero e nenhuma infraestrutura a manter. Latência de minutos, com a API de eventos cobrindo o intervalo entre coletas.",
            },
            {
              title: "Allowlist de repositórios",
              text: "Apenas repositórios de uma allowlist versionada são exibidos. Um repositório tornado público por engano, ou alheio aos projetos pessoais, não aparece sem uma alteração revisada.",
            },
            {
              title: "Modelo de evento único",
              text: "Commits, PRs, execuções de CI e deploys compartilham o tipo LabEvent, consumido por todos os painéis e pelo replay. O código comum entre coletor e página é impedido, via ESLint, de importar módulos do Node.",
            },
            {
              title: "Fuso fixo em São Paulo",
              text: "Cálculos de dia e minuto usam Intl com America/Sao_Paulo no coletor e no navegador, o que torna o replay independente do fuso do visitante.",
            },
            {
              title: "Orçamento de requisições",
              text: "Uma consulta GraphQL cobre todos os repositórios, somada a uma chamada REST por repositório para o Actions na janela de 8 dias: cerca de uma dúzia de requisições por coleta com o token do workflow, muito abaixo do limite horário.",
            },
            {
              title: "Coleta após o CI",
              text: "Inicialmente, o push disparava o coletor em paralelo ao CI e ao deploy, que ficavam registrados como em andamento até a coleta seguinte. O coletor passou a rodar também na conclusão desses workflows, capturando o resultado final.",
            },
          ],
          testing: {
            stats: [
              { value: "51", label: "testes (Vitest)" },
              { value: "0", label: "chamadas reais à API nos testes" },
            ],
            text: "Fixtures gravadas a partir de respostas reais da API:",
            items: [
              "normalização de commits, PRs, deploys e execuções do Actions, incluindo autoria, commits de merge e execuções do próprio coletor;",
              "coleta completa com fetch mockado: feed ordenado com todos os tipos de evento, repositório inexistente e repositório sem Actions (404);",
              "aritmética de dia e minuto no fuso de São Paulo, próximo à meia-noite;",
              "replay: recorte temporal, execuções truncadas à meia-noite, status intermediário e métricas do dia;",
              "renderização em texto: largura exata em 40, 57, 99, 100 e 132 colunas, títulos com emoji sem quebrar o grid e estados de filtro e carregamento;",
              "merge ao vivo: apenas repositórios da allowlist e eventos posteriores ao feed, sem duplicatas, nos dois formatos de PR mesclado da API de eventos.",
            ],
          },
          limitations: [
            "Latência de até 10 minutos para commits e CI (sujeita a atrasos no agendamento do Actions) e de até 1 minuto para pushes e PRs.",
            "A API pública de eventos não lista mais os commits de cada push; eles entram na coleta seguinte.",
            "Apenas atividade pública no GitHub.",
            "Próxima etapa: webhooks e conexão persistente com o navegador, para latência de segundos.",
          ],
        },
      },
      {
        name: "twinboard",
        slug: "twinboard",
        kicker: "Sistemas distribuídos",
        accent: "#EF476F",
        featured: true,
        description: "Kanban offline-first sobre um CRDT próprio, com sincronização em tempo real e visualização da convergência entre réplicas.",
        stack: ["TypeScript", "React", "IndexedDB", "CRDT", "Cloudflare Workers", "Vite", "Vitest", "Playwright"],
        demoUrl: "https://rodrigogomesdev.github.io/twinboard/",
        codeUrl: "https://github.com/RodrigoGomesDev/twinboard",
        page: {
          lead: "Convergência entre réplicas, observável operação por operação e regra por regra.",
          facts: [
            { value: "0", label: "dependências no pacote do merge" },
            { value: "6", label: "regras de merge, uma por tipo de dado" },
            { value: "1.000", label: "históricos aleatórios por teste de propriedade" },
            { value: "166", label: "testes, 23 deles no navegador" },
          ],
          what: [
            "Quadro de equipe com listas, cards, etiquetas, membros, pontos e comentários, com drag-and-drop e navegação por teclado. Cada edição é uma operação persistida no IndexedDB, o que garante uso offline e reconstrução fiel após recarregar.",
            "A tela Dois aparelhos simula um notebook e um celular editados offline, com alterações concorrentes nos mesmos cards. Na reconexão, as dez operações são aplicadas uma a uma, com o efeito de cada uma e a regra que resolveu cada conflito; as réplicas convergem, e é possível gerar novos conflitos antes de sincronizar.",
            "Abrir no celular gera um link e um QR code para o mesmo quadro, com edições sincronizadas em tempo real e as feitas offline propagadas na reconexão.",
          ],
          howIntro: "Cada edição é uma operação com relógio lógico híbrido, e o estado é uma função pura do log: réplicas com o mesmo conjunto de operações convergem, independentemente da ordem de entrega.",
          diagram: {
            input: "edição",
            label: "Pipeline: uma edição vira uma operação com relógio lógico híbrido, entra no log do IndexedDB, o quadro é calculado do log por um fold puro, e na reconexão cada lado recebe só o que falta, com a regra que decidiu cada conflito.",
          },
          pipeline: [
            {
              name: "Carimbar",
              file: "hlc.ts",
              output: "operação",
              text: "Cada operação carrega id, réplica e um relógio lógico híbrido (tempo físico, contador e id da réplica), monotônico mesmo com recuo do relógio do sistema e com desempate determinístico.",
            },
            {
              name: "Gravar",
              file: "store.ts",
              output: "IndexedDB",
              text: "A operação é gravada no log do IndexedDB antes de qualquer outro efeito, sem depender de servidor; o recarregamento reconstrói o quadro a partir do log, e o contador de alterações salvas só avança após a escrita.",
            },
            {
              name: "Calcular",
              file: "fold.ts",
              output: "quadro",
              text: "Fold puro sobre as operações: registradores last-writer-wins por campo, um registrador de posição por card, conjunto add-wins para etiquetas, comentários grow-only e tombstones na exclusão. A ordenação usa índices fracionários com o id da réplica como sufixo.",
            },
            {
              name: "Reconectar",
              file: "merge.ts",
              output: "transferências",
              text: "Vetores de versão determinam o delta a transferir, enviado em ordem de relógio. Cada passo da visualização é o fold das operações recebidas, então avançar e retroceder têm o mesmo custo.",
            },
            {
              name: "Explicar",
              file: "explain.ts",
              output: "regra",
              text: "explain() compara cada operação recebida com as concorrentes da outra réplica e identifica a regra aplicada e a vencedora, apresentadas em português ou inglês.",
            },
          ],
          decisions: [
            {
              title: "CRDT próprio, sem biblioteca",
              text: "Yjs ou Automerge resolveriam a sincronização, mas encapsulariam justamente o objeto de estudo. O pacote de merge não tem dependências de runtime (verificado no CI) e é idêntico no navegador, em workers e no Node, incluindo o SHA-256 do hash de estado.",
            },
            {
              title: "Uma regra por tipo de dado",
              text: "Título e pontos são registradores por campo; a posição, um único registrador; etiquetas, um conjunto add-wins; comentários, grow-only; e a exclusão prevalece sobre edições. Alterações em campos distintos nunca conflitam, e movimentos concorrentes nunca duplicam um card.",
            },
            {
              title: "Posição em registrador único",
              text: "Coluna e chave de ordem compartilham um registrador, conforme o trabalho de Martin Kleppmann sobre movimentação em CRDTs de lista: movimentos concorrentes elegem um vencedor em vez de duplicar o card.",
            },
            {
              title: "Estado como função do log",
              text: "Não há estado mutável fora do log, o que viabiliza testes de propriedade (toda ordem de entrega produz o mesmo hash) e a navegação no tempo da tela de dois aparelhos sem operações de undo.",
            },
            {
              title: "Servidor como réplica",
              text: "Um Cloudflare Worker com um Durable Object por quadro armazena e retransmite operações com o mesmo pacote de merge do cliente e nunca arbitra conflitos; os clientes seguem funcionando sem ele.",
            },
            {
              title: "Produto antes do mecanismo",
              text: "A primeira versão abria em uma demonstração do merge. A página inicial passou a ser o quadro, a simulação ganhou tela própria, e relógios, operações e hashes foram para a página Como sincroniza.",
            },
          ],
          testing: {
            stats: [
              { value: "143", label: "testes unitários e de propriedade (Vitest)" },
              { value: "23", label: "testes no navegador (Playwright)" },
            ],
            text: "Lint, checagem de tipos, testes, build e testes end-to-end rodam no CI a cada push e pull request:",
            items: [
              "convergência: edições e sincronizações parciais aleatórias, com entregas embaralhadas e duplicadas produzindo o mesmo hash SHA-256 (1.000 casos), sem card em duas listas;",
              "índices fracionários: sempre há chave entre vizinhas, e inserções concorrentes recebem chaves distintas;",
              "cenário de dois aparelhos: dez transferências em ordem de relógio, a regra de cada conflito e estados finais idênticos;",
              "SHA-256 validado contra os vetores da FIPS 180-4;",
              "no navegador: persistência de criação, movimento por teclado e renomeação após recarregar; quadros idênticos na simulação; e sincronização ao vivo entre duas abas e um celular emulado, inclusive após edições offline.",
            ],
          },
          limitations: [
            "Sem autenticação: o link concede leitura e escrita. Limite de 5.000 edições e 20 telas por quadro, com expiração 30 dias após a última edição.",
            "Posição em last-writer-wins: entre movimentos concorrentes, um é descartado por decisão de projeto, para evitar duplicação.",
            "Numeração local (TB-n): réplicas offline podem repetir o rótulo, sem colisão de identidade.",
            "Workspace único, persistido no navegador.",
          ],
        },
      },
      {
        name: "Terrassic",
        slug: "terrassic",
        kicker: "Mod de Minecraft",
        accent: "#E0A13C",
        hobby: true,
        coverCaption: "Um predador à espreita na mata.",
        description: "Mod de sobrevivência no Cretáceo para Minecraft, publicado no CurseForge: 28 espécies em escala real, com manadas, duelos, ninhos, domesticação e montaria. Modelos, texturas e animações próprios, gerados em Python, e wiki em três idiomas.",
        stack: ["Java", "Python", "GeckoLib", "Architectury", "Blockbench", "Three.js"],
        demoUrl: "https://terrassic.vercel.app",
        demoLabel: "Abrir site",
        moreLinks: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/terrassic" }],
        codeUrl: "https://github.com/RodrigoGomesDev/terrassic",
        page: {
          lead: "Fauna do Cretáceo Superior em Minecraft, com modelos, comportamento e arte próprios.",
          facts: [
            { value: "28", label: "espécies" },
            { value: "1 m", label: "por bloco, na escala do maior fóssil" },
            { value: "1.600+", label: "downloads no CurseForge" },
            { value: "2", label: "versões do Minecraft: 1.20.1 e 1.21.1" },
          ],
          what: [
            "Cretáceo Superior no Minecraft: Tyrannosaurus, Triceratops, Spinosaurus, Quetzalcoatlus, Mosasaurus e outros, cada espécie com modelo, paleta, animações, ninho e vocalizações próprios. Um bloco equivale a um metro, na escala do maior fóssil bem documentado.",
            "Comportamento por espécie: manadas com sentinela e fuga coordenada, caça em bando à presa mais fraca, duelos entre rivais e cuidado com os ovos. Domesticação por zarabatana ou desde o ovo, montaria em terra, água e ar, além de construção primitiva, Caderno de Campo e regras de mundo configuráveis em jogo.",
          ],
          attribution: { text: "Projeto independente, sem vínculo com a Mojang ou a Microsoft.", links: [] },
          gallery: [
            { src: "/hobby/terrassic-herd.jpg", caption: "Uma manada de Gallimimus foge de um Carnotaurus." },
            { src: "/hobby/terrassic-nest.jpg", caption: "Um Protoceratops defende o ninho de um Velociraptor." },
            { src: "/hobby/terrassic-beach.jpg", caption: "Um bando de Velociraptors em volta de um Pteranodon caído." },
          ],
        },
      },
      {
        name: "My Little Pony TCG",
        slug: "pony-tcg",
        kicker: "Jogo de cartas",
        accent: "#F58AC6",
        hobby: true,
        coverCaption: "Pacote aberto e cartas reveladas.",
        description: "Jogo de colecionar cartas de My Little Pony nos moldes do Pokémon TCG Pocket, com pacotes em 3D, coleção, missões, loja e conquistas, no Android e na web. Cartas da Kayou.",
        stack: ["TypeScript", "React", "Three.js", "Capacitor", "Cloudflare D1", "Zustand"],
        demoUrl: "https://rodrigogomesdev-com.vercel.app/demos/pony-tcg/index.html?lang=pt",
        demoLabel: "Jogar",
        page: {
          lead: "Adaptação digital de um TCG físico: abertura de pacotes em 3D e coleção de cartas.",
          facts: [
            { value: "2.908", label: "cartas" },
            { value: "16", label: "coleções" },
            { value: "6 h", label: "por pacote gratuito" },
            { value: "1%", label: "de chance de um pacote só com raras" },
          ],
          what: [
            "Um pacote a cada 6 horas, acumulando até 4. A abertura passa por escolha da coleção, rotação do pacote, corte na linha e revelação das cinco cartas, com iluminação, som e ritmo conforme a raridade.",
            "Álbum com filtros, missões diárias, conquistas, loja para cartas repetidas, Escolha Mágica e perfil em formato de carteirinha. A versão web é o mesmo app, com o catálogo completo e progresso salvo no navegador.",
          ],
          gallery: [
            { src: "/projects/pony-tcg/title.webp", caption: "Tela inicial." },
            { src: "/projects/pony-tcg/home.webp", caption: "Seleção do pacote diário." },
            { src: "/projects/pony-tcg/tear.webp", caption: "Corte do pacote por gesto." },
            { src: "/projects/pony-tcg/card.webp", caption: "Carta Coroa, o nível máximo de raridade." },
            { src: "/projects/pony-tcg/album.webp", caption: "Coleção." },
            { src: "/projects/pony-tcg/missions.webp", caption: "Missões diárias." },
            { src: "/projects/pony-tcg/shop.webp", caption: "Conversão de repetidas em brilhos." },
            { src: "/projects/pony-tcg/profile.webp", caption: "Carteirinha de colecionador." },
          ],
          attribution: {
            text: "As cartas são da Kayou e My Little Pony é da Hasbro. Este é um projeto de fã, sem fins comerciais e sem vínculo com nenhuma das duas. Os sons são da Kenney, em domínio público (CC0).",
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
        kicker: "App da casa",
        accent: "#F0A12C",
        hobby: true,
        description: "App de gestão doméstica compartilhada: despensa e compras, cardápio semanal por pessoa, marmitas, tarefas, contas e cuidados com pets, com notificações e sincronização offline.",
        stack: ["TypeScript", "Next.js", "React", "Supabase", "Tailwind CSS", "Web Push"],
        demoUrl: "https://www.toca.work",
        demoLabel: "Abrir app",
        page: {
          lead: "Despensa, cardápio, rodízio de tarefas e orçamento mensal para quem divide a casa.",
          facts: [
            { value: "64", label: "versões publicadas" },
            { value: "9", label: "módulos opcionais" },
            { value: "3", label: "temas: dia, noite e rosa" },
            { value: "35", label: "telas" },
          ],
          what: [
            "Módulos ativados por casa. A despensa acompanha o estoque e gera a lista de compras; o cardápio planeja café, almoço e jantar por pessoa, com alerta de ingredientes faltantes; as tarefas seguem rodízio; as contas consolidam o saldo mensal; e um assistente interpreta comandos em linguagem natural.",
            "A interface usa vidro translúcido sobre uma parede com luz de janela, noturna no tema escuro, com desfoque em cartões, barra inferior e folhas. PWA instalável, com versão Android e armazenamento local para uso offline.",
          ],
          gallery: [
            { src: "/projects/toca/light-hoje.webp", caption: "Hoje: próximos itens e pendências." },
            { src: "/projects/toca/light-despensa.webp", caption: "Despensa e itens em falta." },
            { src: "/projects/toca/light-folha.webp", caption: "Detalhe de item em folha translúcida." },
            { src: "/projects/toca/light-cardapio.webp", caption: "Cardápio semanal por pessoa." },
            { src: "/projects/toca/dark-hoje.webp", caption: "Tema noturno." },
            { src: "/projects/toca/dark-compras.webp", caption: "Lista de desejos, com preço e prioridade." },
            { src: "/projects/toca/pink-despensa.webp", caption: "Tema rosa." },
            { src: "/projects/toca/pink-aparencia.webp", caption: "Seleção de tema." },
          ],
        },
      },
      {
        name: "clima-capitais",
        slug: "clima-capitais",
        kicker: "Engenharia de dados",
        accent: "#6cb4e4",
        featured: true,
        description:
          "Pipeline diário de clima e qualidade do ar das 27 capitais, com contratos e 18 checagens de qualidade, Parquet particionado e consultas DuckDB-WASM no navegador.",
        stack: ["TypeScript", "DuckDB", "Parquet", "Zod", "GitHub Actions"],
        demoUrl: "https://rodrigogomesdev.github.io/clima-capitais/",
        codeUrl: "https://github.com/RodrigoGomesDev/clima-capitais",
        page: {
          lead: "Pipeline de ponta a ponta, com contratos de dados, data lake versionado e dashboard sem backend.",
          facts: [
            { value: "27", label: "capitais" },
            { value: "2", label: "APIs do Open-Meteo" },
            { value: "18", label: "checagens de qualidade por dia" },
            { value: "06:17", label: "execução diária, horário de Brasília" },
          ],
          what: [
            "Coleta diária do clima e da qualidade do ar do dia anterior nas 27 capitais. Um workflow agendado no GitHub Actions extrai do Open-Meteo, valida contra contratos e regras de qualidade, grava em um data lake Parquet particionado por dia com DuckDB, recalcula modelos SQL (médias de 7 dias, anomalias, rankings) e versiona o snapshot no repositório.",
            "O dashboard consulta os arquivos Parquet diretamente no navegador via DuckDB-WASM. Cada painel expõe o SQL e o tempo de execução, e um console aceita consultas livres sobre as views daily, hourly, rolling_7d, anomalies e rankings.",
          ],
          howIntro:
            "Execução diária em quatro etapas, seguida do redeploy do dashboard. A agregação considera o dia civil local de cada capital.",
          diagram: {
            input: "Open-Meteo",
            label: "Pipeline: os dados do Open-Meteo são extraídos, validados, carregados em Parquet, transformados por modelos SQL e publicados num dashboard que roda no navegador, tudo dentro de uma execução diária do GitHub Actions.",
            frame: "GitHub Actions · todo dia às 06:17 (horário de Brasília)",
          },
          pipeline: [
            {
              name: "Extrair",
              file: "src/extract",
              output: "JSON",
              text: "Uma requisição por capital e API cobre toda a janela (dia ou backfill), com concorrência máxima de 4. Erros de rede, timeouts, 429 e 5xx têm retry com backoff exponencial e jitter, respeitando Retry-After; os demais 4xx falham na hora.",
            },
            {
              name: "Validar",
              file: "src/validate",
              output: "linhas",
              text: "Contratos zod nas respostas brutas e nas linhas de saída, seguidos de 18 checagens diárias: contrato, completude, faixas físicas, unicidade, consistência entre diário e horário e atualidade. Um dia reprovado não é carregado, mas gera relatório, e a execução falha.",
            },
            {
              name: "Carregar",
              file: "src/load",
              output: "Parquet",
              text: "Linhas validadas passam pelo appender do DuckDB para Parquet zstd, um arquivo por dia e dataset em date=AAAA-MM-DD/, com escrita atômica e substituição apenas quando o SHA-256 muda.",
            },
            {
              name: "Transformar",
              file: "sql/*.sql",
              output: "marts",
              text: "Modelos em SQL DuckDB executados em ordem: médias móveis de 7 dias de calendário, z-score de cinco métricas contra os 30 dias anteriores da capital e rankings diários determinísticos, exportados como marts Parquet e um JSON de cabeçalho.",
            },
            {
              name: "Publicar",
              file: "pages.yml",
              output: "navegador",
              text: "Mudanças geram o commit \"data: snapshot DATA (N rows, M checks passed)\", e o workflow do Pages reconstrói o dashboard com o data lake; sem mudanças, não há commit.",
            },
          ],
          layout: {
            title: "O data lake",
            text: "Armazenamento no próprio repositório: cada snapshot é um commit comparável por diff.",
            tree: `data/
├── hourly/date=2026-12-17/part.parquet   648 linhas (27 × 24 h)
├── daily/date=2026-12-17/part.parquet     27 linhas
├── quality/2026-12-17.json                relatório das checagens do dia
├── marts/rolling_7d.parquet               médias móveis de 7 dias
├── marts/anomalies.parquet                z-scores contra 30 dias
├── marts/rankings.parquet                 rankings diários
└── manifest.json                          partições, linhas, SHA-256`,
          },
          decisions: [
            {
              title: "Idempotente por construção",
              text: "Partições são sempre substituídas por inteiro, nunca acrescidas. Linhas ordenadas pela chave, DuckDB em thread única com opções fixas de Parquet e nenhum dado dependente de horário garantem saída idêntica byte a byte; com SHA-256 igual, o arquivo é mantido e o reprocessamento não gera diff.",
            },
            {
              title: "Contratos nas duas pontas",
              text: "Contratos de origem validam cada resposta (variáveis presentes, timestamps bem formados, séries alinhadas a time); uma capital em violação é descartada e reportada, sem carga parcial. Os contratos do data lake são estritos e fixados na schema_version, rejeitando chaves desconhecidas.",
            },
            {
              title: "Partições por dia local",
              text: "Particionamento Hive por date=AAAA-MM-DD, um arquivo por dia: reprocessamento e backfill se resumem a substituir um arquivo. O dia segue o fuso de cada capital (Rio Branco, UTC-5), e a execução às 06:17 de São Paulo garante o dia encerrado em todo o país.",
            },
            {
              title: "DuckDB no navegador",
              text: "O DuckDB-WASM registra cada Parquet sob o caminho do data lake, reutilizando as views e o layout Hive do pipeline. Os arquivos, de dezenas de KB, são baixados por GET simples, com as partições horárias carregadas em paralelo sob demanda.",
            },
            {
              title: "Diagnóstico de falhas",
              text: "Checagens reprovadas listam os valores problemáticos (AC 2026-12-05T03:00 temperature_c=57.2) no resumo do job, permitindo depurar sem baixar artefatos. Relatórios sem timestamps só mudam quando os dados mudam.",
            },
            {
              title: "Evolução de schema",
              text: "Cada linha carrega schema_version e as leituras usam union_by_name, o que torna colunas novas retrocompatíveis. Mudanças incompatíveis incrementam a versão e reescrevem o histórico por backfill ou migração SQL, partição a partição.",
            },
          ],
          testing: {
            stats: [
              { value: "60", label: "testes (Vitest)" },
              { value: "0", label: "chamadas HTTP reais (APIs mockadas)" },
            ],
            text: "Cobertura de todas as camadas, incluindo as garantias de idempotência:",
            items: [
              "cliente HTTP: retry com backoff e jitter, Retry-After, sem retry nos demais 4xx, timeout de requisições penduradas e limite de concorrência;",
              "contratos: rejeição de respostas malformadas, descarte justificado de capital inválida e recorte do dia local em respostas de vários dias;",
              "checagens de qualidade: reprovação com o valor problemático e relatório determinístico;",
              "data lake: arquivos idênticos byte a byte na reexecução, independência da ordem de entrada e substituição da partição quando a origem muda;",
              "pipeline: reexecução sem alterações após backfill; dia reprovado não carregado, com relatório;",
              "modelos SQL: janelas sobre dias de calendário, anomalia detectada sem falsos positivos, rankings determinísticos e idempotência.",
            ],
          },
          limitations: [
            "Dados modelados, não medidos: clima dos modelos de previsão do Open-Meteo e qualidade do ar das previsões globais do CAMS (cerca de 40 km). Adequados a comparações e tendências, não substituem estações locais.",
            "Uma única coordenada por capital, sem média espacial.",
            "O Open-Meteo pode revisar dias recentes; o reprocessamento atualiza a partição, e o histórico não é imutável.",
            "Backfill limitado aos cerca de 92 dias mantidos pelos endpoints.",
            "Download do engine DuckDB (cerca de 8 MB comprimidos) no primeiro acesso.",
            "Sem z-score nos 14 primeiros dias, por falta de baseline.",
          ],
          attribution: {
            text: "Dados de clima de Open-Meteo.com, sob a licença CC BY 4.0. Dados de qualidade do ar da Air Quality API do Open-Meteo, baseados no Copernicus Atmosphere Monitoring Service (CAMS). Os dados do repositório são derivados dessas fontes e compartilhados nos mesmos termos da CC BY 4.0.",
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
        kicker: "Banco de dados",
        description:
          "Motor SQL em TypeScript implementado do zero: parser, planner, otimizador com predicate pushdown e hash join e executor Volcano, consultando CSVs no navegador.",
        stack: ["TypeScript", "React", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/tinysql/",
        codeUrl: "https://github.com/RodrigoGomesDev/tinysql",
        page: {
          lead: "Do texto SQL às linhas: lexer, parser, planner, otimizador e executor rodando no navegador.",
          what: [
            "Planejamento, otimização e execução de SQL sobre tabelas em memória, sem banco de dados, parser ou biblioteca SQL de terceiros: do lexer ao executor, todas as etapas são implementação própria.",
            "A demo aceita CSVs ou os datasets incluídos (filmes, avaliações e países), suporta JOINs, GROUP BY, HAVING e agregações e exibe o plano efetivamente executado, com a cardinalidade de cada operador. Todo o processamento é client-side.",
          ],
          howIntro: "Cinco estágios, cada um em um módulo de src/core.",
          diagram: {
            input: "SQL",
            label: "Pipeline: o texto SQL passa pelo lexer, parser, planner, otimizador e executor, que devolve as linhas.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Tokenização em palavras-chave, identificadores, literais e operadores com source spans; um modo tolerante, sem exceções, alimenta o syntax highlighting do editor.",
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
              text: "Resolução de nomes no catálogo, validação de agregações e GROUP BY, inferência dos tipos de saída e geração do plano lógico.",
            },
            {
              name: "Otimizador",
              file: "optimizer.ts",
              output: "plano otimizado",
              text: "Otimizador por regras: constant folding, predicate pushdown até o scan (exceto no lado direito de um LEFT JOIN), projection pruning e conversão de cross join com igualdade em hash join.",
            },
            {
              name: "Executor",
              file: "executor.ts",
              output: "linhas",
              text: "Modelo Volcano com operadores como generators em pull, o que garante early termination no LIMIT; hash join em igualdades e hashing para GROUP BY e DISTINCT.",
            },
          ],
          decisions: [
            {
              title: "Ids estáveis para colunas",
              text: "Colunas são identificadas por id, não por posição, e o otimizador reposiciona filtros e projeções sem renumeração.",
            },
            {
              title: "Execução pull-based com generators",
              text: "Generators do JavaScript expressam o modelo Volcano com mínima cerimônia e dão early termination ao LIMIT sem código adicional.",
            },
            {
              title: "Expressões compiladas uma vez",
              text: "Expressões viram closures com colunas pré-resolvidas, reduzindo o custo por linha a chamadas de função.",
            },
            {
              title: "Diagnósticos precisos",
              text: "Erros de sintaxe, semântica e execução indicam linha, coluna e trecho com caret, além de sugestões por distância de edição.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core não importa DOM nem React (regra do ESLint): o mesmo motor roda na demo, nos testes e neste site.",
            },
          ],
          testing: {
            stats: [
              { value: "290", label: "testes (Vitest)" },
              { value: "~98%", label: "de cobertura de statements do motor" },
            ],
            text: "Testes unitários por estágio e end-to-end do pipeline completo:",
            items: [
              "lexer e parser, incluindo precedência de operadores e todos os caminhos de erro de sintaxe, com checagem de linha e coluna;",
              "semântica de expressões: lógica de três valores com NULL, LIKE, IN e todas as funções escalares;",
              "ordenação, DISTINCT, LIMIT/OFFSET, casos de borda de agregação e joins inner, left, cross, self e de três tabelas;",
              "cada regra do otimizador e a equivalência de resultados entre planos otimizados e não otimizados;",
              "consultas end-to-end nos datasets da demo, conferidas contra cálculos em JavaScript puro.",
            ],
          },
          limitations: [
            "Só SELECT: sem INSERT/UPDATE, subconsultas, CTEs, funções de janela, UNION ou joins RIGHT/FULL.",
            "Sem CAST nem tipo de data nativo; datas são strings ISO, suficientes para comparações e SUBSTR.",
            "O otimizador é baseado em regras, não em custo: a ordem dos joins segue a consulta e a tabela hash é sempre montada com a entrada da direita.",
            "Execução em memória na thread principal; arquivos grandes exigiriam Web Worker e armazenamento colunar.",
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
      {
        name: "kiwi",
        slug: "kiwi-lang",
        kicker: "Compilador",
        description:
          "Linguagem estaticamente tipada com compilador próprio que emite WebAssembly binário, com type checker e diagnósticos com sugestão de correção.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
        demoUrl: "https://rodrigogomesdev.github.io/kiwi-lang/",
        codeUrl: "https://github.com/RodrigoGomesDev/kiwi-lang",
        page: {
          lead: "Do código-fonte ao binário WebAssembly, sem toolchain externa.",
          what: [
            "Tipos int, float e bool; let imutável e var mutável; inferência de tipos locais; recursão; if como expressão; laços while e for sobre intervalos; e operadores lógicos com curto-circuito. O compilador produz um módulo WebAssembly 1.0 sem wabt, binaryen ou LLVM, codificando LEB128, seções e opcodes.",
            "Playground com CodeMirror, diagnósticos inline e inspeção de saída, tokens, AST tipada, WAT e hexdump por seção. Tempo de compilação e tamanho do módulo atualizam em tempo real, e a execução roda em Web Worker com timeout de 5 s.",
          ],
          howIntro:
            "Quatro estágios de compilação, cada um em um módulo de src/core, e execução no engine WebAssembly do navegador.",
          diagram: {
            input: "código",
            label: "Pipeline: o código Kiwi passa pelo lexer, parser, type checker e gerador de código, que escreve os bytes .wasm que o runtime executa para produzir a saída do programa.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Pontuação reconhecida por maximal munch; literais de caractere como 'a' são int, e caracteres inválidos são reportados sem interromper a análise.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Descida recursiva para comandos e precedence climbing (Pratt) para expressões, com panic-mode recovery até o próximo comando.",
            },
            {
              name: "Checker",
              file: "checker.ts",
              output: "AST tipada",
              text: "Duas passagens: coleta de assinaturas, que permite qualquer ordem de declaração e recursão mútua, e verificação dos corpos, anotando na AST os tipos e slots de locais.",
            },
            {
              name: "Codegen",
              file: "codegen.ts",
              output: ".wasm",
              text: "Emissão das instruções a partir da AST tipada e montagem das seções type, import, function, export, code e name por um encoder LEB128 próprio (wasm/encoding.ts).",
            },
            {
              name: "Runtime",
              file: "runtime.ts",
              output: "saída",
              text: "WebAssembly.instantiate com imports do host (print_int, print_float, print_bool, putc), execução de main e tradução de traps, como divisão por zero, em mensagens.",
            },
          ],
          decisions: [
            {
              title: "Emissão binária direta",
              text: "O formato binário é emitido sem passar por WAT e ferramentas externas; a aba WAT usa um disassembler próprio sobre os bytes gerados, com os nomes da seção name.",
            },
            {
              title: "Laços como block, loop, block",
              text: "Cada laço é rebaixado para block, loop e block, o que reduz break e continue a br para rótulos fixos.",
            },
            {
              title: "Lowering com semântica preservada",
              text: "a && b é rebaixado para if, avaliando b só quando necessário; o limite superior do for é avaliado uma vez, em um local oculto; e int(x) usa i32.trunc_sat_f64_s, saturando NaN e valores fora do intervalo em vez de gerar trap.",
            },
            {
              title: "Tipos never e error",
              text: "O tipo never representa código divergente (um if cujos ramos retornam), e o tipo error contém cascatas de diagnóstico. Após expressões never, o codegen emite unreachable para manter o módulo válido.",
            },
            {
              title: "Diagnósticos com correção sugerida",
              text: "Todo diagnóstico traz linha, coluna e caret, muitos com dicas como \"did you mean `count`?\" ou \"convert with `float(...)`\", e o checker prossegue após erros, reportando vários problemas de uma vez.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core não importa DOM nem React (regra do ESLint): o compilador se comporta de forma idêntica no Node, em workers e no navegador.",
            },
          ],
          testing: {
            stats: [{ value: "125", label: "testes (Vitest)" }],
            text: "Testes por componente e execução end-to-end de programas:",
            items: [
              "lexer e parser, incluindo precedência e a recuperação que reporta vários erros de sintaxe de uma vez;",
              "erros de tipo, incluindo as sugestões \"did you mean …?\" para nomes desconhecidos;",
              "codificação LEB128 e o disassembler;",
              "end-to-end: compilação, instanciação e verificação da saída, incluindo recursão, recursão mútua e erros de execução (divisão por zero, stack overflow);",
              "todos os programas de exemplo do playground.",
            ],
          },
          limitations: [
            "Sem strings, arrays ou structs (saída de texto via putc). Próximos passos: memória linear, arrays de tamanho fixo e strings em data segments.",
            "Sem globais ou constantes de topo; todo código reside em funções.",
            "Sem passes de otimização; constant folding restrito a literais negativos.",
            "while e for são statements, sem valor, e não há loop com break valorado.",
            "Intervalos inclusivos até 2147483647 não terminam, por overflow do contador.",
            "Timeout de 5 s no playground.",
          ],
        },
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        kicker: "Autômatos",
        description:
          "Compilador de expressões regulares via construção de Thompson, construção de subconjuntos e minimização de Moore, com visualização e simulação dos autômatos.",
        stack: ["TypeScript", "React", "SVG"],
        demoUrl: "https://rodrigogomesdev.github.io/regex-automata/",
        codeUrl: "https://github.com/RodrigoGomesDev/regex-automata",
        page: {
          lead: "De padrões a autômatos: NFA, DFA e DFA mínimo construídos, desenhados e simulados.",
          what: [
            "Um padrão como (a|b)*abb é compilado pelo pipeline clássico: construção de Thompson (NFA), construção de subconjuntos (DFA) e algoritmo de Moore (DFA mínimo). Lexer, parser e construções são implementação própria; o RegExp do JavaScript serve apenas de oráculo nos testes.",
            "A demo exibe AST e autômatos lado a lado, com a contagem de estados por etapa (NFA 14 → DFA 5 → mínimo 4 no exemplo), simulação passo a passo com estados ativos, transição e caractere destacados, e todas as ocorrências em um texto de teste. Padrão e entrada são codificados na URL.",
          ],
          howIntro: "Cinco estágios, do padrão ao DFA mínimo, cada um em um módulo de src/core.",
          diagram: {
            input: "padrão",
            label: "Pipeline: o padrão passa pelo lexer, pelo parser, pela construção de Thompson, pela construção de subconjuntos e pela minimização de Moore, que produz o DFA mínimo.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Tokenização; classes, escapes e . são resolvidos em CharSets, intervalos ordenados e disjuntos de code units UTF-16.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Descida recursiva (alternância → concatenação → repetição → átomo) com source spans, para erros posicionais como \"Nothing to repeat at position 2\".",
            },
            {
              name: "Thompson",
              file: "nfa.ts",
              output: "ε-NFA",
              text: "ε-NFA com um estado inicial e um de aceitação; ^ e $ são asserções de largura zero, atravessadas pelo fecho-ε apenas quando satisfeitas.",
            },
            {
              name: "Subconjuntos",
              file: "dfa.ts",
              output: "DFA",
              text: "O alfabeto é particionado em classes disjuntas (alphabet.ts), de modo que [a-z] é uma única transição. Cada conjunto de estados do NFA torna-se um estado do DFA, de aceitação ou de aceitação apenas no fim da entrada, o que implementa $.",
            },
            {
              name: "Moore",
              file: "dfa.ts",
              output: "DFA mínimo",
              text: "Refinamento de partições, com estado morto explícito, até o ponto fixo; estados que não levam à aceitação são removidos, e os demais renumerados em BFS.",
            },
          ],
          decisions: [
            {
              title: "Semântica leftmost-longest",
              text: "findAll adota a semântica leftmost-longest (POSIX), natural a um DFA. O match completo é uma única passada pelo DFA mínimo.",
            },
            {
              title: "Animação guiada pelo NFA",
              text: "simulateNfa registra o conjunto de estados ativos por posição, e a animação expõe o processo de decisão, não apenas o resultado.",
            },
            {
              title: "Classes de símbolos em vez de caracteres",
              text: "Particionar o espaço de code units nos limites dos intervalos mantém o DFA compacto e os diagramas legíveis, mesmo com \\w ou classes negadas.",
            },
            {
              title: "Construção limitada",
              text: "A construção de subconjuntos, potencialmente exponencial, é limitada a 5.000 estados, com aviso em vez de travamento da aba.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core expõe uma API enxuta (new Regex(p).matches, findAll, compile com estatísticas), e o ESLint veda imports de UI e acesso ao DOM.",
            },
          ],
          testing: {
            stats: [
              { value: "139", label: "testes (Vitest)" },
              { value: "~99%", label: "de cobertura de linhas de src/core" },
            ],
            text: "Testes por estágio (char sets, lexer, parser e posições de erro, NFA, partição do alfabeto, DFA, minimização, matching e traces) e uma suíte property-based com seed fixa, que verifica:",
            items: [
              "equivalência do match completo com new RegExp('^(?:p)$');",
              "concordância com RegExp.prototype.test sobre a existência de match;",
              "primeira ocorrência no mesmo índice de RegExp.exec, nunca mais curta e sempre válida;",
              "aceitação idêntica entre NFA, DFA e DFA mínimo;",
              "minimização que nunca acrescenta estados e é idempotente.",
            ],
          },
          limitations: [
            "Sem capturas, backreferences, lookaround, quantificadores lazy ou word boundaries, que excedem um DFA puro; lazy e lookaround são rejeitados com erro explícito.",
            "Leftmost-longest em vez de leftmost-first: a|ab em \"ab\" casa \"ab\" aqui e \"a\" no JavaScript; existência e início do match coincidem.",
            "Sem flags (i, m, s, u); matching sobre code units UTF-16, como um RegExp sem flags.",
            "Explosão exponencial em padrões como (a|b)*a(a|b){12}, contida no limite de 5.000 estados. Um DFA lazy seria o próximo passo.",
            "findAll reinicia o DFA em cada posição: O(n²) no pior caso.",
            "NFAs com centenas de estados são desenhados corretamente, mas ficam densos.",
          ],
        },
      },
      {
        name: "json2types",
        slug: "json2types",
        kicker: "Ferramenta para devs",
        description:
          "Inferência de tipos TypeScript, schemas Zod e JSON Schema a partir de múltiplas amostras JSON, com opcionais, unions e enums, verificada por compilação nos testes.",
        stack: ["TypeScript", "Zod", "React"],
        demoUrl: "https://rodrigogomesdev.github.io/json2types/",
        codeUrl: "https://github.com/RodrigoGomesDev/json2types",
        page: {
          lead: "Amostras JSON convertidas em contratos TypeScript, Zod e JSON Schema, em tempo real no navegador.",
          what: [
            "Diferentemente de conversores de documento único, o json2types unifica múltiplas amostras: campos ausentes tornam-se opcionais, null vira | null, tipos conflitantes geram unions, códigos repetidos viram enum e objetos estruturalmente idênticos compartilham um tipo nomeado.",
            "Aceita objeto, array, NDJSON ou documentos concatenados. Datas, e-mails, UUIDs e URLs mapeiam para validadores Zod e formatos JSON Schema, e a aba de validação constrói o schema Zod em runtime para verificar todas as amostras. Erros de JSON indicam linha, coluna e caret.",
          ],
          howIntro:
            "Cinco estágios do texto ao código, com um modelo intermediário declarativo e um emissor por formato em src/core.",
          diagram: {
            input: "JSON",
            label: "Pipeline: o texto JSON é lido em amostras, combinado num formato único, transformado num tipo preliminar, nomeado num modelo e emitido como TypeScript, Zod e JSON Schema.",
          },
          pipeline: [
            {
              name: "Leitura",
              file: "parse.ts",
              output: "amostras",
              text: "Um scanner delimita os documentos e reporta erros de sintaxe com precisão; a decodificação usa JSON.parse.",
            },
            {
              name: "Shape",
              file: "shape.ts",
              output: "Shape",
              text: "Cada valor é abstraído em um Shape: contadores por primitivo e slots para strings (valores distintos e formatos), arrays e objetos (shape e frequência por chave). O join combina shapes slot a slot.",
            },
            {
              name: "Decisão",
              file: "infer.ts",
              output: "rascunho",
              text: "Um campo é opcional quando presente em menos objetos que o pai, anulável se houve null e union quando há mais de um slot preenchido; strings são classificadas como formato, enum ou string.",
            },
            {
              name: "Nomes",
              file: "infer.ts",
              output: "Model",
              text: "Assinaturas estruturais, invariantes à ordem das chaves, deduplicam tipos, nomeados pela primeira chave em que ocorrem (shipping_address → ShippingAddress, items → Item), com o nome do pai em colisões (CartItem).",
            },
            {
              name: "Emissão",
              file: "emit-*.ts",
              output: "código",
              text: "Renderização em TypeScript, Zod ou JSON Schema (draft 2020-12), com definições bottom-up na ordem que o Zod exige.",
            },
          ],
          decisions: [
            {
              title: "Merge como reticulado",
              text: "O join é associativo e comutativo, a menos da ordem das chaves: o resultado independe da ordem e do agrupamento das amostras.",
            },
            {
              title: "Formatos alinhados aos validadores",
              text: "A detecção de date-time, date, e-mail, UUID e URL replica os padrões do Zod: todo valor classificado passa no validador gerado.",
            },
            {
              title: "Um modelo, vários emissores",
              text: "O Model é uma representação serializável, renderizada de forma independente pelos emissores TypeScript, Zod e JSON Schema, sem tocar na inferência.",
            },
            {
              title: "Validação sem eval",
              text: "A validação constrói o schema Zod a partir do modelo em runtime, sem eval do código gerado.",
            },
            {
              title: "Saída configurável",
              text: "interface ou type, opcionais compatíveis com exactOptionalPropertyTypes, readonly, export e limiar de enum, persistidos em localStorage.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core independe de DOM e React: inferência e emissão são as mesmas na demo e nos testes.",
            },
          ],
          testing: {
            stats: [{ value: "150", label: "testes (Vitest)" }],
            text: "Testes unitários de parser, formatos, nomes, reticulado, inferência e saída exata dos emissores, além da verificação end-to-end do código gerado:",
            items: [
              "TypeScript compilado com a compiler API junto às amostras, em cada estilo de declaração (inclusive exactOptionalPropertyTypes), sem diagnósticos; amostras contraditórias devem falhar;",
              "Zod checado contra o pacote real, com tipos inferidos mutuamente atribuíveis à saída TypeScript e validação das amostras em execução;",
              "JSON Schema compilado com Ajv (draft 2020-12, strict, formats) validando as amostras;",
              "as mesmas verificações em todos os exemplos da demo.",
            ],
          },
          limitations: [
            "Enum por heurística (códigos curtos repetidos), com limiar ajustável e opção de desativar.",
            "Objetos na mesma posição são unificados; unions discriminadas por campo ainda não são detectadas.",
            "Chaves dinâmicas, como IDs, são tipadas como fixas, não como Record<string, T>.",
            "Sem inferência de formatos numéricos (int32, int64, intervalos) ou padrões de string.",
            "Sem detecção de recursão: cada nível de aninhamento gera seu próprio tipo.",
            "Inferência na thread principal, com impacto na digitação em entradas de vários MB.",
          ],
        },
      },
    ],
    page: {
      back: "Todos os projetos",
      what: "Visão geral",
      how: "Arquitetura",
      decisions: "Decisões técnicas",
      testing: "Testes",
      limitations: "Limitações",
      source: "Fonte dos dados",
      links: "Links",
      console: {
        title: "Console interativo",
        intro: "O motor em execução nesta página, sobre as tabelas de exemplo movies, ratings e countries.",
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
  cube: {
    label: "Cubo mágico desenhado em caracteres ASCII, girando devagar. Arraste para girá-lo.",
  },
  kov: {
    title: "Kov",
    kicker: "Minha IDE",
    description:
      "IDE para desenvolvimento com agentes de IA, feita sobre o T3 Code, com painel PostgreSQL e SQL assistido, cliente HTTP, servidor MCP, troca de contas e identidade próprios.",
    stack: ["TypeScript", "React", "Effect", "Electron", "PostgreSQL", "MCP"],
    accent: "#A56BE0",
    details: "Detalhes",
    code: "Código",
    page: {
      back: "Voltar",
      tagline: "Minha IDE para programar com agentes de IA.",
      lead: "IDE de uso diário: agentes em sessões paralelas, isoladas por projeto e branch, com diff, terminal, banco de dados e APIs no mesmo ambiente.",
      origin: "O Kov parte do T3 Code, um projeto open source. Sobre ele, construí o painel de banco de dados com IA, o cliente HTTP, o servidor MCP que dá aos agentes acesso aos dados, a troca de contas no meio da conversa e a identidade visual.",
      shotsTitle: "Interface",
      heroAlt: "Telas do Kov em perspectiva (conversa com diff, banco de dados e cliente HTTP) sobre uma placa violeta com o logo.",
      shots: [
        { id: "conversa", label: "Conversa", alt: "Kov com a lista de projetos à esquerda, uma conversa com um agente no centro e o diff do código à direita." },
        { id: "banco", label: "Banco", alt: "Painel de banco do Kov com uma consulta SQL feita pelo agente e a grade de resultados." },
        { id: "http", label: "HTTP", alt: "Cliente HTTP do Kov com uma requisição de webhook e a resposta em JSON, ao lado da conversa." },
      ],
      builtTitle: "Recursos",
      features: [
        { title: "Banco de dados com IA", text: "Painel PostgreSQL por projeto: tabelas, editor SQL com autocomplete a partir do schema, geração e correção de consultas por IA, histórico e exportação para Excel." },
        { title: "Acesso a dados via MCP", text: "Servidor MCP próprio que expõe bancos, APIs e logs do projeto aos agentes, em modo somente leitura por padrão." },
        { title: "Cliente HTTP", text: "Requisições salvas por projeto, executadas pelo servidor em um painel ao lado da conversa." },
        { title: "Multimodelo e multiconta", text: "Claude, Codex, Cursor, OpenCode e outros provedores em uma interface, com troca de conta de LLM durante a conversa sem perda de contexto e consumo exibido a cada resposta." },
        { title: "Sessões paralelas", text: "Múltiplos agentes em paralelo, cada um em seu projeto e git worktree, com mudanças isoladas." },
        { title: "Diff, revisão e pull requests", text: "Diffs ao lado da conversa, code review de pull requests e integração com GitHub, GitLab, Bitbucket e Azure DevOps." },
        { title: "Terminal e navegador", text: "Terminal por sessão e navegador embutido para inspecionar a aplicação em desenvolvimento." },
        { title: "Orquestração de agentes", text: "Delegação de subtarefas entre agentes e agendamento de execuções." },
        { title: "Notificações e voz", text: "Notificações de conclusão ou de ação pendente e ditado por voz." },
        { title: "Temas e atalhos", text: "Temas na paleta do Kov e atalhos configuráveis." },
      ],
      soonTitle: "Roadmap",
      soon: [
        { title: "App mobile", text: "Acompanhamento e resposta das sessões pelo celular." },
        { title: "Agentes na nuvem", text: "Sessões executadas em servidor, independentes da máquina local." },
      ],
      identity: {
        title: "Identidade visual",
        text: "Identidade própria (símbolo, tipografia, cores e ícones), documentada no guia de marca abaixo.",
        boards: [
          { id: "capa", label: "Capa" },
          { id: "cores", label: "Cores" },
          { id: "tipografia", label: "Tipografia" },
          { id: "logo", label: "Logo e ícones" },
          { id: "construcao", label: "Construção do símbolo" },
          { id: "ui", label: "Design da interface" },
          { id: "prints", label: "Guia de prints" },
        ],
      },
      lightbox: {
        open: "Ampliar",
        close: "Fechar",
        prev: "Anterior",
        next: "Próxima",
        zoom: "Aproximar ou afastar",
        hint: "Clique para aproximar · arraste para mover · ← → para trocar · Esc para fechar",
        touchHint: "Toque para aproximar · use dois dedos para ampliar · deslize para trocar",
      },
      mockups: {
        title: "Aplicações",
        text: "Aplicações da marca: web, ícone no celular e no dock, notificações, splash de terminal, card de link e adesivos.",
        items: [
          { id: "aplicacoes", label: "A marca fora da IDE" },
          { id: "dia-a-dia", label: "Notebook, dock e notificações" },
          { id: "compartilhar", label: "Terminal, link e adesivos" },
        ],
      },
    },
  },
  notFound: {
    title: "Página não encontrada",
    heading: ["Ops!", "Parece que algo", "deu errado :("],
    text: ["Vou tentar resolver o quanto antes,", "mas eu só tenho asas."],
    back: "Voltar para o início",
  },
  skills: {
    title: "Tecnologias",
    groups: [
      {
        name: "IA",
        items: [
          "LLMs em produção (API da OpenAI)",
          "Saída estruturada",
          "Busca na web em pipelines de LLM",
          "Agentes e MCP",
          "Treino de modelos (PyTorch, MLX)",
          "Transformers e tokenização",
          "Fine-tuning e avaliação",
        ],
      },
      { name: "Linguagens", items: ["TypeScript", "Python", "SQL", "JavaScript", "C# (.NET)", "Swift", "PHP"] },
      { name: "Front-end", items: ["React", "Next.js", "Tailwind CSS", "tRPC", "React Query", "Zustand", "Storybook"] },
      { name: "Back-end", items: ["Node.js", "NestJS", "Supabase", "Laravel", "OAuth 2.0 / JWT"] },
      { name: "Dados", items: ["PostgreSQL", "DuckDB", "Parquet", "DuckDB-WASM", "MotherDuck", "Pipelines ETL"] },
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
    note: "Programar é a parte mais divertida do meu dia. Gosto de entender o problema a fundo, construir a solução e vê-la em uso, e levo cada entrega a sério: o trabalho é parte importante de quem sou.",
    text: "Para vagas ou projetos, fale comigo por e-mail ou LinkedIn.",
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
    skills: "Habilidades",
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
