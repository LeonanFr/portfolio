export const DOMAINS = [
  { id: "distributed", short: { pt: "Sistemas Distribuídos", en: "Distributed Systems" } },
  { id: "native", short: { pt: "Desenvolvimento Nativo", en: "Native Development" } },
  { id: "games", short: { pt: "Jogos Digitais", en: "Digital Games" } },
  { id: "hci", short: { pt: "IHC & Ferramentas Autorais", en: "HCI & Creative Tools" } }
];

export const PROJECTS = [
  {
    id: "copa",
    index: "01",
    domains: ["distributed"],
    status: { pt: "Utilizado em evento real · UEPA", en: "Used at a live event · UEPA" },
    isWip: false,
    title: "Copa de Software — UEPA",
    subtitle: {
      pt: "Plataforma de competição de programação utilizada na I Copa de Software da UEPA.",
      en: "Competitive programming platform used at the 1st UEPA Software Cup."
    },
    sections: [
      {
        heading: { pt: "O desafio", en: "The challenge" },
        body: {
          pt: "Reunir inscrições, sorteio de equipes, submissões simultâneas e placar ao vivo em um único ambiente.",
          en: "Bring registrations, team draws, concurrent submissions, and live rankings into a single platform."
        }
      },
      {
        heading: { pt: "Arquitetura", en: "Architecture" },
        body: {
          pt: "Serviços em Go e JavaScript conectam a gestão do evento, a orquestração e os executores isolados em Docker.",
          en: "Go and JavaScript services connect event management, submission orchestration, and Docker-isolated runners."
        }
      },
      {
        heading: { pt: "Decisão técnica", en: "Technical decision" },
        body: {
          pt: "JVMs pré-aquecidas reduzem o tempo de inicialização das submissões Java e Kotlin; WebSockets sincronizam a arena.",
          en: "Pre-warmed JVMs reduce startup overhead for Java and Kotlin submissions; WebSockets synchronize the competition arena."
        }
      }
    ],
    details: {
      pt: "O ecossistema foi dividido em módulos independentes para separar o portal público da competição, a API administrativa com ranking ao vivo via Server-Sent Events, o orquestrador de torneios e o ambiente isolado de julgamento em Docker.",
      en: "The ecosystem was split into independent modules separating the public competition portal, the administrative API with live Server-Sent Events rankings, the tournament orchestrator, and the Docker-isolated judging environment."
    },
    architecture: [
      {
        name: "Portal & Admin",
        detail: {
          pt: "Reúne as informações do evento, inscrições, regulamentos e ferramentas administrativas.",
          en: "Brings together event information, registrations, rulebooks, and administrative tools."
        }
      },
      {
        name: "API Core (Go)",
        detail: {
          pt: "Gerencia check-in e equipes, persiste dados no MongoDB e transmite o placar por SSE.",
          en: "Handles check-in and teams, persists data in MongoDB, and streams the leaderboard through SSE."
        }
      },
      {
        name: "Orquestrador (Go)",
        detail: {
          pt: "Aplica validações e cooldown, distribui submissões e sincroniza a arena via WebSocket.",
          en: "Applies validations and cooldowns, distributes submissions, and synchronizes the arena via WebSocket."
        }
      },
      {
        name: "Online Judge (Docker + JVM)",
        detail: {
          pt: "Executa soluções em containers Docker, com JVMs pré-aquecidas para avaliações Java e Kotlin.",
          en: "Runs solutions in Docker containers, using pre-warmed JVMs for Java and Kotlin evaluations."
        }
      }
    ],
    technologies: ["Go", "Java", "JavaScript", "Docker", "MongoDB", "WebSockets", "SSE"],
    repositoryLinks: [
      { label: "Copa-de-Software ↗", url: "https://github.com/LeonanFr/Copa-de-Software" },
      { label: "Orquestrador ↗", url: "https://github.com/LeonanFr/OrquestradorAlgoritmos" },
      { label: "Online Judge ↗", url: "https://github.com/LeonanFr/AlgoritmosemRevezamento" }
    ],
    demoUrl: null,
    downloadUrl: null,
    gallery: []
  },
  {
    id: "casos-de-codigo",
    index: "02",
    domains: ["games", "distributed"],
    status: { pt: "Concluído · Serious Game", en: "Completed · Serious Game" },
    isWip: false,
    title: "Casos de Código",
    subtitle: {
      pt: "Jogo de investigação forense em que consultas SQL ajudam a examinar pistas e resolver casos.",
      en: "Forensic investigation game where SQL queries help players examine evidence and solve cases."
    },
    sections: [
      {
        heading: { pt: "Proposta", en: "Premise" },
        body: {
          pt: "Transformar consultas a bancos relacionais em parte de uma investigação, com casos individuais e coletivos.",
          en: "Turn relational database queries into part of an investigation, with individual and collaborative cases."
        }
      },
      {
        heading: { pt: "Backend", en: "Backend" },
        body: {
          pt: "Uma API em Go coordena os desafios, valida consultas SQL e registra o progresso em MongoDB.",
          en: "A Go API coordinates challenges, validates SQL queries, and stores progress in MongoDB."
        }
      },
      {
        heading: { pt: "Experiência", en: "Experience" },
        body: {
          pt: "Para avançar, o jogador cruza tabelas, filtra registros e identifica inconsistências nos dados.",
          en: "To progress, players join tables, filter records, and identify inconsistencies in the data."
        }
      }
    ],
    details: {
      pt: "Cada caso organiza evidências em tabelas relacionais. Em vez de avançar por múltipla escolha, a pessoa formula consultas SQL reais para filtrar registros, cruzar álibis e comprovar hipóteses investigativas.",
      en: "Each case organizes evidence across relational tables. Instead of advancing through multiple-choice prompts, players write real SQL queries to filter records, cross-reference alibis, and verify investigative hypotheses."
    },
    architecture: null,
    technologies: ["Go", "SQL", "MongoDB"],
    repositoryLinks: [
      { label: "Backend (Go) ↗", url: "https://github.com/LeonanFr/CasosDeCodigo" }
    ],
    demoUrl: null,
    downloadUrl: null,
    gallery: []
  },
  {
    id: "find-the-bug",
    index: "03",
    domains: ["games", "native"],
    status: { pt: "Funcional · Em refinamento", en: "Functional · Under refinement" },
    isWip: true,
    title: "Find The Bug",
    subtitle: {
      pt: "Jogo cooperativo de depuração que combina um núcleo de regras em C++ e um cliente Android em Kotlin.",
      en: "Cooperative debugging game combining a C++ rules engine with an Android client built in Kotlin."
    },
    sections: [
      {
        heading: { pt: "Dinâmica", en: "Dynamics" },
        body: {
          pt: "Equipes investigam sistemas com falhas, rastreiam sintomas e resolvem desafios contra o relógio.",
          en: "Teams investigate faulty systems, trace symptoms, and solve challenges against the clock."
        }
      },
      {
        heading: { pt: "Estrutura", en: "Structure" },
        body: {
          pt: "O núcleo em C++ concentra as regras e o estado da partida; o aplicativo Android apresenta a interface em Kotlin.",
          en: "The C++ core handles game rules and state, while the Android application provides the Kotlin interface."
        }
      },
      {
        heading: { pt: "Sincronização", en: "Synchronization" },
        body: {
          pt: "O projeto trabalha a sincronização da partida entre jogadores, o controle de tempo e a comunicação com o núcleo de regras.",
          en: "The project addresses match synchronization, timer control, and communication with the rules engine."
        }
      }
    ],
    details: {
      pt: "A divisão entre o servidor de regras em C++ e o cliente Android em Kotlin mantém a lógica de estado centralizada enquanto a interface móvel conduz a investigação cooperativa entre os integrantes da equipe.",
      en: "Splitting the C++ rules server from the Kotlin Android client keeps match state centralized while the mobile interface guides cooperative investigation across team members."
    },
    architecture: null,
    technologies: ["C++", "Kotlin", "Android"],
    repositoryLinks: [
      { label: "Core (C++) ↗", url: "https://github.com/LeonanFr/FindTheBug" },
      { label: "Mobile (Kotlin) ↗", url: "https://github.com/LeonanFr/FindTheBugMobile" }
    ],
    demoUrl: null,
    downloadUrl: null,
    gallery: []
  },
  {
    id: "margem",
    index: "04",
    domains: ["native", "hci"],
    status: { pt: "Em desenvolvimento · Windows nativo", en: "In development · Native Windows app" },
    isWip: true,
    title: "Margem — Estúdio de Escrita e Análise Literária",
    subtitle: {
      pt: "Editor nativo para Windows com motor em C++20 dedicado à análise prosódica e à continuidade textual.",
      en: "Native Windows writing studio with a C++20 engine for prosody and textual continuity analysis."
    },
    sections: [
      {
        heading: { pt: "Proposta", en: "Premise" },
        body: {
          pt: "Um ambiente de escrita offline que revela padrões do manuscrito sem gerar ou reescrever o texto.",
          en: "An offline writing environment that reveals manuscript patterns without generating or rewriting its content."
        }
      },
      {
        heading: { pt: "Integração", en: "Integration" },
        body: {
          pt: "A interface em C# comunica-se com uma biblioteca C++20 por C ABI / P/Invoke.",
          en: "The C# interface communicates with a C++20 library through C ABI / P/Invoke."
        }
      },
      {
        heading: { pt: "Motor de análise", en: "Analysis engine" },
        body: {
          pt: "O motor examina sílabas, tonicidade, escansão, recorrências lexicais e continuidade narrativa em SQLite.",
          en: "The engine analyzes syllables, stress, poetic scansion, lexical recurrence, and narrative continuity through SQLite."
        }
      }
    ],
    details: {
      pt: "Margem funciona integralmente offline e sem modelos generativos. O motor nativo em C++20 processa versões incrementais do documento em segundo plano, identificando padrões métricos, ecos lexicais e relações narrativas sem interferir na digitação.",
      en: "Margem runs entirely offline without generative models. Its native C++20 engine processes incremental document versions in the background, surfacing metric patterns, lexical echoes, and narrative continuity without interrupting typing."
    },
    architecture: [
      {
        name: "Desktop UI (C#)",
        detail: {
          pt: "Editor, navegação por capítulos e cenas; exibe análises sem interromper a digitação.",
          en: "Editor and chapter/scene navigation; presents analysis without interrupting typing."
        }
      },
      {
        name: "C ABI / P/Invoke",
        detail: {
          pt: "Fronteira entre .NET e C++20, com transferência de versões incrementais do documento.",
          en: "Boundary between .NET and C++20, transferring incremental document versions."
        }
      },
      {
        name: "Scheduler (std::jthread)",
        detail: {
          pt: "Coordena análises em segundo plano e permite cancelar tarefas que ficaram desatualizadas.",
          en: "Coordinates background analysis and allows outdated tasks to be cancelled."
        }
      },
      {
        name: "Prosody & Style Core (C++20)",
        detail: {
          pt: "Analisa fonética, métrica e recorrências lexicais; consulta o SQLite para verificar continuidade.",
          en: "Analyzes phonetics, metrics, and lexical recurrence; uses SQLite to inspect textual continuity."
        }
      }
    ],
    technologies: ["C++20", "C#", ".NET", "P/Invoke", "SQLite"],
    repositoryLinks: [],
    demoUrl: null,
    downloadUrl: null,
    gallery: []
  }
];
