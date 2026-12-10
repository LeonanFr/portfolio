import { getLang, t } from "./i18n.js";
import { DOMAINS, PROJECTS } from "./projects-data.js";

export { DOMAINS, PROJECTS };

export function initProjects({ onLayoutChange, onObserveReveals } = {}) {
  const filtersEl = document.getElementById("project-filters");
  const containerEl = document.getElementById("projects-container");
  let activeFilter = "all";
  let pulsedProject = null;
  let highlightedProjectId = null;
  const selectedArchNode = {
    copa: 0,
    margem: 0
  };

  function renderFilters() {
    if (!filtersEl) return;
    const lang = getLang();
    const buttons = [
      `<button type="button" class="filter-pill ${activeFilter === "all" ? "is-active" : ""}" data-filter="all" aria-pressed="${activeFilter === "all"}">${t("work.filterAll")}</button>`,
      ...DOMAINS.map(
        (d) =>
          `<button type="button" class="filter-pill ${activeFilter === d.id ? "is-active" : ""}" data-filter="${d.id}" aria-pressed="${activeFilter === d.id}">${d.short[lang]}</button>`
      )
    ];
    filtersEl.innerHTML = buttons.join("");

    filtersEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        pulsedProject = null;
        highlightedProjectId = null;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    if (!containerEl) return;
    const lang = getLang();
    const visible =
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.domains.includes(activeFilter));

    containerEl.innerHTML = visible
      .map((project) => {
        const isHighlighted = highlightedProjectId === project.id;
        const repoLinksHtml = project.repositoryLinks
          .map(
            (l) =>
              `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="control-btn">${l.label}</a>`
          )
          .join("");

        const actionsHtml = `
          <div class="project-links">
            ${repoLinksHtml}
            <a href="#/projetos/${project.id}" class="project-detail-cta">${t("work.openDetail")}</a>
          </div>
        `;

        const sectionsHtml = project.sections
          .map(
            (s) => `
            <div class="project-block">
              <h4>${s.heading[lang]}</h4>
              <p>${s.body[lang]}</p>
            </div>
          `
          )
          .join("");

        let archHtml = "";
        if (project.architecture && project.architecture.length > 0) {
          const activeIdx = selectedArchNode[project.id] ?? 0;
          const isProjectPulsed = pulsedProject === project.id;
          const nodesHtml = project.architecture
            .map((node, i) => {
              const isTargetArrow =
                isProjectPulsed &&
                ((activeIdx === 0 && i === 0) || i === activeIdx - 1);
              return `
                <button type="button" class="arch-node-btn ${i === activeIdx ? "is-selected" : ""}" data-project="${project.id}" data-node="${i}" aria-pressed="${i === activeIdx}">
                  ${node.name}
                </button>
                ${i < project.architecture.length - 1 ? `<span class="arch-arrow ${isTargetArrow ? "is-target" : ""}" aria-hidden="true">→</span>` : ""}
              `;
            })
            .join("");

          archHtml = `
            <div class="arch-inspector">
              <div class="arch-header">
                <span class="mono-label">${lang === "pt" ? "ARQUITETURA INTERATIVA · CLIQUE PARA INSPECIONAR" : "INTERACTIVE ARCHITECTURE · CLICK TO INSPECT"}</span>
              </div>
              <div class="arch-nodes-row">${nodesHtml}</div>
              <div class="arch-detail-box">${project.architecture[activeIdx].detail[lang]}</div>
            </div>
          `;
        }

        const stackHtml = project.technologies
          .map((tech) => `<span class="tag-pill">${tech}</span>`)
          .join("");

        return `
          <article class="project-artifact reveal-item is-visible ${isHighlighted ? "is-constellation-highlighted" : ""}" data-project-id="${project.id}">
            <div class="project-top">
              <div>
                <div class="project-meta">
                  <span class="mono-index">[${project.index}]</span>
                  <span class="status-badge ${project.isWip ? "is-wip" : ""}">${project.status[lang]}</span>
                </div>
                <h3 class="project-title">
                  <a href="#/projetos/${project.id}" class="project-title-link">${project.title}</a>
                </h3>
                <p class="project-subtitle">${project.subtitle[lang]}</p>
              </div>
              ${actionsHtml}
            </div>

            <div class="project-body-grid">${sectionsHtml}</div>
            ${archHtml}
            <div class="project-stack">${stackHtml}</div>
          </article>
        `;
      })
      .join("");

    containerEl.querySelectorAll(".arch-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.project;
        const nIdx = Number(btn.dataset.node);
        selectedArchNode[pid] = nIdx;
        pulsedProject = pid;
        renderProjects();
      });
    });

    onObserveReveals?.();
    onLayoutChange?.();
  }

  renderFilters();
  renderProjects();

  window.addEventListener("langchange", () => {
    pulsedProject = null;
    renderFilters();
    renderProjects();
  });

  return {
    getFilter() {
      return activeFilter;
    },
    setFilter(domainId) {
      activeFilter = domainId;
      pulsedProject = null;
      renderFilters();
      renderProjects();
    },
    highlightProject(projectId) {
      highlightedProjectId = projectId;
      const targetProject = PROJECTS.find((p) => p.id === projectId);
      if (targetProject && activeFilter !== "all" && !targetProject.domains.includes(activeFilter)) {
        activeFilter = "all";
        renderFilters();
        renderProjects();
        return;
      }
      containerEl?.querySelectorAll(".project-artifact").forEach((card) => {
        card.classList.toggle("is-constellation-highlighted", card.dataset.projectId === projectId);
      });
    }
  };
}
