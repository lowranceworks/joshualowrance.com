// Render the 1200x630 social sharing image to public/og.png, using the site's
// Helios colors and system font stack. Copy comes from the same values as src/data/profile.ts;
// rerun after changing the name, title, or headline.
//
// Usage: npm run og:image
// Needs a local Chromium: set CHROMIUM_PATH, or install one with
// `npx playwright install chromium`.
import { chromium } from "playwright-core";
import { tokenSets } from "./hds-themes.mjs";

const name = "Joshua Lowrance";
const title = "Platform Engineering · Cloud Infrastructure · Automation";
const headline = "I build platforms that automate work and empower engineers.";
const footer = "Platform engineering · DevOps · GitOps · Automation";
const site = "joshualowrance.com";

const out = new URL("../public/og.png", import.meta.url).pathname;

// Colors and fonts come from the classic Helios tokens, like the site.
const { classic: t } = tokenSets();
const hds = (name) => t.get(`--hds-${name}`);

const html = `<!doctype html><html><head><style>
* { box-sizing: border-box; margin: 0; }
body {
  width: 1200px; height: 630px; padding: 72px 80px; display: flex; flex-direction: column;
  background: ${hds("page-color-primary")}; color: ${hds("foreground-color-strong")};
  font-family: ${hds("typography-font-stack-text")};
  border-top: 8px solid ${hds("foreground-color-action")};
}
.who { font-size: 30px; font-weight: 500; }
.who span { color: ${hds("foreground-color-faint")}; }
h1 { font-family: ${hds("typography-font-stack-display")}; font-weight: 700; font-size: 72px; line-height: 1.1;
  letter-spacing: -1px; margin-top: 40px; max-width: 980px; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end;
  padding-top: 28px; border-top: 1px solid ${hds("border-color-strong")};
  font-family: ${hds("typography-font-stack-code")}; font-size: 22px; color: ${hds("foreground-color-faint")}; }
</style></head><body>
<p class="who">${name} <span>· ${title}</span></p>
<h1>${headline}</h1>
<div class="foot"><span>${footer}</span><span>${site}</span></div>
</body></html>`;

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out });
  console.log(`Wrote ${out}`);
} finally {
  await browser.close();
}
