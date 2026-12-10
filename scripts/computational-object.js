const SVG_NS = "http://www.w3.org/2000/svg";

const BASE_VERTICES = [
  { x: 176, y: 108, z: 0.3, rx: 4.5, ry: 3.5, ph: 0.0, tier: "minor" },
  { x: 388, y: 92, z: 0.3, rx: 5.0, ry: 4.0, ph: 1.1, tier: "minor" },
  { x: 448, y: 256, z: 0.3, rx: 4.0, ry: 5.0, ph: 2.2, tier: "minor" },
  { x: 344, y: 412, z: 0.3, rx: 5.0, ry: 3.5, ph: 3.3, tier: "minor" },
  { x: 132, y: 368, z: 0.3, rx: 4.5, ry: 4.5, ph: 4.4, tier: "minor" },
  { x: 108, y: 204, z: 0.3, rx: 3.5, ry: 5.0, ph: 5.5, tier: "minor" },

  { x: 234, y: 154, z: 0.65, rx: 5.5, ry: 4.5, ph: 0.7, tier: "mid" },
  { x: 366, y: 178, z: 0.65, rx: 6.0, ry: 5.0, ph: 1.9, tier: "mid" },
  { x: 352, y: 326, z: 0.65, rx: 5.5, ry: 5.5, ph: 3.1, tier: "mid" },
  { x: 196, y: 312, z: 0.65, rx: 5.0, ry: 5.0, ph: 4.2, tier: "mid" },
  { x: 168, y: 224, z: 0.65, rx: 4.5, ry: 4.0, ph: 5.1, tier: "mid" },

  { x: 278, y: 126, z: 1.0, rx: 6.5, ry: 5.5, ph: 0.4, tier: "signal-primary" },
  { x: 314, y: 248, z: 1.0, rx: 7.0, ry: 6.0, ph: 2.5, tier: "nexus" },
  { x: 246, y: 376, z: 1.0, rx: 6.0, ry: 5.5, ph: 4.7, tier: "signal-secondary" }
];

const FACETS = [
  { indices: [0, 1, 7, 6], cls: "co-facet", baseOp: 0.55, speed: 0.9, ph: 0.3, trim: false },
  { indices: [6, 7, 12, 10], cls: "co-facet-neutral", baseOp: 0.42, speed: 0.7, ph: 2.1, trim: false },
  { indices: [12, 8, 3, 13], cls: "co-facet", baseOp: 0.48, speed: 0.85, ph: 3.8, trim: false },
  { indices: [5, 10, 9, 4], cls: "co-facet-neutral", baseOp: 0.35, speed: 0.65, ph: 5.0, trim: true }
];

const EDGES = [
  { a: 0, b: 1, cls: "co-edge co-edge-hull", trim: false },
  { a: 1, b: 2, cls: "co-edge co-edge-hull", trim: false },
  { a: 2, b: 3, cls: "co-edge co-edge-hull", trim: false },
  { a: 3, b: 4, cls: "co-edge co-edge-hull", trim: false },
  { a: 4, b: 5, cls: "co-edge co-edge-hull", trim: true },
  { a: 5, b: 0, cls: "co-edge co-edge-hull", trim: true },

  { a: 0, b: 6, cls: "co-edge co-edge-rib", trim: false },
  { a: 1, b: 7, cls: "co-edge co-edge-rib", trim: false },
  { a: 2, b: 8, cls: "co-edge co-edge-rib", trim: true },
  { a: 3, b: 8, cls: "co-edge co-edge-rib", trim: false },
  { a: 4, b: 9, cls: "co-edge co-edge-rib", trim: true },
  { a: 5, b: 10, cls: "co-edge co-edge-rib", trim: true },
  { a: 6, b: 7, cls: "co-edge co-edge-rib", trim: false },
  { a: 7, b: 8, cls: "co-edge co-edge-rib", trim: false },
  { a: 8, b: 9, cls: "co-edge co-edge-rib", trim: false },
  { a: 9, b: 10, cls: "co-edge co-edge-rib", trim: false },
  { a: 10, b: 6, cls: "co-edge co-edge-rib", trim: false },

  { a: 11, b: 6, cls: "co-edge co-edge-front", trim: false },
  { a: 11, b: 7, cls: "co-edge co-edge-front", trim: false },
  { a: 11, b: 12, cls: "co-edge co-edge-front", trim: false },
  { a: 10, b: 12, cls: "co-edge co-edge-front", trim: false },
  { a: 7, b: 12, cls: "co-edge co-edge-front", trim: false },
  { a: 12, b: 8, cls: "co-edge co-edge-front", trim: false },
  { a: 12, b: 9, cls: "co-edge co-edge-front", trim: false },
  { a: 12, b: 13, cls: "co-edge co-edge-front", trim: false },
  { a: 9, b: 13, cls: "co-edge co-edge-front", trim: false }
];

const SIGNAL_ROUTE = [11, 7, 12, 9, 13];

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) {
    el.setAttribute(key, String(val));
  }
  return el;
}

export function initComputationalObject() {
  const container = document.getElementById("hero-visual");
  const svg = document.getElementById("computational-object-svg");
  if (!container || !svg) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const liveVerts = BASE_VERTICES.map((v) => ({ x: v.x, y: v.y }));

  const guideGroup = createSvgEl("g", { class: "co-mobile-trim" });
  const guides = [
    { x1: 52, y1: 126, x2: 508, y2: 126 },
    { x1: 52, y1: 376, x2: 508, y2: 376 },
    { x1: 278, y1: 36, x2: 278, y2: 476 },
    { x1: 96, y1: 68, x2: 468, y2: 440 }
  ];
  guides.forEach((g) => {
    guideGroup.appendChild(createSvgEl("line", { ...g, class: "co-guide" }));
  });

  const ticks = [
    [52, 126],
    [508, 126],
    [52, 376],
    [508, 376],
    [278, 36],
    [278, 476]
  ];
  ticks.forEach(([tx, ty]) => {
    guideGroup.appendChild(createSvgEl("line", { x1: tx - 5, y1: ty, x2: tx + 5, y2: ty, class: "co-tick" }));
    guideGroup.appendChild(createSvgEl("line", { x1: tx, y1: ty - 5, x2: tx, y2: ty + 5, class: "co-tick" }));
  });
  svg.appendChild(guideGroup);

  const facetGroup = createSvgEl("g");
  const facetEls = FACETS.map((f) => {
    const poly = createSvgEl("polygon", {
      class: f.trim ? `${f.cls} co-mobile-trim` : f.cls,
      opacity: f.baseOp
    });
    facetGroup.appendChild(poly);
    return poly;
  });
  svg.appendChild(facetGroup);

  const edgeGroup = createSvgEl("g");
  const edgeEls = EDGES.map((e) => {
    const line = createSvgEl("line", {
      class: e.trim ? `${e.cls} co-mobile-trim` : e.cls
    });
    edgeGroup.appendChild(line);
    return line;
  });
  svg.appendChild(edgeGroup);

  const signalWire = createSvgEl("polyline", { class: "co-signal-wire" });
  svg.appendChild(signalWire);

  const vertexGroup = createSvgEl("g");
  const vertexVisuals = BASE_VERTICES.map((v) => {
    if (v.tier === "signal-primary") {
      const halo = createSvgEl("circle", { r: 10.5, class: "co-signal-halo" });
      const core = createSvgEl("circle", { r: 4.2, class: "co-signal-node" });
      vertexGroup.appendChild(halo);
      vertexGroup.appendChild(core);
      return { halo, core };
    }
    if (v.tier === "signal-secondary") {
      const halo = createSvgEl("circle", { r: 8.5, class: "co-signal-halo" });
      const core = createSvgEl("circle", { r: 3.4, class: "co-signal-node" });
      vertexGroup.appendChild(halo);
      vertexGroup.appendChild(core);
      return { halo, core };
    }
    if (v.tier === "nexus") {
      const ring = createSvgEl("circle", { r: 5.5, class: "co-vertex-minor" });
      const dot = createSvgEl("circle", { r: 2.2, class: "co-vertex-mid" });
      vertexGroup.appendChild(ring);
      vertexGroup.appendChild(dot);
      return { halo: ring, core: dot };
    }
    if (v.tier === "mid") {
      const dot = createSvgEl("circle", { r: 2.5, class: "co-vertex-mid" });
      vertexGroup.appendChild(dot);
      return { core: dot };
    }
    const dot = createSvgEl("circle", { r: 2.6, class: "co-vertex-minor" });
    vertexGroup.appendChild(dot);
    return { core: dot };
  });
  svg.appendChild(vertexGroup);

  const packetHalo = createSvgEl("circle", { r: 7, class: "co-signal-halo" });
  const packetDot = createSvgEl("circle", { r: 2.8, class: "co-signal-packet" });
  if (!prefersReduced) {
    svg.appendChild(packetHalo);
    svg.appendChild(packetDot);
  }

  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;

  const heroSection = container.closest(".hero-section") || container;
  heroSection.addEventListener("pointermove", (e) => {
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

    for (let i = 0; i < BASE_VERTICES.length; i += 1) {
      const bv = BASE_VERTICES[i];
      const orbitX = prefersReduced ? 0 : Math.cos(timeSec * 0.52 + bv.ph) * bv.rx;
      const orbitY = prefersReduced ? 0 : Math.sin(timeSec * 0.44 + bv.ph) * bv.ry;
      const depthShiftX = pointerX * bv.z * 14;
      const depthShiftY = pointerY * bv.z * 11;

      liveVerts[i].x = bv.x + orbitX + depthShiftX;
      liveVerts[i].y = bv.y + orbitY + depthShiftY;
    }

    for (let i = 0; i < FACETS.length; i += 1) {
      const f = FACETS[i];
      const pts = f.indices
        .map((idx) => `${liveVerts[idx].x.toFixed(1)},${liveVerts[idx].y.toFixed(1)}`)
        .join(" ");
      facetEls[i].setAttribute("points", pts);
      if (!prefersReduced) {
        const wave = Math.sin(timeSec * f.speed + f.ph) * 0.16;
        facetEls[i].setAttribute("opacity", Math.max(0.15, f.baseOp + wave).toFixed(2));
      }
    }

    for (let i = 0; i < EDGES.length; i += 1) {
      const e = EDGES[i];
      const va = liveVerts[e.a];
      const vb = liveVerts[e.b];
      edgeEls[i].setAttribute("x1", va.x.toFixed(1));
      edgeEls[i].setAttribute("y1", va.y.toFixed(1));
      edgeEls[i].setAttribute("x2", vb.x.toFixed(1));
      edgeEls[i].setAttribute("y2", vb.y.toFixed(1));
    }

    const routePts = SIGNAL_ROUTE.map(
      (idx) => `${liveVerts[idx].x.toFixed(1)},${liveVerts[idx].y.toFixed(1)}`
    ).join(" ");
    signalWire.setAttribute("points", routePts);

    for (let i = 0; i < BASE_VERTICES.length; i += 1) {
      const lv = liveVerts[i];
      const vis = vertexVisuals[i];
      vis.core.setAttribute("cx", lv.x.toFixed(1));
      vis.core.setAttribute("cy", lv.y.toFixed(1));
      if (vis.halo) {
        vis.halo.setAttribute("cx", lv.x.toFixed(1));
        vis.halo.setAttribute("cy", lv.y.toFixed(1));
        if (!prefersReduced && BASE_VERTICES[i].tier.startsWith("signal")) {
          const pulseScale = 1 + Math.sin(timeSec * 2.2 + i) * 0.18;
          vis.halo.setAttribute("r", (10 * pulseScale).toFixed(1));
        }
      }
    }

    if (!prefersReduced) {
      const segCount = SIGNAL_ROUTE.length - 1;
      const cycle = (timeSec * 0.34) % 1;
      const scaled = cycle * segCount;
      const segIndex = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - segIndex;
      const easedT = localT * localT * (3 - 2 * localT);

      const startV = liveVerts[SIGNAL_ROUTE[segIndex]];
      const endV = liveVerts[SIGNAL_ROUTE[segIndex + 1]];
      const px = startV.x + (endV.x - startV.x) * easedT;
      const py = startV.y + (endV.y - startV.y) * easedT;

      packetDot.setAttribute("cx", px.toFixed(1));
      packetDot.setAttribute("cy", py.toFixed(1));
      packetHalo.setAttribute("cx", px.toFixed(1));
      packetHalo.setAttribute("cy", py.toFixed(1));
    }
  }

  syncGeometry(0);

  if (!prefersReduced) {
    edgeEls.forEach((line, idx) => {
      const x1 = Number(line.getAttribute("x1"));
      const y1 = Number(line.getAttribute("y1"));
      const x2 = Number(line.getAttribute("x2"));
      const y2 = Number(line.getAttribute("y2"));
      const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
      window.setTimeout(() => {
        line.style.strokeDashoffset = "0";
        window.setTimeout(() => {
          line.style.strokeDasharray = "";
          line.style.strokeDashoffset = "";
        }, 1300);
      }, 280 + idx * 32);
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
      { threshold: 0.05 }
    );
    observer.observe(container);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (isVisible) {
      startLoop();
    }
  });

  startLoop();
}
