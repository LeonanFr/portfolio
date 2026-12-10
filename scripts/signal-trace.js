export function initIntroSequence() {
  const overlay = document.getElementById("intro-overlay");
  const introLogo = document.getElementById("intro-logo");
  const headerLogo = document.getElementById("header-brand-logo");
  const heroTitle = document.getElementById("hero-title");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealHero() {
    if (heroTitle) {
      heroTitle.classList.remove("is-intro-pending");
      heroTitle.classList.add("is-revealed");
    }
  }

  function finishIntro() {
    document.body.classList.remove("is-intro-active");
    if (overlay) {
      overlay.hidden = true;
    }
    revealHero();
  }

  if (prefersReduced || !overlay || !introLogo || !headerLogo) {
    finishIntro();
    return;
  }

  let completed = false;
  let timer = null;
  let failsafeTimer = null;

  function safeFinish() {
    if (timer) window.clearTimeout(timer);
    if (failsafeTimer) window.clearTimeout(failsafeTimer);
    finishIntro();
  }

  try {
    document.body.classList.add("is-intro-active");
    if (heroTitle) {
      heroTitle.classList.remove("is-revealed");
      heroTitle.classList.add("is-intro-pending");
    }
    overlay.hidden = false;

    function runGlide() {
      if (completed) return;
      completed = true;

      try {
        const startRect = introLogo.getBoundingClientRect();
        const targetRect = headerLogo.getBoundingClientRect();

        if (targetRect.width === 0 || startRect.width === 0) {
          safeFinish();
          return;
        }

        const dx = targetRect.left - startRect.left;
        const dy = targetRect.top - startRect.top;
        const scale = targetRect.width / startRect.width;

        overlay.classList.add("is-fading");

        if (typeof introLogo.animate === "function") {
          const anim = introLogo.animate(
            [
              { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
              { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1 }
            ],
            {
              duration: 600,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "forwards"
            }
          );

          anim.onfinish = () => {
            safeFinish();
          };
        } else {
          safeFinish();
        }
      } catch {
        safeFinish();
      }
    }

    timer = window.setTimeout(runGlide, 1420);
    failsafeTimer = window.setTimeout(safeFinish, 2500);

    overlay.addEventListener("click", () => {
      completed = true;
      safeFinish();
    });
  } catch {
    safeFinish();
  }
}

export function initScrollReveals() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal-item");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  function observeAll() {
    document.querySelectorAll(".reveal-item:not(.is-visible)").forEach((el) => {
      observer.observe(el);
    });
  }

  observeAll();
  return observeAll;
}

export function initSignalTrace() {
  const layer = document.getElementById("signal-trace-layer");
  const svg = document.getElementById("signal-trace-svg");
  const basePath = document.getElementById("signal-track-base");
  const activePath = document.getElementById("signal-track-active");
  const nodesGroup = document.getElementById("signal-nodes-group");

  if (!layer || !svg || !basePath || !activePath || !nodesGroup) {
    return () => {};
  }

  let totalLength = 0;
  let nodeRecords = [];
  let ticking = false;

  function buildGeometry() {
    const docHeight = document.documentElement.scrollHeight;
    const vw = window.innerWidth;
    const isCompact = vw <= 960;

    svg.setAttribute("viewBox", `0 0 ${vw} ${docHeight}`);

    const container = document.querySelector("#home-view:not([hidden]) .container, #project-detail-view:not([hidden]) .container");
    const containerRect = container ? container.getBoundingClientRect() : null;

    const railX = isCompact
      ? 7
      : containerRect
        ? Math.max(12, Math.round(containerRect.left + 12))
        : 24;

    const headerEl = document.querySelector(".site-header");
    const footerEl = document.querySelector(".site-footer");
    const startY = headerEl ? headerEl.offsetHeight + 28 : 96;
    const endY = footerEl ? footerEl.offsetTop + 28 : docHeight - 28;

    if (endY <= startY + 20) {
      basePath.setAttribute("d", "");
      activePath.setAttribute("d", "");
      nodesGroup.innerHTML = "";
      return;
    }

    const d = `M ${railX} ${startY} L ${railX} ${endY}`;
    basePath.setAttribute("d", d);
    activePath.setAttribute("d", d);

    totalLength = activePath.getTotalLength();
    activePath.style.strokeDasharray = `${totalLength}`;

    const anchors = Array.from(document.querySelectorAll("[data-signal-anchor]")).filter(
      (el) => el.offsetParent !== null
    );

    const points = [
      { y: startY, hasBranch: false },
      ...anchors
        .map((el) => {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const anchorOffset = el.dataset.signalAnchor === "footer" ? 28 : 92;
          return {
            y: Math.min(endY, Math.max(startY, Math.round(top + anchorOffset))),
            hasBranch: !isCompact && el.dataset.signalAnchor !== "hero" && el.dataset.signalAnchor !== "footer"
          };
        })
        .filter((pt) => pt.y > startY + 24 && pt.y < endY - 12),
      { y: endY, hasBranch: false }
    ];

    nodesGroup.innerHTML = points
      .map((pt, idx) => {
        const branchSvg = pt.hasBranch
          ? `<line class="signal-branch" data-node-idx="${idx}" x1="${railX + 5}" y1="${pt.y}" x2="${railX + 20}" y2="${pt.y}" />`
          : "";
        return `
          ${branchSvg}
          <circle class="signal-node-ring" data-node-idx="${idx}" cx="${railX}" cy="${pt.y}" r="4.5" />
          <circle class="signal-node-core" data-node-idx="${idx}" cx="${railX}" cy="${pt.y}" r="2" />
        `;
      })
      .join("");

    nodeRecords = points.map((pt, idx) => ({
      y: pt.y,
      ring: nodesGroup.querySelector(`.signal-node-ring[data-node-idx="${idx}"]`),
      core: nodesGroup.querySelector(`.signal-node-core[data-node-idx="${idx}"]`),
      branch: nodesGroup.querySelector(`.signal-branch[data-node-idx="${idx}"]`)
    }));

    updateProgress();
  }

  function updateProgress() {
    if (!totalLength) return;

    const scrollTop = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const maxScroll = Math.max(1, docHeight - viewportHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

    const drawn = totalLength * (0.14 + ratio * 0.86);
    activePath.style.strokeDashoffset = `${Math.max(0, totalLength - drawn)}`;

    const reachY = scrollTop + viewportHeight * 0.45;
    nodeRecords.forEach((rec, idx) => {
      const lit = idx === 0 || reachY >= rec.y || ratio >= 0.98;
      rec.ring?.classList.toggle("is-lit", lit);
      rec.core?.classList.toggle("is-lit", lit);
      rec.branch?.classList.toggle("is-lit", lit);
    });
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", buildGeometry, { passive: true });

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => buildGeometry());
    ro.observe(document.body);
  }

  if (document.fonts && typeof document.fonts.ready?.then === "function") {
    document.fonts.ready.then(() => buildGeometry());
  }

  buildGeometry();
  return buildGeometry;
}
