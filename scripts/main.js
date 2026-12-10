import { initTheme, getTheme } from "./theme.js";
import { initI18n, applyTranslations, t } from "./i18n.js";
import { initSchematic } from "./schematic.js";
import { initProjects } from "./projects.js";
import { initRouter } from "./router.js";
import { initIntroSequence, initScrollReveals, initSignalTrace } from "./signal-trace.js";

const PROFILE_LINKS = [
  {
    labelKey: null,
    fixedLabel: "GITHUB",
    display: "github.com/LeonanFr ↗",
    url: "https://github.com/LeonanFr"
  },
  {
    labelKey: "about.writingLabel",
    fixedLabel: null,
    display: "leonan-freitas.onrender.com ↗",
    url: "https://leonan-freitas.onrender.com"
  },
  {
    labelKey: null,
    fixedLabel: "DISCORD",
    display: null,
    url: null
  }
];

function renderAboutLinks() {
  const container = document.getElementById("about-links");
  if (!container) return;

  const activeLinks = PROFILE_LINKS.filter((item) => Boolean(item.url && item.display));
  container.innerHTML = activeLinks
    .map((item) => {
      const label = item.labelKey ? t(item.labelKey) : item.fixedLabel;
      return `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="link-item">
          <span class="mono-label">${label}</span>
          <span>${item.display}</span>
        </a>
      `;
    })
    .join("");
}

function initPortrait() {
  const figure = document.getElementById("hero-portrait");
  const img = document.getElementById("hero-portrait-img");
  if (!figure || !img) return;

  function showImage() {
    figure.classList.remove("is-fallback");
  }

  function showFallback() {
    figure.classList.add("is-fallback");
  }

  img.addEventListener("load", showImage);
  img.addEventListener("error", showFallback);

  if (img.complete) {
    if (img.naturalWidth > 0) {
      showImage();
    } else {
      showFallback();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("project-detail-view");

  initTheme(themeToggle);
  initI18n(langToggle, getTheme);
  initPortrait();
  renderAboutLinks();
  initIntroSequence();

  const observeReveals = initScrollReveals();
  const refreshSignalTrace = initSignalTrace();

  window.addEventListener("themechange", (e) => {
    applyTranslations(e.detail.theme);
  });

  window.addEventListener("langchange", () => {
    renderAboutLinks();
    refreshSignalTrace();
  });

  const projectsController = initProjects({
    onLayoutChange: refreshSignalTrace,
    onObserveReveals: observeReveals
  });

  initSchematic({
    onSelectProject: (projectId) => {
      projectsController.highlightProject(projectId);
    },
    onLayoutChange: refreshSignalTrace
  });

  const router = initRouter({
    homeView,
    detailView,
    projectsController,
    onRouteUpdated: refreshSignalTrace
  });

  function closeMobileMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {
    if (!mobileNav) return;
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  document.querySelectorAll("[data-nav-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("data-nav-target");
      closeMobileMenu();
      router.navigateToSection(targetId);
    });
  });

  document.getElementById("brand-link")?.addEventListener("click", (e) => {
    if (window.location.hash.startsWith("#/")) {
      e.preventDefault();
      closeMobileMenu();
      window.location.hash = "";
    }
  });
});
