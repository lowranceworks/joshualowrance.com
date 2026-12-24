// Design-system guards: official-token provenance, theme wiring, and WCAG 2.2
// AA contrast for the token pairs the site actually uses, in both themes.
// Run with: npm test
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { buildCss, output, tokenSets } from "../scripts/hds-themes.mjs";
import { themeColor } from "../src/lib/theme.ts";

const { classic, dark: darkOverrides } = tokenSets();
const themes = {
  light: classic,
  dark: new Map([...classic, ...darkOverrides]),
};

// --- color math (WCAG 2.x relative luminance, alpha composited) -----------

function parse(value) {
  const v = value.trim();
  let m = v.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = v.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const [r, g, b, a = "1"] = m[1].split(/[\s,/]+/).filter(Boolean);
    return [+r, +g, +b, +a];
  }
  throw new Error(`Unparseable color: ${value}`);
}

const over = ([r, g, b, a], [br, bg, bb]) => [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
const lum = ([r, g, b]) => {
  const c = (x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
};
function contrast(theme, fgToken, bgToken) {
  const t = themes[theme];
  const get = (n) => {
    const v = t.get(`--hds-${n}`);
    assert.ok(v, `missing token --hds-${n} in ${theme}`);
    return parse(v);
  };
  const page = get("page-color-primary");
  const bg = over(get(bgToken), page);
  const fg = over(get(fgToken), bg);
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

// --- tests -------------------------------------------------------------------

test("hds-themes.css is generated from the installed tokens package", () => {
  assert.equal(readFileSync(output, "utf8"), buildCss(), "Run `npm run tokens:themes` and commit the result.");
});

test("theme-color meta values match --hds-page-color-primary", () => {
  assert.equal(themeColor.light, themes.light.get("--hds-page-color-primary"));
  assert.equal(themeColor.dark, themes.dark.get("--hds-page-color-primary"));
});

const text = [
  ["foreground-color-strong", "page-color-primary"],
  ["foreground-color-strong", "surface-color-primary"],
  ["foreground-color-strong", "surface-color-strong"],
  ["foreground-color-strong", "surface-color-critical"],
  ["foreground-color-primary", "page-color-primary"],
  ["foreground-color-primary", "page-color-faint"],
  ["foreground-color-primary", "surface-color-primary"],
  ["foreground-color-primary", "surface-color-faint"],
  ["foreground-color-primary", "surface-color-interactive-hover"],
  ["foreground-color-faint", "page-color-primary"],
  ["foreground-color-faint", "page-color-faint"],
  ["foreground-color-faint", "surface-color-primary"],
  ["foreground-color-faint", "surface-color-faint"],
  ["foreground-color-action", "page-color-primary"],
  ["foreground-color-action", "page-color-faint"],
  ["foreground-color-action", "surface-color-primary"],
  ["foreground-color-action-hover", "page-color-primary"],
  ["foreground-color-action-active", "page-color-primary"],
  ["foreground-color-success-on-surface", "page-color-primary"],
  ["foreground-color-success-on-surface", "surface-color-primary"],
  ["foreground-color-high-contrast", "surface-color-high-contrast"],
  ["button-foreground-color-primary-default", "button-surface-color-primary-default"],
  ["button-foreground-color-primary-hover", "button-surface-color-primary-hover"],
  ["button-foreground-color-primary-active", "button-surface-color-primary-active"],
  ["button-foreground-color-secondary-default", "button-surface-color-secondary-default"],
  ["button-foreground-color-secondary-hover", "button-surface-color-secondary-hover"],
  ["button-foreground-color-secondary-active", "button-surface-color-secondary-active"],
  ["form-control-foreground-color-default", "form-control-surface-color-default"],
  // Placeholder: --site-color-placeholder (foreground-faint), see themes.css.
  ["foreground-color-faint", "form-control-surface-color-default"],
  ["form-label-foreground-color", "page-color-primary"],
  ["form-label-foreground-color", "surface-color-primary"],
  ["form-error-foreground-color", "page-color-primary"],
  ["form-error-foreground-color", "surface-color-primary"],
  ["tag-static-foreground-color-default", "tag-static-surface-color-default"],
  ["tag-link-foreground-color-primary-default", "tag-link-surface-color-primary-default"],
  // Tag link hover/active surfaces: --site-color-tag-link-surface-*, see themes.css.
  ["tag-link-foreground-color-primary-hover", "surface-color-interactive-hover"],
  ["tag-link-foreground-color-primary-active", "surface-color-interactive-active"],
  ["dropdown-list-item-foreground-color-action-default", "surface-color-primary"],
  ["dropdown-list-item-foreground-color-action-hover", "surface-color-interactive-hover"],
  ["dismiss-button-foreground-color-default", "surface-color-faint"],
  // Badges (project status)
  ["foreground-color-primary", "surface-color-strong"],
  ["foreground-color-highlight-on-surface", "surface-color-highlight"],
  ["foreground-color-success-on-surface", "surface-color-success"],
];

// Non-text UI (WCAG 1.4.11): control borders, focus ring, indicators.
const ui = [
  ["form-control-border-color-default", "form-control-surface-color-default"],
  ["focus-color-action-external", "page-color-primary"],
  ["focus-color-action-external", "surface-color-primary"],
  ["foreground-color-action", "page-color-primary"], // tab/nav indicator
  ["foreground-color-faint", "page-color-primary"], // timeline marker ring
];

for (const theme of ["light", "dark"]) {
  for (const [fg, bg] of text) {
    test(`${theme}: ${fg} on ${bg} ≥ 4.5:1`, () => {
      const ratio = contrast(theme, fg, bg);
      assert.ok(ratio >= 4.5, `${ratio.toFixed(2)}:1`);
    });
  }
  for (const [fg, bg] of ui) {
    test(`${theme}: ${fg} on ${bg} ≥ 3:1 (non-text)`, () => {
      const ratio = contrast(theme, fg, bg);
      assert.ok(ratio >= 3, `${ratio.toFixed(2)}:1`);
    });
  }
}

// Components must consume tokens, never raw colors. The token sources and
// the generated theme file are the only places literal colors may live.
test("no raw color literals outside token files", () => {
  const root = new URL("../src/", import.meta.url).pathname;
  const allowed = new Set(["styles/tokens.css", "styles/hds-themes.css"]);
  const files = [];
  const walk = (dir) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(astro|css)$/.test(f)) files.push(p);
    }
  };
  walk(root);
  const offenders = [];
  for (const file of files) {
    const rel = file.slice(root.length);
    if (allowed.has(rel)) continue;
    // Only style blocks/stylesheets; strip comments first.
    let css = readFileSync(file, "utf8");
    if (file.endsWith(".astro")) css = [...css.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
    css = css.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of css.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/gi)) offenders.push(`${rel}: ${m[0]}`);
  }
  assert.deepEqual(offenders, []);
});
