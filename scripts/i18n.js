const STORAGE_KEY = "lf-lang";

const DICTIONARY = {
  pt: {
    "nav.work": "Projetos",
    "nav.method": "Método",
    "nav.about": "Sobre",
    "nav.menu": "Menu",
    "theme.light": "Papel",
    "theme.dark": "Grafite",
    "hero.eyebrow": "ENGENHARIA DE SOFTWARE · SISTEMAS · INTERAÇÃO",
    "hero.role": "Engenheiro de Software · Mestrando em Ciência da Computação",
    "hero.portraitAlt": "Retrato de Leonan Freitas",
    "hero.statement":
      "Construo software atento às duas pontas: o que acontece dentro do sistema e o que a pessoa consegue fazer com ele.",
    "hero.cta": "Ver projetos",
    "hero.writing": "Escrita",
    "schematic.ariaLabel": "Constelação interativa dos projetos",
    "schematic.ariaDesc":
      "Mapa geométrico conectando os quatro projetos do portfólio pelas suas áreas técnicas compartilhadas. Selecione um nó para inspecionar ou abrir a ficha técnica.",
    "schematic.previewRegion": "Prévia do projeto selecionado",
    "schematic.closePreview": "Fechar prévia",
    "schematic.openProject": "Abrir projeto →",
    "schematic.nodeHint": "Pressione Enter para abrir a ficha técnica.",
    "work.title": "Projetos Selecionados",
    "work.filterAll": "Todos (04)",
    "work.openDetail": "Ficha técnica →",
    "detail.back": "← Voltar aos projetos",
    "detail.archTitle": "Componentes & Fluxo",
    "detail.techTitle": "Tecnologias",
    "detail.repoTitle": "Repositórios",
    "detail.demo": "Demonstração ↗",
    "detail.download": "Download ↗",
    "method.title": "Como penso e construo software",
    "method.m1.index": "01 / PROJETO",
    "method.m1.title": "Entender o problema antes da solução",
    "method.m1.desc":
      "Identifico restrições, riscos e condições de uso antes de definir arquitetura ou tecnologia.",
    "method.m2.index": "02 / ARQUITETURA",
    "method.m2.title": "Separar responsabilidades, controlar a execução",
    "method.m2.desc":
      "Organizo interface, regras e processamento para tratar concorrência, comunicação e falhas de forma explícita.",
    "method.m3.index": "03 / INTERAÇÃO",
    "method.m3.title": "A interface faz parte do sistema",
    "method.m3.desc":
      "A interação deve tornar o comportamento compreensível, oferecer retorno no momento certo e manter a pessoa no controle.",
    "about.title": "Sobre",
    "about.p1":
      "Sou Engenheiro de Software e mestrando em Ciência da Computação. Trabalho entre sistemas distribuídos, desenvolvimento nativo e Interação Humano-Computador.",
    "about.p2":
      "Também escrevo ficção e poesia. Essa prática alimenta meu interesse por linguagem, estrutura e ferramentas que apoiam o processo criativo sem substituí-lo.",
    "about.writingLabel": "PORTFÓLIO DE ESCRITA",
    "footer.note": "Construído com HTML · CSS · JavaScript"
  },
  en: {
    "nav.work": "Work",
    "nav.method": "Method",
    "nav.about": "About",
    "nav.menu": "Menu",
    "theme.light": "Paper",
    "theme.dark": "Graphite",
    "hero.eyebrow": "SOFTWARE ENGINEERING · SYSTEMS · INTERACTION",
    "hero.role": "Software Engineer · M.Sc. Student in Computer Science",
    "hero.portraitAlt": "Portrait of Leonan Freitas",
    "hero.statement":
      "I build software with attention to both sides: what happens inside a system and what people can do with it.",
    "hero.cta": "Explore projects",
    "hero.writing": "Writing",
    "schematic.ariaLabel": "Interactive project constellation",
    "schematic.ariaDesc":
      "Geometric map connecting the four portfolio projects through their shared technical domains. Select a node to inspect or open its technical sheet.",
    "schematic.previewRegion": "Selected project preview",
    "schematic.closePreview": "Close preview",
    "schematic.openProject": "Open project →",
    "schematic.nodeHint": "Press Enter to open project details.",
    "work.title": "Selected Work",
    "work.filterAll": "All (04)",
    "work.openDetail": "Project details →",
    "detail.back": "← Back to projects",
    "detail.archTitle": "Components & Flow",
    "detail.techTitle": "Technologies",
    "detail.repoTitle": "Repositories",
    "detail.demo": "Live demo ↗",
    "detail.download": "Download ↗",
    "method.title": "How I Build Software",
    "method.m1.index": "01 / PROBLEM DESIGN",
    "method.m1.title": "Understand the problem before the solution",
    "method.m1.desc":
      "I identify constraints, risks, and usage conditions before defining architecture or choosing technologies.",
    "method.m2.index": "02 / ARCHITECTURE",
    "method.m2.title": "Separate responsibilities, control execution",
    "method.m2.desc":
      "I organize interfaces, business logic, and processing to handle concurrency, communication, and failures explicitly.",
    "method.m3.index": "03 / INTERACTION",
    "method.m3.title": "The interface is part of the system",
    "method.m3.desc":
      "Interaction should make system behavior understandable, provide timely feedback, and keep people in control.",
    "about.title": "About",
    "about.p1":
      "I am a Software Engineer and an M.Sc. student in Computer Science. My work spans distributed systems, native development, and Human-Computer Interaction.",
    "about.p2":
      "I also write fiction and poetry. This practice informs my interest in language, structure, and tools that support the creative process without replacing it.",
    "about.writingLabel": "WRITING PORTFOLIO",
    "footer.note": "Built with HTML · CSS · JavaScript"
  }
};

let currentLang = "pt";

export function getLang() {
  return currentLang;
}

export function t(key) {
  return DICTIONARY[currentLang]?.[key] || DICTIONARY.pt[key] || key;
}

export function applyTranslations(theme) {
  document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "theme.light") {
      el.textContent = theme === "dark" ? t("theme.light") : t("theme.dark");
    } else {
      el.textContent = t(key);
    }
  });
  const portraitImg = document.getElementById("hero-portrait-img");
  if (portraitImg) {
    portraitImg.alt = t("hero.portraitAlt");
  }
}

export function initI18n(langBtn, getThemeFn) {
  const saved = localStorage.getItem(STORAGE_KEY);
  currentLang = saved === "en" || saved === "pt" ? saved : "pt";
  if (langBtn) {
    langBtn.textContent = currentLang === "pt" ? "EN" : "PT";
    langBtn.setAttribute("aria-pressed", String(currentLang === "en"));
  }
  applyTranslations(getThemeFn());

  langBtn?.addEventListener("click", () => {
    currentLang = currentLang === "pt" ? "en" : "pt";
    localStorage.setItem(STORAGE_KEY, currentLang);
    if (langBtn) {
      langBtn.textContent = currentLang === "pt" ? "EN" : "PT";
      langBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }
    applyTranslations(getThemeFn());
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: currentLang } }));
  });
}
