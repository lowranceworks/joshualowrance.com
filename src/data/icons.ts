// Names of the Helios Flight icons the site inlines (components/ui/Icon.astro).
// Shared with the content schemas so an unknown icon fails the build.
export const iconNames = [
  "arrow-left",
  "arrow-right",
  "check",
  "chevron-down",
  "cloud",
  "download",
  "external-link",
  "git-branch",
  "github",
  "layers",
  "linkedin",
  "mail",
  "menu",
  "monitor",
  "moon",
  "printer",
  "repeat",
  "search",
  "server-cluster",
  "shield-check",
  "sparkle",
  "sun",
  "tag",
  "unlock",
  "x",
] as const;

export type IconName = (typeof iconNames)[number];
