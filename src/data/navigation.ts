// Primary site navigation, shared by the header and footer. The site name in
// the header links home and isn't listed here.
export const primaryNav = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

// True when `path` is the link's page or one of its subpages.
export const isCurrent = (path: string, href: string) => path === href || path.startsWith(`${href}/`);
