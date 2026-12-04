const themeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const cssLabThemeKey = "css-lab-tema";

function preferredTheme() {
  try {
    const stored = localStorage.getItem(cssLabThemeKey);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // The device preference still applies when storage is unavailable.
  }
  return themeQuery.matches ? "dark" : "light";
}

document.documentElement.dataset.bsTheme = preferredTheme();
