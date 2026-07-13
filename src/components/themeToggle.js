// Light/dark toggle. The CSS already defines both palettes via
// [data-theme="dark"] / [data-theme="light"] tokens (see src/styles/theme.css);
// this just flips the attribute on <html> and remembers the choice.
const STORAGE_KEY = "006208-dashboard-theme";

export function renderThemeToggle(button) {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) document.documentElement.setAttribute("data-theme", stored);

  updateLabel(button);

  button.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentlyDark = current ? current === "dark" : prefersDark;
    const next = currentlyDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY, next);
    updateLabel(button);
  });
}

function updateLabel(button) {
  const current = document.documentElement.getAttribute("data-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = current ? current === "dark" : prefersDark;
  button.textContent = isDark ? "☀︎ 淺色" : "☾ 深色";
}
