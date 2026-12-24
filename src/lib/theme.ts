// Theme preference: shared by the pre-paint inline script (ThemeScript.astro),
// the header theme switcher, and the token tests.

export type ThemeChoice = "system" | "light" | "dark";

export const themeChoices: { id: ThemeChoice; label: string; icon: "monitor" | "sun" | "moon" }[] = [
  { id: "system", label: "System", icon: "monitor" },
  { id: "light", label: "Light", icon: "sun" },
  { id: "dark", label: "Dark", icon: "moon" },
];

// localStorage key. Holds "light" or "dark" for an explicit choice; absent
// means "follow the operating system". Same key and values as the previous
// site, so earlier choices carry over.
export const themeStorageKey = "theme";

// Browser UI color (<meta name="theme-color">). Must equal
// --hds-page-color-primary in each theme; test/design-system.test.mjs checks.
export const themeColor = { light: "#ffffff", dark: "#161616" } as const;

export function readThemeChoice(): ThemeChoice {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

export function applyThemeChoice(choice: ThemeChoice) {
  const root = document.documentElement;
  try {
    if (choice === "system") localStorage.removeItem(themeStorageKey);
    else localStorage.setItem(themeStorageKey, choice);
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
  syncThemeColor(choice);
  window.dispatchEvent(new CustomEvent("themechange", { detail: { choice } }));
}

// An explicit choice overrides both media-scoped theme-color tags.
function syncThemeColor(choice: ThemeChoice) {
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const scheme = meta.media.includes("dark") ? "dark" : "light";
    meta.content = themeColor[choice === "system" ? scheme : choice];
  }
}
