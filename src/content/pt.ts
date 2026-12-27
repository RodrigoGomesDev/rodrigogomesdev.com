import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Rodrigo Gomes · Engenheiro de IA, Dados",
    description:
      "Engenheiro de IA em São Paulo, aplicando IA a dados: dados estruturados a partir de fontes desorganizadas, perguntas em linguagem natural sobre bancos de dados e a qualidade e o custo de pipelines com LLMs. Base em engenharia de dados e desenvolvimento full stack com TypeScript, Python e PostgreSQL.",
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
      "Aplico IA a dados: extraio dados estruturados de fontes desorganizadas, respondo perguntas sobre bancos de dados em linguagem natural e meço a qualidade e o custo de pipelines com LLMs.",
      "Minha base é engenharia de dados e desenvolvimento full stack com TypeScript, Python, Node.js, React e PostgreSQL. Como Engenheiro de Dados, integrei LLMs e busca na web à reconciliação de empresas.",
    ],
    cta: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub" },
  },
  experience: {
    title: "Experiência",
    engagement: {
      role: "Engenheiro de Software e Dados · PJ",
      period: "mai 2023 – atual",
      text: "Desde 2023 trabalho como PJ. Abaixo, cada cliente com o período do contrato.",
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
          "Desenvolvi e operei a plataforma de dados da empresa: 133 bases públicas integradas e 982 milhões de registros.",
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
        period: "abr 2025 – atual",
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
          "Cuidei do back-end dos principais portais de notícias atendidos pela agência.",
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
          "Entreguei projetos web para empresas de diferentes setores, adaptando-me à metodologia e aos prazos de cada equipe.",
        ],
        stack: [],
      },
    ],
  },
  projects: {
    title: "Projetos",
    intro:
      "Projetos pessoais. O principal é o Kov, a IDE que uso todos os dias. Os outros eu faço do zero para entender como funcionam por dentro as ferramentas que uso; os prontos têm uma demo ao vivo.",
    demo: "Abrir demo",
    code: "Código",
    details: "Detalhes",
    wip: "Em desenvolvimento",
    carousel: { label: "Projetos", prev: "Projeto anterior", next: "Próximo projeto", show: "Mostrar" },
    hobby: {
      link: "fora do expediente",
      title: "Fora do expediente: Larguei a caneta",
      intro: "Projetos que faço por diversão, sem nada a ver com o trabalho.",
      back: "Voltar ao portfólio",
      all: "Fora do expediente",
      open: "Abrir",
      scroll: "Role para abrir",
      prev: "Projeto anterior",
      next: "Próximo projeto",
      packs: { label: "Escolha um pacote", prev: "Pacote anterior", next: "Próximo pacote", play: "Trocar sozinho", pause: "Parar", series: "Série", cards: "cartas" },
      walls: { label: "Tema do app", dia: "Dia", noite: "Noite", rosa: "Rosa" },
    },
    items: [
      {
        name: "Koklo",
        slug: "koklo",
        kicker: "Navegador para Mac",
        accent: "#5FB7C9",
        featured: true,
        wip: true,
        description:
          "Um navegador para Mac feito do zero que lembra o que você leu e mostra o caminho de volta. Abas em uma barra lateral, espaços, tela dividida e busca no que já foi lido, tudo guardado só no computador. Escrito em Swift sobre o WebKit do macOS, sem dependências de terceiros.",
        stack: ["Swift", "SwiftUI", "AppKit", "WebKit", "SQLite"],
        codeUrl: "https://github.com/RodrigoGomesDev/koklo",
        page: {
          lead: "Um navegador para Mac que lembra o que você leu e mostra o caminho de volta.",
          facts: [
            {
              value: "13 mil",
              label: "linhas de Swift",
            },
            {
              value: "0",
              label: "dependências de terceiros",
            },
            {
              value: "93",
              label: "testes das regras de dados",
            },
            {
              value: "1",
              label: "banco local, em SQLite",
            },
          ],
          what: [
            "O Koklo é um navegador nativo para Mac. O motor que desenha as páginas é o WebKit que já vem no macOS; todo o resto, da barra lateral à memória, é escrito aqui, sem bibliotecas de terceiros. O nome vem do grego kokhlos, uma concha em espiral.",
            "Ele parte de um problema comum: você lê uma coisa, fecha a aba e nunca mais acha. O Koklo guarda o texto do que foi lido, encontra qualquer frase sem internet, abre a página naquele parágrafo e diz por que ela veio primeiro. Também desenha o caminho até a página atual, da busca ao último link.",
            "Para o dia a dia: abas em uma barra lateral, pastas, espaços, tela dividida, um campo só para tudo e abas paradas que devolvem a memória do computador. O projeto está em desenvolvimento.",
          ],
          gallery: [
            {
              src: "/projects/koklo/new-tab.jpg",
              caption: "A nova aba: os sites mais abertos, o rastro do dia, o que continuar de ontem e o que ficou para depois.",
            },
            {
              src: "/projects/koklo/memory.jpg",
              caption: "A Memória acha uma frase já lida e explica por que aquela página veio primeiro.",
            },
            {
              src: "/projects/koklo/field.jpg",
              caption: "Um campo só para endereço, busca, o que já foi lido e comandos.",
            },
          ],
          howIntro: "O que você lê passa por quatro passos, todos dentro do computador.",
          diagram: {
            input: "página aberta",
            label: "Da página aberta até a resposta: leitura, índice, busca e pergunta.",
            frame: "tudo no Mac",
          },
          pipeline: [
            {
              name: "leitura",
              file: "Scripts.swift",
              output: "parágrafos",
              text: "Uma página conta como lida depois de 15 segundos na tela ou de passar da metade da rolagem. O texto é guardado parágrafo por parágrafo.",
            },
            {
              name: "índice",
              file: "Store.swift",
              output: "SQLite + FTS5",
              text: "Os parágrafos vão para um índice de texto do SQLite que ignora acentos. Partes de endereço depois do # contam como a mesma página.",
            },
            {
              name: "busca",
              file: "Memory.swift",
              output: "páginas em ordem",
              text: "A ordem considera a frase inteira, o tempo de leitura, até onde você rolou, quantas vezes voltou e há quanto tempo leu. Cada resultado mostra esses motivos.",
            },
            {
              name: "pergunta",
              file: "Asking.swift",
              output: "resposta com fontes",
              text: "O modelo que vem no macOS responde só com trechos do que você leu e aponta de qual veio cada frase. Se não achar, diz que não achou.",
            },
          ],
          decisions: [
            {
              title: "WebKit em vez de um motor próprio",
              text: "Escrever um motor de páginas é trabalho de anos. O WebKit do sistema é rápido, atualizado pela Apple, e deixa o esforço no que o navegador tem de diferente.",
            },
            {
              title: "Memória só no computador",
              text: "Sem conta e sem telemetria. Janelas privadas, campos de formulário, senhas e sites que você excluir nunca são guardados, e dá para apagar uma página, um site ou um dia.",
            },
            {
              title: "Abas que dormem com cuidado",
              text: "Uma aba parada devolve a memória, menos quando está tocando som, usando câmera ou microfone, com algo digitado, ou quando é um e-mail ou mensagem fixados.",
            },
            {
              title: "Perguntar sem inventar",
              text: "A resposta precisa apontar os trechos usados. Ordens escritas dentro de uma página são tratadas como texto, não como instrução.",
            },
          ],
          testing: {
            stats: [
              {
                value: "93",
                label: "testes automatizados",
              },
              {
                value: "0",
                label: "dependências para instalar",
              },
            ],
            text: "As regras de dados ficam separadas da interface e são testadas sozinhas. O app de desenvolvimento também se testa, navegando num site local.",
            items: [
              "memória, caminho, busca e campo único cobertos por testes;",
              "um modo de autoteste que abre páginas, divide a tela e confere o resultado;",
              "um modo que fotografa cada tela, sempre com dados de mentira.",
            ],
          },
          limitations: [
            "Só para Mac com macOS 26 ou mais novo; a interface é em português.",
            "O app é assinado na própria máquina que o compila, então não há um instalador pronto para baixar.",
            "Virar o navegador padrão, entrar em serviços e tocar vídeo protegido ainda não foram verificados.",
            "Parte do controle de abas usa funções internas do WebKit, que uma atualização do macOS pode mudar.",
          ],
        },
      },
      {
        name: "KIEV",
        slug: "kiev",
        kicker: "Modelo de linguagem próprio",
        accent: "#E3BD8E",
        featured: true,
        wip: true,
        description:
          "Um modelo de linguagem escrito do zero, sem usar pesos de outro modelo: tokenizador, transformer e treino. Tem 97,5 milhões de parâmetros, leu textos em português e inglês em GPUs gratuitas do Kaggle, teve aula de conversa e roda no Mac sem internet.",
        stack: ["Python", "MLX", "PyTorch", "Transformer", "BPE"],
        page: {
          lead: "Um modelo de linguagem escrito do zero, que roda no meu Mac sem internet.",
          facts: [
            {
              value: "97,5M",
              label: "parâmetros",
            },
            {
              value: "1,9 bi",
              label: "pedaços de texto lidos",
            },
            {
              value: "0",
              label: "pesos de outros modelos",
            },
            {
              value: "R$ 0",
              label: "de placa de vídeo, no Kaggle",
            },
          ],
          what: [
            "O KIEV é um modelo pequeno no estilo GPT em que o tokenizador, o transformer, o treino e o chat são código deste projeto. Nada vem de outro modelo: nem pesos, nem respostas geradas por outra IA.",
            "Ele aprende em duas etapas. Primeiro lê muito texto, em português e em inglês, para aprender a língua. Depois tem aula de conversa com exemplos escritos por pessoas, para aprender a responder e a ter um jeito próprio. O chat roda inteiro no computador.",
            "É uma versão alpha, em desenvolvimento: já conversa, mas ainda erra fatos. O objetivo é entender cada parte de um modelo de linguagem construindo uma.",
          ],
          howIntro: "Do texto cru até a resposta no chat.",
          diagram: {
            input: "texto",
            label: "Do texto cru até o chat: coleta, tokenizador, leitura, aula de conversa e chat.",
          },
          pipeline: [
            {
              name: "coleta",
              file: "data.py",
              output: "corpus",
              text: "Junta livros em domínio público, páginas da web e Wikipédia, limpa e separa uma parte que o modelo nunca vê, usada só para medir o erro.",
            },
            {
              name: "tokenizador",
              file: "bpe.py",
              output: "16 mil pedaços",
              text: "Aprende quais pares de pedaços aparecem juntos com mais frequência e os une. Qualquer palavra nova ainda pode ser escrita com pedaços menores.",
            },
            {
              name: "leitura",
              file: "train.py",
              output: "cérebro",
              text: "Um transformer de 12 camadas aprende a adivinhar o próximo pedaço. O treino grande rodou em duas placas T4 gratuitas do Kaggle.",
            },
            {
              name: "aula",
              file: "conversa.py",
              output: "modelo que responde",
              text: "Um treino curto com conversas escritas por pessoas. Só as falas do KIEV contam no erro, e ele aprende onde parar.",
            },
            {
              name: "chat",
              file: "chat.py",
              output: "resposta",
              text: "Uma página local com versões, leitura de fontes e um caderno onde dá para ensinar a resposta certa.",
            },
          ],
          decisions: [
            {
              title: "Sem modelo professor",
              text: "Usar outra IA para gerar os exemplos seria mais rápido, mas a personalidade e as respostas deixariam de ser dele.",
            },
            {
              title: "Duas versões do mesmo modelo",
              text: "MLX no Mac e PyTorch nas placas NVIDIA, com os mesmos nomes e o mesmo arquivo de pesos. Testes conferem que os dois dão os mesmos números.",
            },
            {
              title: "Uma prova além do erro",
              text: "60 perguntas em 6 matérias. As de leitura falam de coisas inventadas, então a resposta só está no texto dado.",
            },
            {
              title: "Nenhum experimento apagado",
              text: "Cada treino vira um arquivo com objetivo, dados, resultado e conclusão, inclusive os que deram errado.",
            },
          ],
          testing: {
            stats: [
              {
                value: "43",
                label: "testes automatizados",
              },
              {
                value: "2,9",
                label: "erro em texto nunca visto, na leitura",
              },
            ],
            text: "Os testes cobrem as contas do modelo e o caminho dos dados.",
            items: [
              "o tokenizador codifica e decodifica qualquer texto sem perder nada;",
              "a atenção escrita à mão dá o mesmo resultado da versão otimizada;",
              "um passo de treino no Mac e na NVIDIA chega aos mesmos pesos.",
            ],
          },
          limitations: [
            "Erra fatos com frequência e às vezes repete frases.",
            "É pequeno perto dos modelos comerciais, que têm centenas de bilhões de parâmetros.",
            "O código ainda não é público.",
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
          "Uma página pública que mostra, ao vivo, o que estou construindo no GitHub: commits, pull requests, execuções de CI e deploys de todos os meus projetos públicos. Funciona como um painel de terminal no estilo do htop, com teclado, e a barra de espaço reproduz o dia inteiro em 60 segundos. Coletor em TypeScript no GitHub Actions, front-end em React, sem servidor próprio.",
        stack: ["TypeScript", "React", "GitHub GraphQL", "GitHub Actions", "Vite", "Vitest"],
        demoUrl: "https://rodrigogomesdev.github.io/workbench/",
        codeUrl: "https://github.com/RodrigoGomesDev/workbench",
        page: {
          lead: "O que está sendo construído agora no meu GitHub, ao vivo, e o dia inteiro em 60 segundos.",
          facts: [
            { value: "9", label: "repositórios públicos acompanhados" },
            { value: "10 min", label: "entre execuções do coletor" },
            { value: "60 s", label: "para reproduzir 24 horas" },
            { value: "0", label: "servidores próprios" },
          ],
          what: [
            "O workbench junta o que acontece nos meus repositórios públicos: commits que chegam na branch principal, pull requests abertos e mergeados, execuções do GitHub Actions e deploys. A página é um painel de terminal: um quadro de repositórios com uma sparkline por hora, os números do dia como medidores, as últimas execuções com OK, FALHA ou RODA, e o registro com filtros. No topo, o status do feed e o relógio de São Paulo.",
            "Aperte espaço e o dia escolhido passa em 60 segundos: as sparklines, os medidores e as execuções mostram só o que já tinha acontecido em cada momento. Dá para escolher qualquer um dos últimos 8 dias com < e >; o replay de hoje para no horário atual. Tudo também funciona com o mouse, em português e em inglês.",
          ],
          howIntro:
            "Um coletor roda no GitHub Actions a cada 10 minutos e publica um JSON; a página carrega esse JSON e completa com a API pública de eventos enquanto a próxima coleta não chega.",
          diagram: {
            input: "API do GitHub",
            label: "Pipeline: o coletor consulta a API do GitHub, normaliza tudo num modelo de evento, publica o feed num branch de dados, e a página carrega o feed, junta os eventos ao vivo e monta o replay do dia.",
          },
          pipeline: [
            {
              name: "Consultar",
              file: "src/collector",
              output: "GraphQL + REST",
              text: "Uma única consulta GraphQL, com um campo com alias por repositório, traz commits da branch principal, os últimos pull requests e deploys com o status mais recente. As execuções do Actions vêm da API REST, filtradas por data. Um repositório que não resolve é avisado e pulado, sem derrubar a coleta.",
            },
            {
              name: "Normalizar",
              file: "normalize.ts",
              output: "eventos",
              text: "Tudo vira o mesmo modelo de evento: tipo, repositório, início, fim, status, título e link. Só entram commits de minha autoria (o Kov é um fork, então commits do projeto original ficam de fora), commits de merge somem porque o PR já aparece, e as execuções do próprio coletor são escondidas para não virar ruído.",
            },
            {
              name: "Publicar",
              file: "collect.yml",
              output: "feed.json",
              text: "O feed dos últimos 8 dias vai para um branch data, num único commit substituído a cada execução, então o histórico da main continua sendo só de código. A página lê o arquivo pelo raw.githubusercontent.com, que já tem CORS e CDN.",
            },
            {
              name: "Ao vivo",
              file: "useWorkbench.ts",
              output: "página",
              text: "A página recarrega o feed a cada 2 minutos e consulta a API pública de eventos do GitHub a cada 60 segundos com ETag, então respostas sem novidade (304) não gastam limite. Pushes e PRs mais novos que o feed aparecem na hora, só dos repositórios da lista, sem duplicar quando a próxima coleta chega.",
            },
            {
              name: "Replay",
              file: "replay.ts",
              output: "60s",
              text: "O dia escolhido é montado a partir do mesmo modelo de evento, com cada evento posicionado pelo minuto no horário de São Paulo. Durante a animação, uma busca binária acha quantos eventos já aconteceram em cada quadro, e uma execução aparece como RODA até o replay passar do fim dela. A barra embaixo das abas de dia salta para onde você clicar.",
            },
          ],
          decisions: [
            {
              title: "Sem servidor na primeira versão",
              text: "GitHub Actions como coletor, um branch como armazenamento e GitHub Pages como hospedagem: tudo gratuito e sem nada para manter no ar. A latência fica em minutos, e a API de eventos com ETag cobre o intervalo entre coletas.",
            },
            {
              title: "Lista explícita de repositórios",
              text: "A página só mostra repositórios de uma lista fixa no código, nunca \"todos os públicos\". Um repositório que fique público por engano ou que não seja um projeto pessoal não aparece sem uma mudança revisada.",
            },
            {
              title: "Um modelo de evento para tudo",
              text: "Commits, PRs, execuções de CI e deploys viram o mesmo tipo LabEvent. O quadro de repositórios, os números do dia, as execuções, o registro e o replay leem o mesmo array, e o código compartilhado entre coletor e página não pode importar nada do Node (regra no ESLint).",
            },
            {
              title: "O dia é o de São Paulo",
              text: "Toda conta de dia e minuto usa Intl com America/Sao_Paulo, tanto no coletor quanto no navegador, então o replay de ontem é o mesmo em qualquer fuso de quem abre a página.",
            },
            {
              title: "Poucas requisições por coleta",
              text: "Uma consulta GraphQL cobre todos os repositórios de uma vez, e as execuções do Actions são uma chamada REST por repositório, filtrada pela janela de 8 dias. Cada coleta faz cerca de uma dúzia de requisições com o token do próprio Actions, bem abaixo do limite por hora.",
            },
            {
              title: "Coletar depois do CI, não junto",
              text: "No primeiro dia, um push iniciava o coletor ao mesmo tempo que o CI e o deploy do próprio repositório, e o feed os registrava como em andamento até a coleta seguinte. Agora o coletor também roda quando esses workflows terminam, e registra o resultado real.",
            },
          ],
          testing: {
            stats: [
              { value: "47", label: "testes (Vitest)" },
              { value: "0", label: "chamadas reais à API nos testes" },
            ],
            text: "Os testes usam respostas reais da API gravadas como fixtures:",
            items: [
              "normalização de commits, PRs, deploys e execuções do Actions, incluindo autoria, commits de merge e execuções do próprio coletor;",
              "a coleta inteira com fetch simulado: um feed ordenado com todos os tipos de evento, um repositório que não resolve e um repositório sem Actions (404);",
              "contas de dia e minuto no horário de São Paulo, perto da meia-noite;",
              "o replay: só a parte do dia que já passou, execuções cortadas na meia-noite, o status durante uma execução e os números do dia;",
              "a tela de texto: toda linha tem exatamente a mesma largura em 40, 57, 99, 100 e 132 colunas, títulos com emoji não quebram o grid, e o filtro e o estado de carregamento aparecem certos;",
              "a junção ao vivo: só repositórios da lista, só eventos mais novos que o feed, sem duplicatas, e os dois formatos de PR mergeado da API de eventos.",
            ],
          },
          limitations: [
            "Quase ao vivo, não instantâneo: commits e execuções de CI aparecem em até 10 minutos (o agendamento do GitHub Actions pode atrasar), e pushes e PRs em até um minuto pela API de eventos.",
            "A API pública de eventos não traz mais a lista de commits de cada push, então o feed ao vivo mostra o push e os commits chegam na coleta seguinte.",
            "Só atividade pública: repositórios privados e trabalho fora do GitHub não aparecem.",
            "A próxima etapa troca a consulta periódica por webhooks e uma conexão aberta com o navegador, para latência de segundos.",
          ],
        },
      },
      {
        name: "twinboard",
        slug: "twinboard",
        kicker: "Offline-first e CRDT",
        accent: "#EF476F",
        featured: true,
        description: "Um quadro no estilo Trello que continua funcionando sem internet. Cada mudança fica salva primeiro no navegador, e a sincronização usa um CRDT escrito do zero, sem biblioteca. Uma tela mostra dois aparelhos que editaram o mesmo quadro offline voltando a se conectar, uma mudança por vez, com cada conflito explicado numa frase. Um link ou QR code abre o mesmo quadro no celular, ao vivo. TypeScript, React, IndexedDB e Cloudflare Workers, em português e inglês.",
        stack: ["TypeScript", "React", "IndexedDB", "CRDT", "Cloudflare Workers", "Vite", "Vitest", "Playwright"],
        demoUrl: "https://rodrigogomesdev.github.io/twinboard/",
        codeUrl: "https://github.com/RodrigoGomesDev/twinboard",
        page: {
          lead: "Um quadro que funciona offline, e uma tela para ver dois aparelhos chegarem ao mesmo quadro, regra por regra.",
          facts: [
            { value: "0", label: "dependências no pacote do merge" },
            { value: "6", label: "regras de merge, uma por tipo de dado" },
            { value: "1.000", label: "históricos aleatórios por teste de propriedade" },
            { value: "123", label: "testes, 18 deles no navegador" },
          ],
          what: [
            "O twinboard é um quadro de equipe: listas, cards, etiquetas, membros, pontos e comentários. Dá para criar cards e listas, arrastar entre listas ou mover pelo teclado, e abrir um card para editar. Cada edição é uma operação gravada no IndexedDB, então o quadro funciona sem internet e volta igual depois de recarregar.",
            "A tela Dois aparelhos mostra o mesmo quadro num notebook e num celular que ficaram offline e foram editados separados, em parte nos mesmos cards. Ao colocar os dois online, as dez mudanças passam uma por vez: o painel diz o que cada uma fez e, em cada conflito, qual venceu e por quê. Os dois terminam com o mesmo quadro, e enquanto estão separados dá para editar qualquer um e criar os próprios conflitos.",
            "O botão Abrir no celular cria um link e um QR code para o mesmo quadro. Quem abre o link vê e edita ao vivo, e o que foi editado sem internet passa para as outras telas quando a conexão volta.",
          ],
          howIntro: "Toda edição vira uma operação com relógio, e o quadro na tela é uma função pura das operações que o aparelho tem: quem tem as mesmas operações vê o mesmo quadro, em qualquer ordem de chegada.",
          diagram: {
            input: "edição",
            label: "Pipeline: uma edição vira uma operação com relógio lógico híbrido, entra no log do IndexedDB, o quadro é calculado do log por um fold puro, e na reconexão cada lado recebe só o que falta, com a regra que decidiu cada conflito.",
          },
          pipeline: [
            {
              name: "Carimbar",
              file: "hlc.ts",
              output: "operação",
              text: "Cada edição vira uma operação com id, aparelho e um relógio lógico híbrido: hora, um contador e o id do aparelho. O relógio nunca anda para trás, mesmo se o relógio do sistema voltar, e desempata do mesmo jeito em qualquer aparelho.",
            },
            {
              name: "Gravar",
              file: "store.ts",
              output: "IndexedDB",
              text: "A operação entra num log no IndexedDB antes de qualquer outra coisa. Nada espera um servidor, e recarregar a página reconstrói o quadro a partir do log. O contador de mudanças salvas só anda depois que a gravação termina.",
            },
            {
              name: "Calcular",
              file: "fold.ts",
              output: "quadro",
              text: "O estado é um fold puro sobre as operações: registros por campo (o último a escrever vence), um registro de posição por card, etiquetas num conjunto em que adicionar vence, comentários numa lista que só cresce e exclusão como tombstone. A ordem dentro da lista usa chaves fracionárias com o id do aparelho no fim.",
            },
            {
              name: "Reconectar",
              file: "merge.ts",
              output: "transferências",
              text: "Cada aparelho guarda um vetor de versões e manda só as operações que o outro não tem, em ordem de relógio. Cada passo da tela é o fold das operações que já chegaram, então voltar um passo custa o mesmo que avançar.",
            },
            {
              name: "Explicar",
              file: "explain.ts",
              output: "regra",
              text: "Para cada operação que chega, explain() procura as operações do outro lado feitas enquanto estavam separados e diz qual regra decidiu e quem venceu. A interface transforma isso em frases sem jargão, em português e em inglês.",
            },
          ],
          decisions: [
            {
              title: "CRDT próprio, sem biblioteca",
              text: "Yjs ou Automerge resolveriam a sincronização, mas escondem justamente a parte que o projeto quer mostrar. O pacote do merge não tem dependências em tempo de execução (o CI verifica) e roda igual no navegador, num worker e no Node, incluindo o SHA-256 do hash de estado.",
            },
            {
              title: "Uma regra por tipo de dado",
              text: "Título e pontos são registros por campo, a posição é um registro só, etiquetas são um conjunto em que adicionar vence, comentários só crescem e excluir vence edições. Editar o título num aparelho e os pontos no outro nunca é conflito, e um card movido para duas listas ao mesmo tempo nunca aparece duplicado.",
            },
            {
              title: "Posição como um registro único",
              text: "Coluna e chave de ordem ficam num único registro, como no artigo de Martin Kleppmann sobre mover elementos em CRDTs de lista: dois movimentos simultâneos escolhem um vencedor, em vez de deixar o card em duas listas.",
            },
            {
              title: "Estado como função do log",
              text: "Não existe estado mutável fora do log. Isso torna possíveis os testes de propriedade (qualquer ordem de entrega tem de dar o mesmo hash) e deixa a tela de dois aparelhos voltar e avançar sem desfazer nada.",
            },
            {
              title: "O servidor é só mais um aparelho",
              text: "A sincronização ao vivo passa por um Cloudflare Worker com um Durable Object por quadro. Ele guarda e repassa operações com o mesmo pacote de merge do navegador e nunca decide um conflito, então o quadro continua funcionando se ele sair do ar.",
            },
            {
              title: "O produto primeiro, o mecanismo depois",
              text: "A primeira versão abria numa demonstração técnica do merge. A página inicial virou o quadro, os dois aparelhos ganharam uma tela própria com frases simples, e relógios, operações e hashes ficaram na página Como sincroniza.",
            },
          ],
          testing: {
            stats: [
              { value: "105", label: "testes unitários e de propriedade (Vitest)" },
              { value: "18", label: "testes no navegador (Playwright)" },
            ],
            text: "O CI roda lint, tipos, testes, build e os testes no navegador em todo push e pull request:",
            items: [
              "convergência: aparelhos fazem edições e sincronizações parciais aleatórias, e toda entrega embaralhada e duplicada precisa dar o mesmo hash SHA-256 de estado (1.000 casos); um card nunca fica em duas listas;",
              "chaves de ordem: sempre existe uma chave entre duas vizinhas, e dois aparelhos inserindo no mesmo lugar recebem chaves diferentes;",
              "o cenário dos dois aparelhos: as dez transferências em ordem de relógio, as regras de cada conflito e os dois quadros iguais no fim;",
              "SHA-256 contra os vetores de teste do padrão FIPS 180-4;",
              "no navegador: um card novo, um movimento pelo teclado e uma renomeação continuam lá depois de recarregar; os dois aparelhos terminam com quadros idênticos; duas abas e um celular simulado seguem o mesmo quadro ao vivo, inclusive depois de editar offline.",
            ],
          },
          limitations: [
            "Não há contas nem senha: quem tem o link de um quadro compartilhado pode ver e editar. Cada quadro aceita até 5.000 edições e 20 telas, e é apagado 30 dias depois da última edição.",
            "A posição do card segue a regra do último a escrever: quando duas pessoas movem o mesmo card ao mesmo tempo, um dos movimentos é descartado, de propósito, para o card nunca duplicar.",
            "Os números dos cards (TB-n) são escolhidos localmente, então duas cópias offline podem criar dois cards com o mesmo número. Os cards continuam distintos; só o rótulo se repete.",
            "Sem contas: um espaço de trabalho só, salvo no navegador.",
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
        description: "Um mod para sobreviver entre dinossauros no Minecraft, feito por hobby e publicado no CurseForge. São 28 espécies em tamanho real, que andam em bando, duelam, fazem ninho e podem ser domadas e montadas. Modelos, texturas e animações são meus, gerados por código em Python. Tem site próprio com wiki em três idiomas.",
        stack: ["Java", "Python", "GeckoLib", "Architectury", "Blockbench", "Three.js"],
        demoUrl: "https://terrassic.vercel.app",
        demoLabel: "Abrir site",
        moreLinks: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/terrassic" }],
        codeUrl: "https://github.com/RodrigoGomesDev/terrassic",
        page: {
          lead: "Monte um acampamento, crie um dinossauro e sobreviva no Cretáceo, num mod de Minecraft com modelos, comportamento e arte próprios.",
          facts: [
            { value: "28", label: "espécies vivas no mundo" },
            { value: "1 m", label: "por bloco, pelo maior fóssil conhecido" },
            { value: "1.600+", label: "downloads no CurseForge" },
            { value: "2", label: "versões do Minecraft: 1.20.1 e 1.21.1" },
          ],
          what: [
            "O Terrassic leva o Cretáceo Superior para o Minecraft: Tyrannosaurus, Triceratops, Spinosaurus, Quetzalcoatlus, Mosasaurus e outros, cada um com modelo, cores, animações, ninho e voz próprios. O tamanho segue o maior fóssil bem documentado de cada espécie, com um bloco valendo um metro.",
            "Eles se comportam como animais. Manadas mantêm um sentinela acordado e fogem juntas, bandos caçam a presa mais fraca, rivais duelam até um recuar e a Maiasaura cobre os ovos com folhas. Dá para nocautear uma criatura com zarabatana ou criá-la desde o ovo, alimentar, pôr a sela e sair andando, nadando ou voando. Em volta disso há construção primitiva, um Caderno de Campo e regras do mundo que se mudam de dentro do jogo.",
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
        coverCaption: "Um pacote aberto e as cartas que saem dele.",
        description: "Um jogo de abrir pacotes e colecionar cartas de My Little Pony, no estilo do Pokémon TCG Pocket. O pacote é 3D: você gira, rasga com o dedo e revela as cartas uma a uma. Tem coleção, missões, loja e conquistas, e roda no Android e no navegador. As cartas são da Kayou.",
        stack: ["TypeScript", "React", "Three.js", "Capacitor", "Cloudflare D1", "Zustand"],
        demoUrl: "https://rodrigogomesdev-com.vercel.app/demos/pony-tcg/index.html?lang=pt",
        demoLabel: "Jogar",
        page: {
          lead: "O TCG de My Little Pony só existe em papel. Este é o jogo digital que faltava, para abrir pacotes e colecionar as cartas.",
          facts: [
            { value: "2.908", label: "cartas" },
            { value: "16", label: "coleções" },
            { value: "6 h", label: "para ganhar um pacote" },
            { value: "1%", label: "de chance de um pacote só com raras" },
          ],
          what: [
            "A cada 6 horas o jogo dá um pacote, e até 4 ficam guardados. Você escolhe a coleção, gira o pacote na mão, rasga na linha de corte e passa as cinco cartas uma por uma. As mais raras mudam a luz, o som e o ritmo da abertura.",
            "Em volta disso há um álbum com filtros, missões diárias, conquistas, uma loja que troca cartas repetidas, a Escolha Mágica e um perfil em forma de carteirinha. A versão para jogar aqui é o mesmo app, com todas as cartas e o progresso salvo no seu navegador.",
          ],
          gallery: [
            { src: "/projects/pony-tcg/title.webp", caption: "A abertura." },
            { src: "/projects/pony-tcg/home.webp", caption: "Escolher o pacote do dia." },
            { src: "/projects/pony-tcg/tear.webp", caption: "Rasgar na linha, com o dedo." },
            { src: "/projects/pony-tcg/card.webp", caption: "Uma carta Coroa, a mais rara." },
            { src: "/projects/pony-tcg/album.webp", caption: "A coleção." },
            { src: "/projects/pony-tcg/missions.webp", caption: "Missões do dia." },
            { src: "/projects/pony-tcg/shop.webp", caption: "Repetidas viram brilhos na loja." },
            { src: "/projects/pony-tcg/profile.webp", caption: "A carteirinha de colecionador." },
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
        description: "Um app para organizar a casa de quem mora junto: despensa e lista de compras, cardápio da semana por pessoa, marmita, tarefas, contas e os cuidados do bicho, com aviso no celular na hora certa. Funciona sem internet e se acerta sozinho quando ela volta.",
        stack: ["TypeScript", "Next.js", "React", "Supabase", "Tailwind CSS", "Web Push"],
        demoUrl: "https://www.toca.work",
        demoLabel: "Abrir app",
        page: {
          lead: "A casa num app só: o que tem na despensa, o que cada um come na semana, de quem é a vez do lixo e quanto sobra no mês.",
          facts: [
            { value: "64", label: "versões publicadas" },
            { value: "9", label: "módulos que a casa liga ou desliga" },
            { value: "3", label: "temas: dia, noite e rosa" },
            { value: "35", label: "telas" },
          ],
          what: [
            "Cada casa liga só o que usa. A despensa sabe o que está acabando e monta a lista de compras, o cardápio planeja café, almoço e janta de cada pessoa e avisa quando falta ingrediente, as tarefas se revezam entre quem mora junto e as contas mostram quanto sobra no mês. Um assistente entende pedidos como \"acabou o leite\" ou \"janta amanhã é frango\".",
            "O visual mais novo é de vidro. O app fica em cima de uma parede com luz de janela e sombra de palmeira, e os cartões, a barra de baixo e as folhas deixam a parede aparecer desfocada. No tema escuro é a mesma parede à noite. É um app instalável no celular, com uma versão para Android, e guarda tudo no aparelho para funcionar sem sinal.",
          ],
          gallery: [
            { src: "/projects/toca/light-hoje.webp", caption: "Hoje: o que vem a seguir e o que precisa de você." },
            { src: "/projects/toca/light-despensa.webp", caption: "A despensa, com o que está acabando." },
            { src: "/projects/toca/light-folha.webp", caption: "Um item da despensa, numa folha de vidro." },
            { src: "/projects/toca/light-cardapio.webp", caption: "O cardápio da semana, por pessoa." },
            { src: "/projects/toca/dark-hoje.webp", caption: "A mesma parede, à noite." },
            { src: "/projects/toca/dark-compras.webp", caption: "Desejos da casa, com preço e prioridade." },
            { src: "/projects/toca/pink-despensa.webp", caption: "O tema rosa." },
            { src: "/projects/toca/pink-aparencia.webp", caption: "Escolher o tema." },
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
          "Um pipeline de dados diário em TypeScript: clima e qualidade do ar das 27 capitais brasileiras vindos do Open-Meteo, validados com contratos zod e 18 checagens de qualidade e carregados de forma idempotente em Parquet particionado no estilo Hive com DuckDB. O dashboard consulta os arquivos com DuckDB-WASM, direto no navegador.",
        stack: ["TypeScript", "DuckDB", "Parquet", "Zod", "GitHub Actions"],
        demoUrl: "https://rodrigogomesdev.github.io/clima-capitais/",
        codeUrl: "https://github.com/RodrigoGomesDev/clima-capitais",
        page: {
          lead: "Um pipeline de dados pequeno e completo, que roda toda manhã e publica um dashboard sem backend.",
          facts: [
            { value: "27", label: "capitais" },
            { value: "2", label: "APIs do Open-Meteo" },
            { value: "18", label: "checagens de qualidade por dia" },
            { value: "06:17", label: "execução diária, horário de Brasília" },
          ],
          what: [
            "O clima-capitais coleta o clima e a qualidade do ar do dia anterior nas 27 capitais do Brasil. Uma execução agendada no GitHub Actions busca os dados no Open-Meteo, confere tudo contra contratos de dados e regras de qualidade, grava num data lake em Parquet particionado por dia com DuckDB, recalcula alguns modelos SQL (médias de 7 dias, anomalias, rankings) e faz commit do snapshot no repositório.",
            "O dashboard não tem servidor: ele roda DuckDB-WASM no navegador e consulta esses arquivos Parquet diretamente. Cada painel mostra o SQL por trás dele e quanto tempo levou, e um console no fim da página aceita qualquer consulta DuckDB sobre as views daily, hourly, rolling_7d, anomalies e rankings.",
          ],
          howIntro:
            "Toda manhã um workflow roda quatro etapas e faz commit do resultado; um segundo publica o dashboard de novo. Um dia é o dia local de cada capital, então máximas e mínimas diárias significam o que você espera.",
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
              text: "Uma requisição por capital e por API para a janela inteira (um dia ou um intervalo de backfill), no máximo 4 em paralelo. Erros de rede, timeouts, 429 e 5xx são repetidos com backoff exponencial e jitter, respeitando o Retry-After; qualquer outro 4xx falha na hora.",
            },
            {
              name: "Validar",
              file: "src/validate",
              output: "linhas",
              text: "Contratos zod para as respostas brutas e para as linhas que serão gravadas, depois 18 checagens por dia: contrato, completude, faixas físicas, unicidade, consistência entre diário e horário, e atualidade. Um dia reprovado não é carregado, o relatório dele é gravado mesmo assim e a execução termina com erro.",
            },
            {
              name: "Carregar",
              file: "src/load",
              output: "Parquet",
              text: "As linhas validadas passam pelo appender do DuckDB e viram Parquet com zstd, um arquivo por dia e por conjunto de dados em date=AAAA-MM-DD/. Cada arquivo é escrito num caminho temporário e só substitui o antigo se o SHA-256 mudou.",
            },
            {
              name: "Transformar",
              file: "sql/*.sql",
              output: "marts",
              text: "SQL puro do DuckDB, executado na ordem dos arquivos: médias móveis de 7 dias de calendário, um z-score de cinco métricas contra os 30 dias anteriores da mesma capital e rankings diários com desempate determinístico. Os resultados são exportados como marts em Parquet e um JSON pequeno para o cabeçalho da página.",
            },
            {
              name: "Publicar",
              file: "pages.yml",
              output: "navegador",
              text: "Se os dados mudaram, o workflow faz commit com a mensagem \"data: snapshot DATA (N rows, M checks passed)\" e o workflow do Pages recompila o dashboard, que vai junto com o data lake. Se nada mudou, não há commit.",
            },
          ],
          layout: {
            title: "O data lake",
            text: "Tudo fica no repositório, então cada snapshot é um commit que dá para comparar.",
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
              text: "Uma partição é sempre substituída inteira, nunca recebe linhas a mais. As linhas são ordenadas pela chave, o DuckDB roda com uma thread e opções fixas de Parquet, e nada que dependa do horário entra nos dados, então a mesma entrada gera os mesmos bytes. Se o SHA-256 bate, o arquivo antigo fica: rodar um dia de novo deixa o git status limpo.",
            },
            {
              title: "Contratos nas duas pontas",
              text: "Contratos de origem checam cada resposta da API (todas as variáveis presentes, timestamps bem formados, todas as séries do tamanho de time); uma capital que quebra o contrato é descartada e reportada, nunca carregada pela metade. Os contratos do data lake são objetos estritos presos à schema_version atual, então chaves desconhecidas são rejeitadas.",
            },
            {
              title: "Partições por dia local",
              text: "Partições no estilo Hive, date=AAAA-MM-DD, com um arquivo por dia, fazem de reprocessar ou preencher um dia uma operação num arquivo só. O dia é o local de cada capital (Rio Branco é UTC-5), e a execução espera até 06:17 em São Paulo, quando esse dia já acabou em todo o Brasil.",
            },
            {
              title: "DuckDB no navegador",
              text: "O DuckDB-WASM registra cada arquivo Parquet com o caminho dele no data lake, então o dashboard usa as mesmas views e o mesmo layout Hive do pipeline. Os arquivos têm dezenas de KB, então cada um vem num GET simples, e as partições horárias são baixadas em paralelo na primeira consulta que precisa delas.",
            },
            {
              title: "Falhas fáceis de ler",
              text: "As checagens reprovadas listam os valores problemáticos (AC 2026-12-05T03:00 temperature_c=57.2) no resumo do job, então dá para entender uma execução vermelha sem baixar nada. Os relatórios não têm timestamps, então só mudam quando os dados mudam.",
            },
            {
              title: "Um plano para mudanças de schema",
              text: "Toda linha leva schema_version e toda leitura usa union_by_name, então uma coluna nova não mexe nas partições antigas. Mudanças incompatíveis sobem a versão e reescrevem o histórico com um backfill ou uma migração em SQL, uma partição por vez.",
            },
          ],
          testing: {
            stats: [
              { value: "49", label: "testes (Vitest)" },
              { value: "0", label: "chamadas HTTP reais: as APIs são simuladas" },
            ],
            text: "Os testes cobrem todas as camadas, incluindo as garantias de idempotência:",
            items: [
              "o cliente HTTP: novas tentativas com backoff e jitter, Retry-After, nenhuma nova tentativa para outros 4xx, requisições travadas viram timeout, e o limite de concorrência;",
              "contratos: respostas malformadas rejeitadas, uma capital quebrada descartada com o motivo, um dia local recortado de uma resposta de vários dias;",
              "cada checagem de qualidade reprovando dados ruins e apontando o valor problemático, com o mesmo relatório para a mesma entrada;",
              "o data lake: arquivos idênticos byte a byte ao rodar de novo, a ordem da entrada sem mudar os bytes, uma partição substituída quando a origem muda;",
              "o pipeline: um backfill seguido de uma nova execução não muda nada, e um dia reprovado não é carregado mas ganha o relatório dele;",
              "os modelos SQL: janelas móveis sobre dias de calendário, uma anomalia detectada sem falsos positivos, rankings determinísticos e uma segunda execução idempotente.",
            ],
          },
          limitations: [
            "Dados de modelo, não medições: o clima vem dos modelos de previsão do Open-Meteo para dias passados e a qualidade do ar das previsões globais do CAMS, com resolução de cerca de 40 km. Servem para comparar capitais e ver tendências, não substituem estações de monitoramento locais.",
            "Uma coordenada por capital, não uma média sobre a área da cidade.",
            "O Open-Meteo pode revisar dias passados recentes, então rodar de novo um dia antigo pode atualizar a partição dele; o histórico não é congelado.",
            "Esses endpoints guardam cerca de 92 dias passados, então um backfill não vai mais longe que isso.",
            "O navegador baixa o motor do DuckDB (cerca de 8 MB comprimidos) na primeira visita.",
            "Os primeiros 14 dias do data lake não têm z-score, porque ainda não há histórico suficiente.",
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
          howIntro: "Uma consulta passa por cinco etapas. Cada uma é um módulo separado em src/core.",
          diagram: {
            input: "SQL",
            label: "Pipeline: o texto SQL passa pelo lexer, parser, planner, otimizador e executor, que devolve as linhas.",
          },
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
      {
        name: "kiwi",
        slug: "kiwi-lang",
        description:
          "Uma linguagem com tipagem estática que compila para WebAssembly. O compilador gera o binário .wasm byte a byte, com type checker e mensagens de erro com sugestões.",
        stack: ["TypeScript", "WebAssembly", "CodeMirror"],
        demoUrl: "https://rodrigogomesdev.github.io/kiwi-lang/",
        codeUrl: "https://github.com/RodrigoGomesDev/kiwi-lang",
        page: {
          lead: "Uma pequena linguagem com tipagem estática cujo compilador, escrito do zero em TypeScript, gera os bytes de WebAssembly diretamente.",
          what: [
            "Kiwi tem int, float e bool, let imutável e var mutável, inferência de tipos para variáveis locais, recursão, if como expressão, laços while e for sobre intervalos, e && e || com curto-circuito. O compilador transforma o programa em um módulo WebAssembly 1.0 padrão sem wabt, binaryen ou LLVM: ele mesmo escreve os inteiros LEB128, as seções e os opcodes, e o navegador executa o resultado.",
            "O playground tem um editor CodeMirror com os erros sublinhados no próprio código e abas para a saída do programa, os tokens, a AST tipada, o texto WAT e uma visão hexadecimal seção por seção. O tempo de compilação e o tamanho do módulo atualizam enquanto você digita, e os programas rodam em um Web Worker com limite de 5 segundos, então um laço infinito não trava a página.",
          ],
          howIntro:
            "Um programa passa por quatro etapas de compilação e depois roda no próprio motor de WebAssembly do navegador. Cada etapa é um módulo separado em src/core.",
          diagram: {
            input: "código",
            label: "Pipeline: o código Kiwi passa pelo lexer, parser, type checker e gerador de código, que escreve os bytes .wasm que o runtime executa para produzir a saída do programa.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Reconhece a pontuação de forma gulosa; literais de caractere como 'a' viram int. Um caractere inválido é reportado e a análise continua.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Descida recursiva para os comandos e precedence climbing no estilo Pratt para as expressões. Depois de um erro de sintaxe, a recuperação em modo pânico pula para o próximo comando, então um erro de digitação não esconde o resto do arquivo.",
            },
            {
              name: "Checker",
              file: "checker.ts",
              output: "AST tipada",
              text: "Duas passadas: primeiro coleta a assinatura de todas as funções, então a ordem de declaração não importa e a recursão mútua funciona; depois verifica os corpos e anota a AST com tipos e posições das variáveis locais.",
            },
            {
              name: "Codegen",
              file: "codegen.ts",
              output: ".wasm",
              text: "Percorre a AST tipada e escreve as instruções, depois monta as seções type, import, function, export, code e name com um pequeno escritor de bytes LEB128 (wasm/encoding.ts).",
            },
            {
              name: "Runtime",
              file: "runtime.ts",
              output: "saída",
              text: "Instancia o módulo com WebAssembly.instantiate, fornece as funções do host (print_int, print_float, print_bool, putc), chama main e transforma traps, como divisão por zero, em mensagens legíveis.",
            },
          ],
          decisions: [
            {
              title: "Sem montador por baixo",
              text: "O compilador gera o formato binário diretamente, em vez de imprimir WAT e passar para outra ferramenta. A aba WAT vem de um disassembler escrito para o projeto, que decodifica os bytes recém-gerados e pega os nomes da seção name do módulo.",
            },
            {
              title: "Laços como block, loop, block",
              text: "Todo laço vira um block externo, um loop e um block interno, então break e continue são instruções br simples para rótulos fixos.",
            },
            {
              title: "Tradução que preserva a semântica",
              text: "a && b vira um if, então b só roda quando precisa; um for avalia o limite superior uma vez só, numa variável local escondida; int(x) usa i32.trunc_sat_f64_s, então NaN e valores fora do intervalo são saturados em vez de gerar trap.",
            },
            {
              title: "Tipos para código que não termina ou tem erro",
              text: "O checker usa um tipo never para código que não termina (um if em que todos os ramos fazem return) e um tipo error que impede um erro de gerar uma cascata de outros. Depois de uma expressão never o compilador emite unreachable, para o módulo continuar válido.",
            },
            {
              title: "Erros que sugerem a correção",
              text: "Todo diagnóstico tem linha, coluna e um acento circunflexo (^) sob o problema, muitos trazem uma dica como \"did you mean `count`?\" ou \"convert with `float(...)`\", e o checker continua depois de um erro de tipo, então vários problemas aparecem de uma vez.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core não importa nada de DOM nem de React (uma regra do ESLint garante isso), então o compilador roda do mesmo jeito no Node, num worker e no navegador.",
            },
          ],
          testing: {
            stats: [{ value: "125", label: "testes (Vitest)" }],
            text: "Os testes cobrem cada parte do compilador e depois executam programas de verdade:",
            items: [
              "lexer e parser, incluindo precedência e a recuperação que reporta vários erros de sintaxe de uma vez;",
              "erros de tipo, incluindo as sugestões \"did you mean …?\" para nomes desconhecidos;",
              "codificação LEB128 e o disassembler;",
              "execuções de ponta a ponta que compilam programas, instanciam com WebAssembly.instantiate e conferem o que eles imprimem, incluindo recursão, recursão mútua e erros de execução como divisão por zero e estouro de pilha;",
              "todos os programas de exemplo do playground.",
            ],
          },
          limitations: [
            "Sem strings, arrays ou structs: a saída de texto passa por putc. Memória linear, arrays de tamanho fixo e literais de string num segmento de dados seriam o próximo passo.",
            "Sem variáveis globais nem constantes no nível do arquivo; tudo fica dentro de funções.",
            "Sem passadas de otimização: o constant folding só cobre literais negativos.",
            "while e for são só comandos: não produzem valor, e não existe loop com break valor.",
            "Um intervalo inclusivo que termina em 2147483647 nunca para, porque o contador dá a volta.",
            "No playground, os programas são interrompidos depois de 5 segundos.",
          ],
        },
      },
      {
        name: "regex-automata",
        slug: "regex-automata",
        description:
          "Compila expressões regulares em NFA (Thompson), DFA e DFA mínimo, e anima o autômato reconhecendo a entrada passo a passo.",
        stack: ["TypeScript", "React", "SVG"],
        demoUrl: "https://rodrigogomesdev.github.io/regex-automata/",
        codeUrl: "https://github.com/RodrigoGomesDev/regex-automata",
        page: {
          lead: "Um compilador de expressões regulares que monta um NFA, um DFA e um DFA mínimo, desenha os três e anima o reconhecimento.",
          what: [
            "O regex-automata recebe um padrão como (a|b)*abb e o compila do jeito que os livros descrevem: construção de Thompson para o NFA, construção de subconjuntos para o DFA e o algoritmo de Moore para o DFA mínimo. O lexer, o parser e todas as construções foram escritos à mão, e o RegExp do JavaScript nunca é usado para reconhecer nada, só como referência nos testes.",
            "A demo mostra a AST e os três autômatos lado a lado, com a quantidade de estados de cada etapa (NFA 14 → DFA 5 → mínimo 4 para esse padrão). Dá para rodar o reconhecimento passo a passo, com os estados ativos, a transição que acabou de ser usada e o caractere atual destacados, e ver todas as ocorrências num texto de teste. O padrão e a entrada ficam na URL, então um link reproduz a mesma tela.",
          ],
          howIntro: "Um padrão passa por cinco etapas, do texto até o DFA mínimo. Cada uma é um módulo separado em src/core.",
          diagram: {
            input: "padrão",
            label: "Pipeline: o padrão passa pelo lexer, pelo parser, pela construção de Thompson, pela construção de subconjuntos e pela minimização de Moore, que produz o DFA mínimo.",
          },
          pipeline: [
            {
              name: "Lexer",
              file: "lexer.ts",
              output: "tokens",
              text: "Transforma o padrão em tokens. Classes de caracteres, escapes e o . já viram CharSets aqui: intervalos ordenados e disjuntos de unidades de código UTF-16.",
            },
            {
              name: "Parser",
              file: "parser.ts",
              output: "AST",
              text: "Descida recursiva em alternância → concatenação → repetição → átomo. A AST guarda a posição de cada nó no texto, então erros de sintaxe apontam o lugar exato (\"Nothing to repeat at position 2\").",
            },
            {
              name: "Thompson",
              file: "nfa.ts",
              output: "ε-NFA",
              text: "Monta um ε-NFA com um estado inicial e um de aceitação. ^ e $ viram arestas de asserção de largura zero, que o fecho-ε só segue quando a condição vale.",
            },
            {
              name: "Subconjuntos",
              file: "dfa.ts",
              output: "DFA",
              text: "Primeiro o alfabeto é dividido em classes de símbolos disjuntas (alphabet.ts), então [a-z] é uma transição em vez de 26. Depois cada conjunto de estados do NFA vira um estado do DFA, marcado como de aceitação ou de aceitação só no fim da entrada, que é como o $ funciona.",
            },
            {
              name: "Moore",
              file: "dfa.ts",
              output: "DFA mínimo",
              text: "Refina a partição dos estados, incluindo um estado morto explícito, até ela parar de mudar. Estados que nunca aceitam somem e os demais são renumerados em ordem de busca em largura.",
            },
          ],
          decisions: [
            {
              title: "Ocorrência mais à esquerda e mais longa",
              text: "O findAll busca a ocorrência mais à esquerda e mais longa, que é a semântica POSIX e o que um DFA entrega naturalmente. Um reconhecimento completo é uma única passada pelo DFA mínimo.",
            },
            {
              title: "O NFA conduz a animação",
              text: "O simulateNfa registra o conjunto de estados ativos em cada posição da entrada, então a animação mostra como o autômato chega à resposta, não só a resposta.",
            },
            {
              title: "Classes de símbolos em vez de caracteres",
              text: "Dividir o espaço de unidades de código em cada limite de intervalo mantém o DFA pequeno e os desenhos legíveis, mesmo com classes como \\w ou conjuntos negados.",
            },
            {
              title: "Construção limitada",
              text: "A construção de subconjuntos pode crescer exponencialmente, então ela para em 5.000 estados de DFA e avisa do limite em vez de travar a aba.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core expõe uma API pequena (new Regex(p).matches, findAll, compile com estatísticas), e o ESLint impede que ele importe a interface ou mexa no DOM.",
            },
          ],
          testing: {
            stats: [
              { value: "139", label: "testes (Vitest)" },
              { value: "~99%", label: "de cobertura de linhas de src/core" },
            ],
            text: "A maioria dos testes foca numa etapa: char sets, lexer, parser e posições de erro, NFA, partição do alfabeto, DFA, minimização, reconhecimento e rastros. Uma suíte baseada em propriedades, com semente fixa, também gera padrões e entradas aleatórios e verifica que:",
            items: [
              "o resultado do reconhecimento completo bate com new RegExp('^(?:p)$');",
              "a existência de alguma ocorrência bate com RegExp.prototype.test;",
              "a primeira ocorrência começa no mesmo índice que a do RegExp.exec, nunca é mais curta e é ela mesma uma ocorrência válida;",
              "a simulação do NFA, o DFA e o DFA mínimo aceitam exatamente as mesmas strings;",
              "a minimização nunca acrescenta estados e é idempotente.",
            ],
          },
          limitations: [
            "Sem grupos de captura, retrorreferências, lookaround, quantificadores preguiçosos ou limites de palavra; eles exigem mais do que um DFA simples. Quantificadores preguiçosos e lookaround são rejeitados com um erro claro.",
            "Ocorrência mais longa em vez da primeira alternativa: a|ab em \"ab\" reconhece \"ab\" aqui e \"a\" no JavaScript. Se existe ocorrência e onde ela começa é sempre igual.",
            "Sem flags (i, m, s, u), e o reconhecimento trabalha com unidades de código UTF-16, como um RegExp sem flags.",
            "A construção de subconjuntos pode explodir exponencialmente, por exemplo com (a|b)*a(a|b){12}; ela para em 5.000 estados de DFA. Um DFA preguiçoso seria o próximo passo.",
            "O findAll recomeça o DFA em cada posição, então é O(n²) no pior caso.",
            "NFAs grandes, com centenas de estados, são desenhados corretamente, mas ficam carregados.",
          ],
        },
      },
      {
        name: "json2types",
        slug: "json2types",
        description:
          "Cole amostras de JSON e receba tipos TypeScript, schemas Zod e JSON Schema. As amostras são combinadas, então campos ausentes viram opcionais e tipos conflitantes viram unions ou enums.",
        stack: ["TypeScript", "Zod", "React"],
        demoUrl: "https://rodrigogomesdev.github.io/json2types/",
        codeUrl: "https://github.com/RodrigoGomesDev/json2types",
        page: {
          lead: "Transforma uma ou mais amostras de JSON em tipos TypeScript, schemas Zod e JSON Schema, ao vivo, no navegador.",
          what: [
            "A maioria das ferramentas de JSON para tipos olha um documento só e tipa exatamente o que vê. O json2types combina todas as amostras que você passa: campos que faltam em algumas viram opcionais, null vira | null, tipos conflitantes viram unions, um conjunto pequeno de códigos repetidos vira enum, e objetos idênticos compartilham um único tipo com nome.",
            "A entrada pode ser um objeto, um array de objetos, NDJSON ou vários documentos concatenados. Datas, e-mails, UUIDs e URLs viram validadores do Zod e formatos do JSON Schema, e uma aba de validação monta um schema Zod de verdade a partir do modelo inferido e confere todas as amostras com ele. JSON inválido é reportado com linha, coluna e um acento circunflexo (^) sob o caractere.",
          ],
          howIntro:
            "A entrada passa por cinco etapas, do texto bruto ao código gerado. O modelo no meio é só dados, e cada formato de saída é um emissor separado em src/core.",
          diagram: {
            input: "JSON",
            label: "Pipeline: o texto JSON é lido em amostras, combinado num formato único, transformado num tipo preliminar, nomeado num modelo e emitido como TypeScript, Zod e JSON Schema.",
          },
          pipeline: [
            {
              name: "Leitura",
              file: "parse.ts",
              output: "amostras",
              text: "Um pequeno scanner encontra onde cada documento começa e termina e reporta erros de sintaxe com precisão; cada documento é então decodificado com JSON.parse.",
            },
            {
              name: "Shape",
              file: "shape.ts",
              output: "Shape",
              text: "Cada valor vira um Shape: contadores para null, boolean, inteiro e float, mais espaços para strings (valores distintos, formatos detectados), arrays e objetos (um shape por chave e em quantos objetos ela apareceu). O join combina dois shapes espaço por espaço.",
            },
            {
              name: "Decisão",
              file: "infer.ts",
              output: "rascunho",
              text: "Um campo é opcional quando apareceu em menos objetos que o pai, anulável quando apareceu null, e vira union quando mais de um espaço foi preenchido. Uma string vira formato, enum ou string simples.",
            },
            {
              name: "Nomes",
              file: "infer.ts",
              output: "Model",
              text: "Cada objeto recebe uma assinatura estrutural que ignora a ordem das chaves. Assinaturas iguais compartilham um tipo, com o nome da chave onde ele aparece primeiro (shipping_address → ShippingAddress, items → Item) e o nome do pai acrescentado em caso de colisão (CartItem).",
            },
            {
              name: "Emissão",
              file: "emit-*.ts",
              output: "código",
              text: "Gera o modelo como TypeScript, Zod ou JSON Schema (draft 2020-12). As definições saem de baixo para cima, então cada tipo é declarado depois dos tipos que ele usa, como o Zod exige.",
            },
          ],
          decisions: [
            {
              title: "Combinação como reticulado",
              text: "O join é associativo e comutativo (a menos da ordem das chaves), então o resultado não depende da ordem ou do agrupamento das amostras.",
            },
            {
              title: "Formatos que batem com os validadores",
              text: "A detecção de data-hora, data, e-mail, UUID e URL usa os mesmos padrões do Zod, então todo valor detectado como formato passa no validador gerado.",
            },
            {
              title: "Um modelo, vários emissores",
              text: "O Model é uma descrição simples e serializável, e os emissores de TypeScript, Zod e JSON Schema o renderizam de forma independente, sem mexer na inferência.",
            },
            {
              title: "Validação sem eval",
              text: "A aba de validação monta um schema Zod a partir do modelo em tempo de execução, em vez de avaliar o código gerado.",
            },
            {
              title: "Saída do jeito do projeto",
              text: "interface ou type, a?: T ou a?: T | undefined para exactOptionalPropertyTypes, readonly, export e o limite de enum são opções, salvas no localStorage.",
            },
            {
              title: "Núcleo sem framework",
              text: "src/core não depende de DOM nem de React, então as mesmas funções de inferência e emissão rodam na demo e nos testes.",
            },
          ],
          testing: {
            stats: [{ value: "150", label: "testes (Vitest)" }],
            text: "Além de testes unitários do parser, da detecção de formatos, dos nomes, do reticulado de shapes, das regras de inferência e da saída exata de cada emissor, a suíte verifica o código gerado de ponta a ponta:",
            items: [
              "o TypeScript gerado é compilado com a API do compilador TypeScript junto com todas as amostras, em cada estilo de declaração (incluindo exactOptionalPropertyTypes), e não pode gerar nenhum diagnóstico; uma amostra contraditória tem que falhar;",
              "o código Zod gerado é checado contra o pacote zod de verdade, os tipos inferidos têm que ser atribuíveis nos dois sentidos com a saída TypeScript, e o código é executado para validar as amostras;",
              "o JSON Schema gerado é compilado com Ajv (draft 2020-12, modo estrito, formatos) e tem que validar as amostras;",
              "todos os exemplos da demo passam pelas mesmas checagens.",
            ],
          },
          limitations: [
            "A detecção de enums é heurística: um campo cujas amostras repetem alguns códigos curtos pode virar enum. Dá para aumentar o limite ou desligar a detecção.",
            "Objetos na mesma posição sempre viram um tipo só; unions discriminadas (eventos cujo formato depende de um campo event) ainda não são detectadas.",
            "Objetos com chaves dinâmicas, como IDs, são tipados com chaves fixas em vez de Record<string, T>.",
            "Formatos numéricos (int32, int64, intervalos) e padrões de string não são inferidos.",
            "Estruturas recursivas não são detectadas; cada nível de aninhamento ganha seu próprio tipo.",
            "A inferência roda na thread principal, então entradas de vários megabytes deixam a digitação menos fluida.",
          ],
        },
      },
    ],
    page: {
      back: "Todos os projetos",
      what: "O que é",
      how: "Como funciona",
      decisions: "Decisões técnicas",
      testing: "Testes",
      limitations: "Limitações",
      source: "Fonte dos dados",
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
  cube: {
    label: "Cubo mágico desenhado em caracteres ASCII, girando devagar. Arraste para girá-lo.",
  },
  kov: {
    title: "Kov",
    kicker: "Minha IDE",
    description:
      "A IDE que eu uso todos os dias para programar com agentes de IA: várias conversas ao mesmo tempo, cada uma no seu projeto, com diff, terminal, banco de dados, cliente HTTP e navegador na mesma janela. A identidade visual também é minha.",
    stack: ["TypeScript", "React", "Effect", "Electron", "PostgreSQL", "MCP"],
    accent: "#A56BE0",
    details: "Detalhes",
    code: "Código",
    page: {
      back: "Voltar",
      tagline: "Minha IDE para programar com agentes de IA.",
      lead: "Uso o Kov todos os dias. Várias conversas com agentes rodam ao mesmo tempo, cada uma no seu projeto e na sua branch, com o diff, o terminal, o banco e as APIs ao lado.",
      origin: "Projetei e construí o Kov em cima do meu próprio fluxo de trabalho, da arquitetura e da interface até a identidade visual.",
      shotsTitle: "Por dentro",
      heroAlt: "Telas do Kov em perspectiva (conversa com diff, banco de dados e cliente HTTP) sobre uma placa violeta com o logo.",
      shots: [
        { id: "conversa", label: "Conversa", alt: "Kov com a lista de projetos à esquerda, uma conversa com um agente no centro e o diff do código à direita." },
        { id: "banco", label: "Banco", alt: "Painel de banco do Kov com uma consulta SQL feita pelo agente e a grade de resultados." },
        { id: "http", label: "HTTP", alt: "Cliente HTTP do Kov com uma requisição de webhook e a resposta em JSON, ao lado da conversa." },
      ],
      builtTitle: "O que o Kov faz",
      features: [
        { title: "Conversas em paralelo", text: "Várias conversas com agentes ao mesmo tempo, cada uma no seu projeto e na sua worktree, para uma não atrapalhar a outra." },
        { title: "Vários modelos e contas", text: "Claude, Codex, Cursor, OpenCode e outros na mesma interface. Dá para trocar de conta de LLM no meio da conversa sem perder o contexto, e o uso aparece depois de cada resposta." },
        { title: "Diff, revisão e pull requests", text: "O diff de cada mudança ao lado da conversa, revisão de pull requests e integração com GitHub, GitLab, Bitbucket e Azure DevOps." },
        { title: "Terminal e navegador", text: "Um terminal em cada conversa e um navegador embutido para ver a página em que o agente está mexendo." },
        { title: "Banco de dados com IA", text: "Painel de Postgres por projeto: tabelas, editor SQL com sugestões a partir do schema, IA que escreve e corrige consultas, histórico e exportação para Excel." },
        { title: "Cliente HTTP", text: "Requisições no painel ao lado da conversa, salvas por projeto e enviadas pelo servidor." },
        { title: "Agentes que leem os dados", text: "Um servidor MCP próprio deixa os agentes consultarem os bancos, as APIs e os logs do projeto, somente leitura por padrão." },
        { title: "Agentes que delegam", text: "Um agente pode dividir uma tarefa com outros agentes, e tarefas podem ser agendadas para rodar sozinhas." },
        { title: "Notificações e voz", text: "Um aviso quando uma conversa termina ou precisa de você, e ditado por voz no campo de mensagem." },
        { title: "Temas e atalhos", text: "Temas com a paleta do Kov e atalhos de teclado configuráveis." },
      ],
      soonTitle: "Em breve",
      soon: [
        { title: "App para celular", text: "Acompanhar e responder às conversas pelo celular." },
        { title: "Agentes na nuvem", text: "Conversas rodando num servidor, sem depender do notebook ligado." },
      ],
      identity: {
        title: "Identidade visual",
        text: "A identidade visual também é minha: o símbolo, a tipografia, as cores e o design system da interface. Abaixo está o guia que fiz para manter tudo consistente.",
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
        text: "A marca fora da IDE: uma página, o ícone no celular e no dock, notificações, uma tela de terminal, o card de link e adesivos.",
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
      { name: "IA", items: ["API da OpenAI", "Saída estruturada", "Busca na web em pipelines de LLM", "DuckDB-WASM"] },
      { name: "Linguagens", items: ["TypeScript", "JavaScript", "Python", "SQL", "C# (.NET)", "PHP"] },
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
    note: "Programar é a parte mais divertida do meu dia. Gosto de entender um problema a fundo, construir a solução e ver alguém usando o que eu fiz, e levo cada entrega a sério, porque o meu trabalho é uma parte importante de quem eu sou.",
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
