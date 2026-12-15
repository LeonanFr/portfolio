import { getLang, t } from "./i18n.js";
import { DOMAINS, PROJECTS } from "./projects-data.js";
import {
  CALIBRATION_GUIDES,
  CALIBRATION_TICKS,
  PROJECT_NODES_LAYOUT,
  STRUCTURAL_EDGES,
  STRUCTURAL_FACETS,
  STRUCTURAL_VERTICES,
  deriveDomainGraph,
} from "./schematic-data.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const COMPACT_BREAKPOINT = 720;

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) {
    el.setAttribute(key, String(val));
  }
  return el;
}

function buildReticleShape(variant) {
  if (variant === "octagon") {
    return createSvgEl("polygon", {
      points: "-8,-17 8,-17 17,-8 17,8 8,17 -8,17 -17,8 -17,-8",
      class: "sc-node-reticle",
    });
  }
  if (variant === "diamond") {
    return createSvgEl("polygon", {
      points: "0,-19 19,0 0,19 -19,0",
      class: "sc-node-reticle",
    });
  }
  if (variant === "hexagon") {
    return createSvgEl("polygon", {
      points: "0,-18 16,-9 16,9 0,18 -16,9 -16,-9",
      class: "sc-node-reticle",
    });
  }
  return createSvgEl("rect", {
    x: -16,
    y: -16,
    width: 32,
    height: 32,
    rx: 4,
    class: "sc-node-reticle",
  });
}

function appendVariantGlyph(group, variant) {
  if (variant === "octagon") {
    group.appendChild(
      createSvgEl("circle", { r: 9.5, class: "sc-node-glyph" }),
    );
  } else if (variant === "diamond") {
    group.appendChild(
      createSvgEl("polygon", {
        points: "0,-10 10,0 0,10 -10,0",
        class: "sc-node-glyph",
      }),
    );
  } else if (variant === "hexagon") {
    group.appendChild(
      createSvgEl("path", {
        d: "M -9 -4 L -9 4 M 9 -4 L 9 4 M -5 -9 L 5 -9 M -5 9 L 5 9",
        class: "sc-node-glyph",
      }),
    );
  } else {
    group.appendChild(
      createSvgEl("path", {
        d: "M -10 -6 H -6 V -10 M 10 -6 H 6 V -10 M -10 6 H -6 V 10 M 10 6 H 6 V 10",
        class: "sc-node-glyph",
      }),
    );
  }
}

export function initSchematic({ onSelectProject, onLayoutChange } = {}) {
  const container = document.getElementById("hero-visual");
  const svg = document.getElementById("computational-object-svg");
  const previewCard = document.getElementById("schematic-preview-card");
  const spIndex = document.getElementById("sp-index");
  const spStatus = document.getElementById("sp-status");
  const spTitle = document.getElementById("sp-title");
  const spSubtitle = document.getElementById("sp-subtitle");
  const spTech = document.getElementById("sp-tech");
  const spLink = document.getElementById("sp-link");
  const spCloseBtn = document.getElementById("sp-close-btn");

  if (!container || !svg || !previewCard) return null;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const projectMap = new Map(PROJECTS.map((p) => [p.id, p]));
  const domainMap = new Map(DOMAINS.map((d) => [d.id, d]));

  const nodes = PROJECT_NODES_LAYOUT.map((cfg) => ({
    ...cfg,
    project: projectMap.get(cfg.projectId),
    liveX: cfg.x,
    liveY: cfg.y,
  })).filter((n) => Boolean(n.project));

  const nodeMap = new Map(nodes.map((n) => [n.projectId, n]));
  const liveStructVerts = STRUCTURAL_VERTICES.map((v) => ({ x: v.x, y: v.y }));
  const graph = deriveDomainGraph(PROJECTS, DOMAINS);

  const liveRegion = document.createElement("div");
  liveRegion.className = "sr-only";
  liveRegion.setAttribute("aria-live", "polite");
  liveRegion.setAttribute("aria-atomic", "true");
  document.body.appendChild(liveRegion);

  const descEl = createSvgEl("desc");
  svg.appendChild(descEl);

  function syncSvgAria() {
    svg.setAttribute("aria-label", t("schematic.ariaLabel"));
    descEl.textContent = t("schematic.ariaDesc");

    previewCard.setAttribute("aria-label", t("schematic.previewRegion"));

    if (spCloseBtn) {
      spCloseBtn.setAttribute("aria-label", t("schematic.closePreview"));
    }
  }

  const structuralLayer = createSvgEl("g", { class: "sc-structural-layer" });

  const guideGroup = createSvgEl("g", { class: "sc-mobile-trim" });
  CALIBRATION_GUIDES.forEach((g) => {
    guideGroup.appendChild(createSvgEl("line", { ...g, class: "sc-guide" }));
  });
  CALIBRATION_TICKS.forEach(([tx, ty]) => {
    guideGroup.appendChild(
      createSvgEl("line", {
        x1: tx - 5,
        y1: ty,
        x2: tx + 5,
        y2: ty,
        class: "sc-tick",
      }),
    );
    guideGroup.appendChild(
      createSvgEl("line", {
        x1: tx,
        y1: ty - 5,
        x2: tx,
        y2: ty + 5,
        class: "sc-tick",
      }),
    );
  });
  structuralLayer.appendChild(guideGroup);

  const facetGroup = createSvgEl("g");
  const facetEls = STRUCTURAL_FACETS.map((f) => {
    const poly = createSvgEl("polygon", {
      class: f.trim ? `${f.cls} sc-mobile-trim` : f.cls,
      opacity: f.baseOp,
    });
    facetGroup.appendChild(poly);
    return poly;
  });
  structuralLayer.appendChild(facetGroup);

  const structEdgeGroup = createSvgEl("g");
  const structEdgeEls = STRUCTURAL_EDGES.map((e) => {
    const line = createSvgEl("line", {
      class: e.trim ? `${e.cls} sc-mobile-trim` : e.cls,
    });
    structEdgeGroup.appendChild(line);
    return line;
  });
  structuralLayer.appendChild(structEdgeGroup);

  const structVertGroup = createSvgEl("g");
  const structVertEls = STRUCTURAL_VERTICES.map((v) => {
    const dot = createSvgEl("circle", {
      r: v.tier === "mid" ? 2.4 : 2.5,
      class: v.tier === "mid" ? "sc-vertex-mid" : "sc-vertex-minor",
    });
    structVertGroup.appendChild(dot);
    return dot;
  });
  structuralLayer.appendChild(structVertGroup);

  structuralLayer.setAttribute("aria-hidden", "true");
  svg.appendChild(structuralLayer);

  const domainLayer = createSvgEl("g");
  const linkVisuals = graph.sharedLinks.map((link) => {
    const baseLine = createSvgEl("line", {
      class: "sc-domain-link",
      "data-link-id": link.id,
    });
    const pulseLine = createSvgEl("line", {
      class: "sc-domain-link-pulse",
      "data-link-id": link.id,
    });
    const junctionGroup = createSvgEl("g", { class: "sc-domain-junction" });
    const jRing = createSvgEl("circle", { r: 5.5, class: "sc-junction-ring" });
    const jCore = createSvgEl("circle", { r: 2.1, class: "sc-junction-core" });
    junctionGroup.appendChild(jRing);
    junctionGroup.appendChild(jCore);

    domainLayer.appendChild(baseLine);
    domainLayer.appendChild(pulseLine);
    domainLayer.appendChild(junctionGroup);

    return {
      ...link,
      baseLine,
      pulseLine,
      junctionGroup,
      liveTermX: 0,
      liveTermY: 0,
    };
  });

  const branchVisuals = graph.exclusiveBranches.map((branch) => {
    const group = createSvgEl("g", { class: "sc-exclusive-branch" });
    const line = createSvgEl("line", { class: "sc-exclusive-line" });
    const terminal = createSvgEl("rect", {
      x: -4,
      y: -4,
      width: 8,
      height: 8,
      rx: 1.5,
      class: "sc-exclusive-terminal",
    });
    group.appendChild(line);
    group.appendChild(terminal);
    domainLayer.appendChild(group);

    return {
      ...branch,
      group,
      line,
      terminal,
      liveTermX: 0,
      liveTermY: 0,
    };
  });

  domainLayer.setAttribute("aria-hidden", "true");
  svg.appendChild(domainLayer);

  const packetHalo = createSvgEl("circle", { r: 6.5, class: "sc-signal-halo" });
  const packetDot = createSvgEl("circle", {
    r: 2.6,
    class: "sc-signal-packet",
  });
  if (!prefersReduced) {
    packetHalo.setAttribute("aria-hidden", "true");
    packetDot.setAttribute("aria-hidden", "true");
    svg.appendChild(packetHalo);
    svg.appendChild(packetDot);
  }

  const projectNodeGroup = createSvgEl("g");
  const nodeVisuals = nodes.map((node) => {
    const g = createSvgEl("g", {
      class: "sc-project-node",
      role: "button",
      tabindex: "0",
      "data-project-id": node.projectId,
      "aria-expanded": "false",
    });

    const hit = createSvgEl("circle", { r: 28, class: "sc-node-hit" });
    const halo = createSvgEl("circle", { r: 24, class: "sc-node-halo" });
    const focusRing = createSvgEl("circle", {
      r: 22,
      class: "sc-node-focus-ring",
    });
    const reticle = buildReticleShape(node.variant);
    const core = createSvgEl("circle", { r: 4.1, class: "sc-node-core" });

    const tagGroup = createSvgEl("g", {
      transform: `translate(${node.tagOffset.dx}, ${node.tagOffset.dy})`,
    });
    const tagBg = createSvgEl("rect", {
      x: -17,
      y: -10,
      width: 34,
      height: 18,
      rx: 3,
      class: "sc-node-tag-bg",
    });
    const tagText = createSvgEl("text", {
      x: 0,
      y: 2.5,
      "text-anchor": "middle",
      class: "sc-node-tag",
    });
    tagText.textContent = node.project.index;
    tagGroup.appendChild(tagBg);
    tagGroup.appendChild(tagText);

    g.appendChild(hit);
    g.appendChild(halo);
    g.appendChild(focusRing);
    g.appendChild(reticle);
    appendVariantGlyph(g, node.variant);
    g.appendChild(core);
    g.appendChild(tagGroup);

    projectNodeGroup.appendChild(g);

    return {
      ...node,
      el: g,
    };
  });
  svg.appendChild(projectNodeGroup);

  function resolvePoint(ref) {
    if (ref.type === "project") {
      const n = nodeMap.get(ref.id);
      return n ? { x: n.liveX, y: n.liveY } : { x: 0, y: 0 };
    }
    return liveStructVerts[ref.index] || { x: 0, y: 0 };
  }

  let activeProjectId = null;
  let pinnedProjectId = null;
  let closeTimer = null;
  let suppressFocusOpen = false;
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;

  function isCompactViewport() {
    return window.innerWidth <= COMPACT_BREAKPOINT;
  }

  function updateNodeAriaLabels() {
    const lang = getLang();
    nodeVisuals.forEach((nv) => {
      const p = nv.project;
      const domainNames = p.domains
        .map((id) => domainMap.get(id)?.short[lang])
        .filter(Boolean)
        .join(", ");
      const label = `[${p.index}] ${p.title}${domainNames ? ` — ${domainNames}` : ""}. ${t("schematic.nodeHint")}`;
      nv.el.setAttribute("aria-label", label);
      nv.el.setAttribute("aria-expanded", String(activeProjectId === p.id));
    });
  }
  function renderPreviewContent(projectId) {
    const project = projectMap.get(projectId);
    if (!project) return;
    const lang = getLang();

    if (spIndex) spIndex.textContent = `[${project.index}]`;
    if (spStatus) spStatus.textContent = project.status[lang];
    if (spTitle) spTitle.textContent = project.title;
    if (spSubtitle) spSubtitle.textContent = project.subtitle[lang];
    if (spTech)
      spTech.textContent = project.technologies.slice(0, 3).join(" · ");
    if (spLink) {
      spLink.textContent = t("schematic.openProject");
      spLink.setAttribute("href", `#/projetos/${project.id}`);
    }

    liveRegion.textContent = `[${project.index}] ${project.title}. ${project.subtitle[lang]}. ${project.status[lang]}`;
  }

  function positionPreviewCard(projectId) {
    if (!projectId || previewCard.hidden) return;
    if (isCompactViewport()) {
      previewCard.style.left = "";
      previewCard.style.top = "";
      return;
    }

    const node = nodeMap.get(projectId);
    if (!node) return;

    const svgRect = svg.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;

    const scaleX = svgRect.width / 560;
    const scaleY = svgRect.height / 500;
    const nodeLocalX = svgRect.left - containerRect.left + node.liveX * scaleX;
    const nodeLocalY = svgRect.top - containerRect.top + node.liveY * scaleY;

    const cardW = previewCard.offsetWidth || 296;
    const cardH = previewCard.offsetHeight || 168;
    const gap = 24;

    const candidates = [
      { x: nodeLocalX + gap, y: nodeLocalY - cardH * 0.45 },
      { x: nodeLocalX - cardW - gap, y: nodeLocalY - cardH * 0.45 },
      { x: nodeLocalX - cardW * 0.5, y: nodeLocalY + gap + 8 },
      { x: nodeLocalX - cardW * 0.5, y: nodeLocalY - cardH - gap - 8 },
    ];

    const margin = 12;
    const minLeft = margin - containerRect.left;
    const maxRight = window.innerWidth - margin - containerRect.left;
    const minTop = margin - containerRect.top;
    const maxBottom = window.innerHeight - margin - containerRect.top;

    let chosen = candidates[0];
    for (const c of candidates) {
      const fitsHorizontal = c.x >= minLeft && c.x + cardW <= maxRight;
      const fitsVertical = c.y >= minTop && c.y + cardH <= maxBottom;
      if (fitsHorizontal && fitsVertical) {
        chosen = c;
        break;
      }
    }

    const clampedX = Math.max(minLeft, Math.min(maxRight - cardW, chosen.x));
    const clampedY = Math.max(minTop, Math.min(maxBottom - cardH, chosen.y));

    previewCard.style.left = `${Math.round(clampedX)}px`;
    previewCard.style.top = `${Math.round(clampedY)}px`;
  }

  function applyHighlightState() {
    const hasSelection = Boolean(activeProjectId);
    const connectedProjectIds = new Set();

    if (hasSelection) {
      connectedProjectIds.add(activeProjectId);
      linkVisuals.forEach((lv) => {
        const isConnected =
          lv.sourceId === activeProjectId || lv.targetId === activeProjectId;
        lv.baseLine.classList.toggle("is-highlighted", isConnected);
        lv.baseLine.classList.toggle("is-dimmed", !isConnected);
        lv.pulseLine.classList.toggle("is-highlighted", isConnected);
        lv.junctionGroup.classList.toggle("is-highlighted", isConnected);
        lv.junctionGroup.classList.toggle("is-dimmed", !isConnected);
        if (isConnected) {
          connectedProjectIds.add(lv.sourceId);
          connectedProjectIds.add(lv.targetId);
        }
      });

      branchVisuals.forEach((bv) => {
        const isConnected = bv.projectId === activeProjectId;
        bv.group.classList.toggle("is-highlighted", isConnected);
        bv.group.classList.toggle("is-dimmed", !isConnected);
      });
    } else {
      linkVisuals.forEach((lv) => {
        lv.baseLine.classList.remove("is-highlighted", "is-dimmed");
        lv.pulseLine.classList.remove("is-highlighted");
        lv.junctionGroup.classList.remove("is-highlighted", "is-dimmed");
      });
      branchVisuals.forEach((bv) => {
        bv.group.classList.remove("is-highlighted", "is-dimmed");
      });
    }

    structuralLayer.classList.toggle("is-dimmed", hasSelection);

    nodeVisuals.forEach((nv) => {
      const isSelf = nv.projectId === activeProjectId;
      const isRelated =
        hasSelection && !isSelf && connectedProjectIds.has(nv.projectId);
      const isDimmed = hasSelection && !isSelf && !isRelated;
      nv.el.classList.toggle("is-active", isSelf);
      nv.el.classList.toggle("is-related", isRelated);
      nv.el.classList.toggle("is-dimmed", isDimmed);
      nv.el.setAttribute("aria-expanded", String(isSelf));
    });
  }

  function openPreview(projectId, { pin = false } = {}) {
    window.clearTimeout(closeTimer);
    if (!projectMap.has(projectId)) return;

    activeProjectId = projectId;
    if (pin) {
      pinnedProjectId = projectId;
    }

    renderPreviewContent(projectId);
    previewCard.hidden = false;
    positionPreviewCard(projectId);
    window.requestAnimationFrame(() => {
      previewCard.classList.add("is-visible");
    });

    applyHighlightState();
    onSelectProject?.(projectId);
    onLayoutChange?.();
  }

  function closePreview({ force = false } = {}) {
    window.clearTimeout(closeTimer);
    if (!force && pinnedProjectId) return;

    activeProjectId = null;
    pinnedProjectId = null;
    previewCard.classList.remove("is-visible");
    previewCard.hidden = true;
    applyHighlightState();
    onLayoutChange?.();
  }

  function scheduleClose() {
    window.clearTimeout(closeTimer);
    if (pinnedProjectId) return;
    closeTimer = window.setTimeout(() => {
      closePreview();
    }, 180);
  }

  function navigateToProject(projectId) {
    onSelectProject?.(projectId);
    window.location.hash = `#/projetos/${projectId}`;
  }

  nodeVisuals.forEach((nv, idx) => {
    const pid = nv.projectId;

    nv.el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch" || isCompactViewport()) return;
      openPreview(pid);
    });

    nv.el.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch" || isCompactViewport()) return;
      scheduleClose();
    });

    nv.el.addEventListener("focus", () => {
      if (suppressFocusOpen) {
        suppressFocusOpen = false;
        return;
      }
      openPreview(pid);
    });

    nv.el.addEventListener("blur", (e) => {
      const nextTarget = e.relatedTarget;
      if (
        nextTarget &&
        (previewCard.contains(nextTarget) ||
          projectNodeGroup.contains(nextTarget))
      ) {
        return;
      }
      scheduleClose();
    });

    nv.el.addEventListener("click", (e) => {
      e.preventDefault();
      if (isCompactViewport() || e.pointerType === "touch") {
        openPreview(pid, { pin: true });
        return;
      }
      navigateToProject(pid);
    });

    nv.el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (isCompactViewport()) {
          openPreview(pid, { pin: true });
        } else {
          navigateToProject(pid);
        }
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        closePreview({ force: true });
        return;
      }

      let nextIndex = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIndex = (idx + 1) % nodeVisuals.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIndex = (idx - 1 + nodeVisuals.length) % nodeVisuals.length;
      } else if (e.key === "Home") {
        nextIndex = 0;
      } else if (e.key === "End") {
        nextIndex = nodeVisuals.length - 1;
      }

      if (nextIndex !== null) {
        e.preventDefault();
        const targetNode = nodeVisuals[nextIndex];
        targetNode.el.focus();
        openPreview(targetNode.projectId);
      }
    });
  });

  previewCard.addEventListener("pointerenter", () => {
    window.clearTimeout(closeTimer);
  });

  previewCard.addEventListener("pointerleave", () => {
    if (!isCompactViewport()) {
      scheduleClose();
    }
  });

  previewCard.addEventListener("focusout", (e) => {
    const nextTarget = e.relatedTarget;
    if (
      nextTarget &&
      (previewCard.contains(nextTarget) ||
        projectNodeGroup.contains(nextTarget))
    ) {
      return;
    }
    if (!pinnedProjectId) {
      scheduleClose();
    }
  });

  previewCard.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      const returnId = activeProjectId;
      closePreview({ force: true });
      if (returnId) {
        nodeVisuals.find((n) => n.projectId === returnId)?.el.focus();
      }
    }
  });

  spCloseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const returnId = activeProjectId;
    closePreview({ force: true });
    if (returnId) {
      suppressFocusOpen = true;
      nodeVisuals.find((n) => n.projectId === returnId)?.el.focus();
    }
  });

  spLink?.addEventListener("click", () => {
    if (activeProjectId) {
      onSelectProject?.(activeProjectId);
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (!activeProjectId) return;
    if (container.contains(e.target)) return;
    const returnId = activeProjectId;
    closePreview({ force: true });
    if (returnId && previewCard.contains(document.activeElement)) {
      suppressFocusOpen = true;
      nodeVisuals.find((n) => n.projectId === returnId)?.el.focus();
    }
  });

  const heroSection = container.closest(".hero-section") || container;
  heroSection.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const rect = heroSection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerTargetX = Math.max(-1, Math.min(1, nx));
    pointerTargetY = Math.max(-1, Math.min(1, ny));
  });

  heroSection.addEventListener("pointerleave", () => {
    pointerTargetX = 0;
    pointerTargetY = 0;
  });

  function syncGeometry(timeSec) {
    pointerX += (pointerTargetX - pointerX) * 0.05;
    pointerY += (pointerTargetY - pointerY) * 0.05;

    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      const orbitX = prefersReduced
        ? 0
        : Math.cos(timeSec * 0.48 + n.ph) * n.rx;
      const orbitY = prefersReduced
        ? 0
        : Math.sin(timeSec * 0.42 + n.ph) * n.ry;
      const depthShiftX = pointerX * n.z * 11;
      const depthShiftY = pointerY * n.z * 9;

      n.liveX = n.x + orbitX + depthShiftX;
      n.liveY = n.y + orbitY + depthShiftY;
      nodeVisuals[i].el.setAttribute(
        "transform",
        `translate(${n.liveX.toFixed(1)}, ${n.liveY.toFixed(1)})`,
      );
    }

    for (let i = 0; i < STRUCTURAL_VERTICES.length; i += 1) {
      const sv = STRUCTURAL_VERTICES[i];
      const orbitX = prefersReduced
        ? 0
        : Math.cos(timeSec * 0.5 + sv.ph) * sv.rx;
      const orbitY = prefersReduced
        ? 0
        : Math.sin(timeSec * 0.44 + sv.ph) * sv.ry;
      const depthShiftX = pointerX * sv.z * 13;
      const depthShiftY = pointerY * sv.z * 10;

      liveStructVerts[i].x = sv.x + orbitX + depthShiftX;
      liveStructVerts[i].y = sv.y + orbitY + depthShiftY;
      structVertEls[i].setAttribute("cx", liveStructVerts[i].x.toFixed(1));
      structVertEls[i].setAttribute("cy", liveStructVerts[i].y.toFixed(1));
    }

    for (let i = 0; i < STRUCTURAL_FACETS.length; i += 1) {
      const f = STRUCTURAL_FACETS[i];
      const pts = f.points
        .map((ref) => {
          const pt = resolvePoint(ref);
          return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
        })
        .join(" ");
      facetEls[i].setAttribute("points", pts);
      if (!prefersReduced) {
        const wave = Math.sin(timeSec * f.speed + f.ph) * 0.14;
        facetEls[i].setAttribute(
          "opacity",
          Math.max(0.14, f.baseOp + wave).toFixed(2),
        );
      }
    }

    for (let i = 0; i < STRUCTURAL_EDGES.length; i += 1) {
      const e = STRUCTURAL_EDGES[i];
      const va = resolvePoint(e.a);
      const vb = resolvePoint(e.b);
      structEdgeEls[i].setAttribute("x1", va.x.toFixed(1));
      structEdgeEls[i].setAttribute("y1", va.y.toFixed(1));
      structEdgeEls[i].setAttribute("x2", vb.x.toFixed(1));
      structEdgeEls[i].setAttribute("y2", vb.y.toFixed(1));
    }

    for (let i = 0; i < linkVisuals.length; i += 1) {
      const lv = linkVisuals[i];
      const src = nodeMap.get(lv.sourceId);
      const dst = nodeMap.get(lv.targetId);
      if (!src || !dst) continue;

      lv.baseLine.setAttribute("x1", src.liveX.toFixed(1));
      lv.baseLine.setAttribute("y1", src.liveY.toFixed(1));
      lv.baseLine.setAttribute("x2", dst.liveX.toFixed(1));
      lv.baseLine.setAttribute("y2", dst.liveY.toFixed(1));

      lv.pulseLine.setAttribute("x1", src.liveX.toFixed(1));
      lv.pulseLine.setAttribute("y1", src.liveY.toFixed(1));
      lv.pulseLine.setAttribute("x2", dst.liveX.toFixed(1));
      lv.pulseLine.setAttribute("y2", dst.liveY.toFixed(1));

      const mx = (src.liveX + dst.liveX) * 0.5;
      const my = (src.liveY + dst.liveY) * 0.5;
      lv.junctionGroup.setAttribute(
        "transform",
        `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`,
      );
    }

    for (let i = 0; i < branchVisuals.length; i += 1) {
      const bv = branchVisuals[i];
      const src = nodeMap.get(bv.projectId);
      if (!src) continue;
      const driftX = prefersReduced
        ? 0
        : Math.cos(timeSec * 0.46 + bv.vector.ph) * bv.vector.rx;
      const driftY = prefersReduced
        ? 0
        : Math.sin(timeSec * 0.4 + bv.vector.ph) * bv.vector.ry;
      const tx = src.liveX + bv.vector.dx + driftX;
      const ty = src.liveY + bv.vector.dy + driftY;

      bv.line.setAttribute("x1", src.liveX.toFixed(1));
      bv.line.setAttribute("y1", src.liveY.toFixed(1));
      bv.line.setAttribute("x2", tx.toFixed(1));
      bv.line.setAttribute("y2", ty.toFixed(1));
      bv.terminal.setAttribute(
        "transform",
        `translate(${tx.toFixed(1)}, ${ty.toFixed(1)})`,
      );
    }

    if (!prefersReduced && graph.signalRoute.length >= 2) {
      const segCount = graph.signalRoute.length - 1;
      const cycle = (timeSec * 0.28) % 1;
      const scaled = cycle * segCount;
      const segIdx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - segIdx;
      const easedT = localT * localT * (3 - 2 * localT);

      const startNode = nodeMap.get(graph.signalRoute[segIdx]);
      const endNode = nodeMap.get(graph.signalRoute[segIdx + 1]);
      if (startNode && endNode) {
        const px = startNode.liveX + (endNode.liveX - startNode.liveX) * easedT;
        const py = startNode.liveY + (endNode.liveY - startNode.liveY) * easedT;
        packetDot.setAttribute("cx", px.toFixed(1));
        packetDot.setAttribute("cy", py.toFixed(1));
        packetHalo.setAttribute("cx", px.toFixed(1));
        packetHalo.setAttribute("cy", py.toFixed(1));
      }
    }

    if (activeProjectId && !previewCard.hidden && !isCompactViewport()) {
      positionPreviewCard(activeProjectId);
    }
  }

  syncSvgAria();
  updateNodeAriaLabels();
  syncGeometry(0);

  if (!prefersReduced) {
    structEdgeEls.forEach((line, idx) => {
      const x1 = Number(line.getAttribute("x1"));
      const y1 = Number(line.getAttribute("y1"));
      const x2 = Number(line.getAttribute("x2"));
      const y2 = Number(line.getAttribute("y2"));
      const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
      window.setTimeout(
        () => {
          line.style.strokeDashoffset = "0";
          window.setTimeout(() => {
            line.style.strokeDasharray = "";
            line.style.strokeDashoffset = "";
          }, 1150);
        },
        240 + idx * 28,
      );
    });
  }

  let rafId = null;
  let isVisible = true;
  const startTime = performance.now();

  function tick(now) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    const elapsedSec = (now - startTime) * 0.001;
    syncGeometry(elapsedSec);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (prefersReduced || rafId !== null) return;
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.05 },
    );
    observer.observe(container);
  }

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
      if (activeProjectId && !previewCard.hidden) {
        positionPreviewCard(activeProjectId);
      }
    });
    resizeObserver.observe(container);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (isVisible) {
      startLoop();
    }
  });

  window.addEventListener("langchange", () => {
    syncSvgAria();
    updateNodeAriaLabels();
    if (activeProjectId && !previewCard.hidden) {
      renderPreviewContent(activeProjectId);
      positionPreviewCard(activeProjectId);
    }
  });

  startLoop();

  return {
    selectProject(projectId) {
      openPreview(projectId, { pin: true });
    },
    clearSelection() {
      closePreview({ force: true });
    },
  };
}
