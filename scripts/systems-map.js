import { getLang, t } from "./i18n.js";

export const DOMAINS = [
  {
    id: "distributed",
    code: "01",
    label: { pt: "Sistemas Distribuídos", en: "Distributed Systems" },
    short: { pt: "Distribuídos", en: "Distributed" },
    desc: {
      pt: "Orquestração de submissões, execução isolada em containers, WebSockets e ranking em tempo real via SSE.",
      en: "Submission orchestration, containerized sandboxing, WebSockets, and live SSE leaderboards."
    },
    tags: ["Go", "Docker", "WebSockets", "SSE", "MongoDB"],
    anchor: { rx: 0.28, ry: 0.30 }
  },
  {
    id: "native",
    code: "02",
    label: { pt: "Nativo & Baixo Nível", en: "Native & Low-Level" },
    short: { pt: "Nativo / C++", en: "Native / C++" },
    desc: {
      pt: "Concorrência cooperativa em C++20, interoperabilidade C ABI / P/Invoke e motores determinísticos offline.",
      en: "Cooperative C++20 concurrency, C ABI / P/Invoke interop, and deterministic offline engines."
    },
    tags: ["C++20", "C#", "WinUI / WPF", "SQLite", "Concorrência"],
    anchor: { rx: 0.74, ry: 0.28 }
  },
  {
    id: "games",
    code: "03",
    label: { pt: "Jogos & Serious Games", en: "Games & Serious Games" },
    short: { pt: "Jogos", en: "Games" },
    desc: {
      pt: "Jogos cooperativos em tempo real, mecânicas baseadas em SQL forense e narrativa interativa.",
      en: "Real-time cooperative debugging games, forensic SQL mechanics, and interactive narrative."
    },
    tags: ["C++", "Kotlin", "Go", "SQL", "Godot"],
    anchor: { rx: 0.32, ry: 0.73 }
  },
  {
    id: "hci",
    code: "04",
    label: { pt: "IHC & Escrita", en: "HCI & Writing" },
    short: { pt: "IHC & Escrita", en: "HCI & Writing" },
    desc: {
      pt: "Interfaces editoriais, análise prosódica em português e ferramentas de apoio ao processo criativo.",
      en: "Editorial interfaces, Portuguese prosody analysis, and tools designed around human cognition."
    },
    tags: ["HCI", "Prosódia", "JavaScript", "Design Editorial"],
    anchor: { rx: 0.72, ry: 0.72 }
  }
];

const EDGES = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [0, 3]
];

export function initSystemsMap({ onSelectDomain }) {
  const canvas = document.getElementById("systems-canvas");
  const mobileGrid = document.getElementById("systems-mobile-grid");
  const titleEl = document.getElementById("readout-title");
  const descEl = document.getElementById("readout-desc");
  const tagsEl = document.getElementById("readout-tags");
  const filterBtn = document.getElementById("readout-filter-btn");

  let selectedId = "distributed";
  let hoveredIndex = -1;
  let draggingIndex = -1;
  let width = 0;
  let height = 0;

  const nodes = DOMAINS.map((d, idx) => ({
    ...d,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    phase: idx * 1.6
  }));

  function updateReadout() {
    const lang = getLang();
    const active = nodes.find((n) => n.id === selectedId) || nodes[0];
    titleEl.textContent = `${active.code} · ${active.label[lang]}`;
    descEl.textContent = active.desc[lang];
    filterBtn.textContent = t("system.filterAction");
    tagsEl.innerHTML = active.tags
      .map((tag) => `<span class="tag-pill">${tag}</span>`)
      .join("");

    mobileGrid?.querySelectorAll(".mobile-node-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.domain === selectedId);
    });
  }

  function renderMobileGrid() {
    if (!mobileGrid) return;
    const lang = getLang();
    mobileGrid.innerHTML = nodes
      .map(
        (n) => `
        <button type="button" class="mobile-node-btn ${n.id === selectedId ? "is-active" : ""}" data-domain="${n.id}">
          <span class="mobile-node-code">[${n.code}]</span>
          <span class="mobile-node-name">${n.short[lang]}</span>
        </button>
      `
      )
      .join("");

    mobileGrid.querySelectorAll(".mobile-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.dataset.domain;
        updateReadout();
      });
    });
  }

  filterBtn?.addEventListener("click", () => {
    onSelectDomain?.(selectedId);
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  });

  const ctx = canvas?.getContext("2d");

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    nodes.forEach((n) => {
      n.x = n.anchor.rx * width;
      n.y = n.anchor.ry * height;
    });
  }

  function getCssColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      ink: styles.getPropertyValue("--ink").trim(),
      muted: styles.getPropertyValue("--ink-muted").trim(),
      accent: styles.getPropertyValue("--accent").trim(),
      nodeBg: styles.getPropertyValue("--canvas-node").trim(),
      line: styles.getPropertyValue("--canvas-line").trim()
    };
  }

  function getPointerPos(evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top
    };
  }

  function findNodeAt(px, py) {
    for (let i = nodes.length - 1; i >= 0; i--) {
      const dx = px - nodes[i].x;
      const dy = py - nodes[i].y;
      if (Math.hypot(dx, dy) <= 30) return i;
    }
    return -1;
  }

  canvas?.addEventListener("pointerdown", (e) => {
    const { x, y } = getPointerPos(e);
    const idx = findNodeAt(x, y);
    if (idx !== -1) {
      draggingIndex = idx;
      selectedId = nodes[idx].id;
      updateReadout();
      canvas.setPointerCapture(e.pointerId);
    }
  });

  canvas?.addEventListener("pointermove", (e) => {
    const { x, y } = getPointerPos(e);
    if (draggingIndex !== -1) {
      nodes[draggingIndex].x = Math.max(44, Math.min(width - 44, x));
      nodes[draggingIndex].y = Math.max(36, Math.min(height - 36, y));
      nodes[draggingIndex].vx = 0;
      nodes[draggingIndex].vy = 0;
      return;
    }
    hoveredIndex = findNodeAt(x, y);
    canvas.style.cursor = hoveredIndex !== -1 ? "pointer" : "grab";
  });

  canvas?.addEventListener("pointerup", () => {
    draggingIndex = -1;
  });

  let startTime = performance.now();

  function tick(now) {
    if (!ctx || width === 0) {
      requestAnimationFrame(tick);
      return;
    }

    const elapsed = (now - startTime) * 0.001;
    const colors = getCssColors();
    const lang = getLang();

    nodes.forEach((n, i) => {
      if (i === draggingIndex) return;
      const targetX = n.anchor.rx * width + Math.cos(elapsed * 0.6 + n.phase) * 3.5;
      const targetY = n.anchor.ry * height + Math.sin(elapsed * 0.5 + n.phase) * 3.5;
      n.vx = (n.vx + (targetX - n.x) * 0.025) * 0.82;
      n.vy = (n.vy + (targetY - n.y) * 0.025) * 0.82;
      n.x += n.vx;
      n.y += n.vy;
    });

    ctx.clearRect(0, 0, width, height);

    EDGES.forEach(([aIdx, bIdx]) => {
      const a = nodes[aIdx];
      const b = nodes[bIdx];
      const isHighlighted =
        a.id === selectedId ||
        b.id === selectedId ||
        aIdx === hoveredIndex ||
        bIdx === hoveredIndex;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = isHighlighted ? colors.accent : colors.line;
      ctx.globalAlpha = isHighlighted ? 0.65 : 0.7;
      ctx.lineWidth = isHighlighted ? 1.4 : 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    nodes.forEach((n, i) => {
      const isSelected = n.id === selectedId;
      const isHovered = i === hoveredIndex;
      const radius = isSelected ? 18 : isHovered ? 16 : 13;

      if (isSelected || isHovered) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius + 7, 0, Math.PI * 2);
        ctx.strokeStyle = colors.accent;
        ctx.globalAlpha = 0.3;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? colors.accent : colors.nodeBg;
      ctx.fill();
      ctx.strokeStyle = isSelected || isHovered ? colors.accent : colors.muted;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isSelected ? "#0b0c0e" : colors.ink;
      ctx.fillText(n.code, n.x, n.y + 0.5);

      ctx.font = '500 12px "Space Grotesk", sans-serif';
      ctx.fillStyle = isSelected || isHovered ? colors.ink : colors.muted;
      ctx.fillText(n.short[lang], n.x, n.y + radius + 16);
    });

    requestAnimationFrame(tick);
  }

  resizeCanvas();
  renderMobileGrid();
  updateReadout();
  requestAnimationFrame(tick);

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("langchange", () => {
    renderMobileGrid();
    updateReadout();
  });

  return {
    selectDomain(domainId) {
      if (nodes.some((n) => n.id === domainId)) {
        selectedId = domainId;
        updateReadout();
      }
    }
  };
}
