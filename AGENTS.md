# joshualowrance.com: agent notes

Personal site and resume for Joshua Lowrance. Astro, static output. Read
[docs/DEVELOPMENT.MD](docs/DEVELOPMENT.MD) for layout and commands, and
[docs/design-system.md](docs/design-system.md) before touching styles.

## Verify

```sh
npm run check && npm test && npm run build
```

## Content rules

Every claim must be true and defensible in an interview.

- **No invented facts.** No metrics, users, customers, adoption, outcomes,
  dates, repository URLs, or technologies that the resume or a repository
  doesn't support. Leave an optional field out rather than guess.
- **Professional vs. independent.** Employer work lives on `/experience` and
  the resume (`src/data/profile.ts`). `/projects` is independent work only.
  Never imply independent work (Campaign Helm, the homelab, the agent operator)
  was done for an employer, or that Campaign Helm is an employer or has
  customers or production workloads.
- **Implemented vs. planned.** Say "I've built" only for what exists. Planned
  work is labeled as planned. Campaign Helm's operator defines and enforces the
  agent execution boundary; agents don't execute yet.
- **Titles.** The current employment title is `currentRole.role` (from the
  experience list). The resume headline (`person.resumeHeadline`, with
  `person.resumeFocus`) names specializations, never a job title; the site
  identity line is `person.discipline`. Never present "Senior Platform
  Engineer" as a held title, and never change historical employment titles.
- **Resume.** One source: `src/data/profile.ts`. Projects are not on the
  resume. Regenerate the PDF after any change; it must stay one page.
- **Home page.** Capability blocks are an icon, a heading, and a 30–60 word
  paragraph: no technology tags, keyword lists, or employer names. Major League
  Baseball (the current employer) appears at most once, in the experience
  summary.
- **Private repositories.** Describe design decisions at the level already
  public on the site. No cluster names, client or organization names,
  hostnames, credentials, or internal document references.
- First person, professional, plain. No promotional filler.

## Structure rules

- Styles use `--hds-*` tokens and `--site-*` aliases only; `npm test` rejects
  raw colors. Theme values are generated (`npm run tokens:themes`).
- Projects come from the `projects` collection through `src/lib/projects.ts`;
  never hard-code a project list on a page.
- Navigation lives in `src/data/navigation.ts` (header and footer).
