import { getLang, t } from "./i18n.js";
import { PROJECTS } from "./projects-data.js";

export function initRouter({ homeView, detailView, projectsController, onRouteUpdated }) {
  const signalEl = document.getElementById("route-signal");
  let savedScrollY = 0;
  let savedFilter = "all";
  let isDetailOpen = false;
  let selectedDetailNode = 0;
  let detailNodePulsed = false;

  function triggerSignalSweep() {
    if (!signalEl) return;
    signalEl.classList.remove("is-active");
    void signalEl.offsetWidth;
    signalEl.classList.add("is-active");
  }

  function animateViewEnter(viewEl) {
    if (!viewEl) return;
    viewEl.classList.remove("is-entering");
    void viewEl.offsetWidth;
    viewEl.classList.add("is-entering");
  }

  function runRouteTransition(updateDomFn, targetView) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      updateDomFn();
      onRouteUpdated?.();
      return;
    }

    triggerSignalSweep();

    if (typeof document.startViewTransition === "function") {
      const transition = document.startViewTransition(() => {
        updateDomFn();
      });
      transition.finished.finally(() => {
        onRouteUpdated?.();
      });
    } else {
      updateDomFn();
      animateViewEnter(targetView);
      onRouteUpdated?.();
    }
  }

  function parseProjectId(hash) {
    const match = hash.match(/^#\/projetos\/([a-z0-9-]+)$/i);
    return match ? match[1] : null;
  }

  function renderProjectDetail(project) {
    const lang = getLang();

    const repoButtons = project.repositoryLinks
      .map(
        (repo) =>
          `<a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="btn-ghost">${repo.label}</a>`
      )
      .join("");

    const demoButton = project.demoUrl
      ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">${t("detail.demo")}</a>`
      : "";

    const downloadButton = project.downloadUrl
      ? `<a href="${project.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost">${t("detail.download")}</a>`
      : "";

    const hasActions = Boolean(repoButtons || demoButton || downloadButton);
    const actionsBlock = hasActions
      ? `<div class="detail-actions">${demoButton}${downloadButton}${repoButtons}</div>`
      : "";

    const galleryBlock =
      project.gallery && project.gallery.length > 0
        ? `
        <div class="detail-gallery">
          ${project.gallery
            .map(
              (item) => `
              <figure class="gallery-figure">
                <img src="${item.src}" alt="${item.alt[lang] || ""}" loading="lazy" />
                ${item.caption ? `<figcaption>${item.caption[lang]}</figcaption>` : ""}
              </figure>
            `
            )
            .join("")}
        </div>
      `
        : "";

    const sectionsBlock = project.sections
      .map(
        (sec) => `
        <article class="detail-card">
          <h3>${sec.heading[lang]}</h3>
          <p>${sec.body[lang]}</p>
        </article>
      `
      )
      .join("");

    const detailsBlock = project.details
      ? `
        <section class="detail-extended">
          <h3>${lang === "pt" ? "Visão Técnica" : "Technical Overview"}</h3>
          <p>${project.details[lang]}</p>
        </section>
      `
      : "";

    let architectureBlock = "";
    if (project.architecture && project.architecture.length > 0) {
      if (selectedDetailNode >= project.architecture.length) {
        selectedDetailNode = 0;
      }
      const nodesHtml = project.architecture
        .map((node, idx) => {
          const isTargetArrow =
            detailNodePulsed &&
            ((selectedDetailNode === 0 && idx === 0) || idx === selectedDetailNode - 1);
          return `
            <button type="button" class="arch-node-btn ${idx === selectedDetailNode ? "is-selected" : ""}" data-detail-node="${idx}" aria-pressed="${idx === selectedDetailNode}">
              ${node.name}
            </button>
            ${idx < project.architecture.length - 1 ? `<span class="arch-arrow ${isTargetArrow ? "is-target" : ""}" aria-hidden="true">→</span>` : ""}
          `;
        })
        .join("");

      architectureBlock = `
        <section class="detail-extended">
          <div class="arch-header">
            <span class="mono-label">${t("detail.archTitle")}</span>
          </div>
          <div class="arch-nodes-row">${nodesHtml}</div>
          <div class="arch-detail-box">${project.architecture[selectedDetailNode].detail[lang]}</div>
        </section>
      `;
    }

    const techBlock = `
      <section class="detail-extended">
        <div class="arch-header">
          <span class="mono-label">${t("detail.techTitle")}</span>
        </div>
        <div class="project-stack" style="margin-top: 0;">
          ${project.technologies.map((tech) => `<span class="tag-pill">${tech}</span>`).join("")}
        </div>
      </section>
    `;

    detailView.innerHTML = `
      <section class="detail-section" data-signal-anchor="detail">
        <div class="container">
          <div class="detail-topbar">
            <button type="button" class="control-btn" id="detail-back-btn">${t("detail.back")}</button>
            <span class="mono-index">[${project.index}]</span>
          </div>

          <header class="detail-header">
            <span class="status-badge ${project.isWip ? "is-wip" : ""}">${project.status[lang]}</span>
            <h1 class="detail-title">${project.title}</h1>
            <p class="detail-subtitle">${project.subtitle[lang]}</p>
            ${actionsBlock}
          </header>

          ${galleryBlock}
          <div class="detail-grid">${sectionsBlock}</div>
          ${detailsBlock}
          ${architectureBlock}
          ${techBlock}
        </div>
      </section>
    `;

    detailView.querySelector("#detail-back-btn")?.addEventListener("click", () => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.hash = "#work";
      }
    });

    detailView.querySelectorAll("[data-detail-node]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDetailNode = Number(btn.dataset.detailNode);
        detailNodePulsed = true;
        renderProjectDetail(project);
      });
    });
  }

  function syncRoute(animate = true) {
    const hash = window.location.hash;
    const projectId = parseProjectId(hash);
    const project = projectId ? PROJECTS.find((p) => p.id === projectId) : null;

    if (project) {
      const wasOpen = isDetailOpen;
      if (!wasOpen) {
        savedScrollY = window.scrollY;
        savedFilter = projectsController.getFilter();
        selectedDetailNode = 0;
        detailNodePulsed = false;
      }
      isDetailOpen = true;

      const applyDetail = () => {
        homeView.hidden = true;
        detailView.hidden = false;
        renderProjectDetail(project);
        window.scrollTo({ top: 0, behavior: "instant" });
      };

      if (animate && !wasOpen) {
        runRouteTransition(applyDetail, detailView);
      } else {
        applyDetail();
        onRouteUpdated?.();
      }
      return;
    }

    if (isDetailOpen) {
      isDetailOpen = false;

      const applyHome = () => {
        detailView.hidden = true;
        detailView.innerHTML = "";
        homeView.hidden = false;
        projectsController.setFilter(savedFilter);

        if (hash && hash !== "#" && hash !== "#top") {
          const target = document.querySelector(hash);
          if (target) {
            target.scrollIntoView({ behavior: "instant" });
            return;
          }
        }
        window.scrollTo({ top: savedScrollY, behavior: "instant" });
      };

      if (animate) {
        runRouteTransition(applyHome, homeView);
      } else {
        applyHome();
        onRouteUpdated?.();
      }
      return;
    }

    if (hash && hash.startsWith("#") && !hash.startsWith("#/")) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    onRouteUpdated?.();
  }

  window.addEventListener("hashchange", () => syncRoute(true));
  window.addEventListener("langchange", () => {
    if (isDetailOpen) {
      const projectId = parseProjectId(window.location.hash);
      const project = PROJECTS.find((p) => p.id === projectId);
      if (project) {
        detailNodePulsed = false;
        renderProjectDetail(project);
        onRouteUpdated?.();
      }
    }
  });

  syncRoute(false);

  return {
    navigateToSection(sectionId) {
      if (isDetailOpen) {
        window.location.hash = `#${sectionId}`;
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };
}
