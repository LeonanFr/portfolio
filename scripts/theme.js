const STORAGE_KEY = "lf-theme";

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}

export function applyTheme(theme, toggleBtn) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(theme === "light"));
  }
  window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
}

export function initTheme(toggleBtn) {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initial = saved === "light" || saved === "dark" ? saved : "dark";
  applyTheme(initial, toggleBtn);

  toggleBtn?.addEventListener("click", () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next, toggleBtn);
  });
}
