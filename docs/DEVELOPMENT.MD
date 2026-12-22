# Development

## Prerequisites

- Node.js 24 (Astro 7 needs 22.23.4 or newer)
- npm
- Docker or Podman, for container testing
- A local Chromium, only to regenerate the resume PDF

## Local development

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (types and templates)
npm run build      # static output in dist/
npm run preview    # serve dist/
```

## Where things live

```
src/
  data/profile.ts        # Resume and homepage facts: one source for both
  content/posts/         # Writing (Markdown)
  content/work/          # Selected work and case studies (Markdown)
  content/notes/         # Runbook links
  content.config.ts      # Frontmatter schemas
  pages/                 # Routes: /, /writing, /work/<slug>, /resume
  lib/topology.ts        # three.js homelab scene (lazy-loaded)
  styles/global.css      # Design tokens and shared styles
deploy/nginx/            # nginx config baked into the image
scripts/resume-pdf.mjs   # Renders /resume to public/joshua-lowrance-resume.pdf
```

## Adding a post

Drop a Markdown file in `src/content/posts/`. The filename becomes the slug (`my-post.md` is served at `/writing/my-post`).

```yaml
---
title: "Post title"
date: "2026-12-22"
description: "One-sentence summary"
mode: professional # or personal; used by the filter on /writing
topics: ["kubernetes", "homelab"]
draft: false
---
```

## Adding work

Drop a Markdown file in `src/content/work/`. Set `private: true` for private repositories; the page becomes the case study and no repository link is shown.

## Updating the resume

Edit `src/data/profile.ts`, then regenerate the PDF and commit it with the change:

```sh
npm run build
CHROMIUM_PATH=/path/to/chromium npm run resume:pdf
```

Without `CHROMIUM_PATH`, the script uses Playwright's Chromium (`npx playwright install chromium`).

## Container build and test

```sh
docker build -f Containerfile -t localhost/joshualowrance.com:latest .
docker run --rm -p 8080:8080 localhost/joshualowrance.com:latest
curl -H 'Host: resume.joshualowrance.com' http://localhost:8080/
```

Or with Podman:

```sh
podman build -f Containerfile -t localhost/joshualowrance.com:latest .
podman play kube test/pod.yaml
podman play kube --down test/pod.yaml
```

The container listens on 8080, runs as a non-root user, and exposes `/healthz` for probes.

## CI/CD

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yaml` | PR to `main` | `astro check` and build |
| `publish.yaml` | Push to `main` | Build the image, smoke test every hostname, push to GHCR |
