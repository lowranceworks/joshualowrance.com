// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://joshualowrance.com",
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes("/resume") })],
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
});
