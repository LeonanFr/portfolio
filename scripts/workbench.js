import { getLang, t } from "./i18n.js";

export const WORK_AREAS = [
  {
    id: "distributed",
    code: "01",
    label: { pt: "Sistemas Distribuídos", en: "Distributed Systems" },
    short: { pt: "Sistemas Distribuídos", en: "Distributed Systems" },
    desc: {
      pt: "Serviços coordenados, processamento concorrente e comunicação em tempo real.",
      en: "Coordinated services, concurrent processing, and real-time communication."
    },
    tags: ["Go", "Docker", "WebSockets", "SSE", "MongoDB"],
    featured: {
      title: "Copa de Software — UEPA",
      route: "#/projetos/copa"
    },
    nodes: [
      {
        name: "Portal / Admin",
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
        name: "Orquestrador",
        detail: {
          pt: "Aplica validações e cooldown, distribui submissões e sincroniza a arena via WebSocket.",
          en: "Applies validations and cooldowns, distributes submissions, and synchronizes the arena via WebSocket."
        }
      },
      {
        name: "Online Judge",
        detail: {
          pt: "Executa soluções em containers Docker, com JVMs pré-aquecidas para avaliações Java e Kotlin.",
          en: "Runs solutions in Docker containers, using pre-warmed JVMs for Java and Kotlin evaluations."
        }
      }
    ]
  },
  {
    id: "native",
    code: "02",
    label: { pt: "Desenvolvimento Nativo", en: "Native Development" },
    short: { pt: "Desenvolvimento Nativo", en: "Native Development" },
    desc: {
      pt: "Aplicações e motores em C++, com integração entre linguagens e processamento concorrente.",
      en: "C++ applications and engines, with language interoperability and concurrent processing."
    },
    tags: ["C++20", "C#", "P/Invoke", "SQLite"],
    featured: {
      title: "Margem",
      route: "#/projetos/margem"
    },
    nodes: [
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
        name: "Scheduler",
        detail: {
          pt: "Coordena análises em segundo plano e permite cancelar tarefas que ficaram desatualizadas.",
          en: "Coordinates background analysis and allows outdated tasks to be cancelled."
        }
      },
      {
        name: "Prosody Core (C++20)",
        detail: {
          pt: "Analisa fonética, métrica e recorrências lexicais; consulta o SQLite para verificar continuidade.",
          en: "Analyzes phonetics, metrics, and lexical recurrence; uses SQLite to inspect textual continuity."
        }
      }
    ]
  },
  {
    id: "games",
    code: "03",
    label: { pt: "Jogos Digitais", en: "Digital Games" },
    short: { pt: "Jogos Digitais", en: "Digital Games" },
    desc: {
      pt: "Jogos cooperativos e experiências que transformam problemas técnicos em desafios jogáveis.",
      en: "Cooperative games and interactive experiences that turn technical problems into playable challenges."
    },
    tags: ["C++", "Kotlin", "Go", "SQL", "Godot"],
    featured: {
      title: "Casos de Código · Find The Bug",
      route: "#/projetos/casos-de-codigo"
    },
    nodes: [
      {
        name: "Cliente & Interface",
        detail: {
          pt: "Cliente Android em Kotlin no Find The Bug; interface investigativa orientada a consultas SQL em Casos de Código.",
          en: "Android client in Kotlin in Find The Bug; SQL-driven investigative interface in Casos de Código."
        }
      },
      {
        name: "Regras & Validação",
        detail: {
          pt: "Núcleo em C++ concentra regras e estado da partida; API em Go valida consultas SQL e coordena desafios.",
          en: "C++ core manages match rules and state; Go API validates SQL queries and coordinates challenges."
        }
      },
      {
        name: "Sincronização & Dados",
        detail: {
          pt: "Controle de tempo e estado entre jogadores em partida cooperativa; persistência de casos em MongoDB.",
          en: "Timer and match state synchronization across players; case progression persisted in MongoDB."
        }
      }
    ]
  },
  {
    id: "hci",
    code: "04",
    label: { pt: "IHC & Ferramentas Autorais", en: "HCI & Creative Tools" },
    short: { pt: "IHC & Ferramentas Autorais", en: "HCI & Creative Tools" },
    desc: {
      pt: "Interfaces e ferramentas que tornam processos complexos mais compreensíveis e controláveis.",
      en: "Interfaces and tools that make complex processes easier to understand and control."
    },
    tags: ["C#", "C++20", "SQLite", "HTML / CSS / JS"],
    featured: {
      title: "Margem",
      route: "#/projetos/margem"
    },
    nodes: [
      {
        name: "Edição do Manuscrito",
        detail: {
          pt: "Ambiente minimalista para escrita e organização de cenas sem interromper o fluxo do autor.",
          en: "Minimalist environment for writing and scene organization without interrupting the author's flow."
        }
      },
      {
        name: "Análise em Segundo Plano",
        detail: {
          pt: "Identificação determinística de prosódia, recorrência lexical e continuidade sem alterar o texto.",
          en: "Deterministic detection of prosody, lexical recurrence, and continuity without rewriting the text."
        }
      },
      {
        name: "Decisão do Autor",
        detail: {
          pt: "Apresentação técnica dos padrões encontrados para que o escritor avalie e decida cada revisão.",
          en: "Technical presentation of detected patterns so the writer evaluates and decides every revision."
        }
      }
    ]
  }
];

export function initWorkbench({ onFilterArea }) {
  const areasEl = document.getElementById("workbench-areas");
  const featuredLabelEl = document.getElementById("workbench-featured-label");
  const featuredLinkEl = document.getElementById("workbench-featured-link");
  const diagramEl = document.getElementById("workbench-diagram");
  const nodeDetailEl = document.getElementById("workbench-node-detail");
  const descEl = document.getElementById("workbench-desc");
  const tagsEl = document.getElementById("workbench-tags");
  const filterBtn = document.getElementById("workbench-filter-btn");

  let activeAreaId = "distributed";
  let activeNodeIndex = 0;

  function render(pulseNode = false) {
    const lang = getLang();
    const area = WORK_AREAS.find((a) => a.id === activeAreaId) || WORK_AREAS[0];
    if (activeNodeIndex >= area.nodes.length) {
      activeNodeIndex = 0;
    }

    areasEl.innerHTML = WORK_AREAS.map((item) => {
      const selected = item.id === activeAreaId;
      return `
        <button type="button" class="workbench-tab ${selected ? "is-active" : ""}" data-area="${item.id}" aria-pressed="${selected}">
          <span class="workbench-tab-code">${item.code}</span>
          <span class="workbench-tab-name">${item.label[lang]}</span>
        </button>
      `;
    }).join("");

    featuredLabelEl.textContent = t("workbench.featured");
    featuredLinkEl.textContent = `${area.featured.title} →`;
    featuredLinkEl.setAttribute("href", area.featured.route);

    diagramEl.innerHTML = area.nodes
      .map((node, index) => {
        const selected = index === activeNodeIndex;
        const isTargetConnector =
          pulseNode &&
          ((activeNodeIndex === 0 && index === 0) || index === activeNodeIndex - 1);
        const connector =
          index < area.nodes.length - 1
            ? `<div class="wb-connector ${isTargetConnector ? "is-target" : ""}" aria-hidden="true"><span class="wb-connector-pulse"></span></div>`
            : "";
        return `
          <div class="wb-node-step">
            <button type="button" class="wb-node-btn ${selected ? "is-active" : ""}" data-node="${index}" aria-pressed="${selected}">
              <span class="wb-node-idx">0${index + 1}</span>
              <span class="wb-node-label">${node.name}</span>
            </button>
            ${connector}
          </div>
        `;
      })
      .join("");

    const activeNode = area.nodes[activeNodeIndex];
    nodeDetailEl.innerHTML = `
      <strong>${activeNode.name}</strong>
      <span>${activeNode.detail[lang]}</span>
    `;

    descEl.textContent = area.desc[lang];
    tagsEl.innerHTML = area.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("");
    filterBtn.textContent = t("workbench.filterAction");

    areasEl.querySelectorAll(".workbench-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAreaId = btn.dataset.area;
        activeNodeIndex = 0;
        render(true);
      });
    });

    diagramEl.querySelectorAll(".wb-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeNodeIndex = Number(btn.dataset.node);
        render(true);
      });
    });
  }

  filterBtn?.addEventListener("click", () => {
    onFilterArea?.(activeAreaId);
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  });

  render(false);

  window.addEventListener("langchange", () => {
    render(false);
  });
}
