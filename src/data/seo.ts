import { brand, currentRole, person } from "./profile";

const site = `https://${person.site}`;

// schema.org Person, used on the home and about pages.
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  // The current employment title, not the resume headline.
  jobTitle: currentRole.role,
  worksFor: { "@type": "Organization", name: currentRole.company },
  description: brand.description,
  url: site,
  image: `${site}/og.png`,
  email: `mailto:${person.email}`,
  sameAs: [person.github, person.linkedin],
  knowsAbout: [
    "Platform engineering",
    "Internal developer platforms",
    "DevOps",
    "GitOps",
    "Kubernetes",
    "Argo CD",
    "Terraform",
    "Infrastructure as code",
    "Cloud-native architecture",
    "Infrastructure automation",
  ],
};

export const articleJsonLd = (a: { title: string; description: string; date: Date; path: string; section: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: a.title,
  description: a.description,
  datePublished: a.date.toISOString(),
  articleSection: a.section,
  url: `${site}${a.path}`,
  mainEntityOfPage: `${site}${a.path}`,
  image: `${site}/og.png`,
  author: { "@type": "Person", name: person.name, url: site },
});
