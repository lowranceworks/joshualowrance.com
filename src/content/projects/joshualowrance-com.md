---
title: "joshualowrance.com"
subtitle: "This site"
summary: "My personal site and resume: a static Astro site served by unprivileged nginx from a container image, with every hostname smoke-tested in CI and a Cloudflare Worker behind the contact form."
category: "Web development"
order: 13
status: in-development
icon: monitor
technologies: ["Astro", "TypeScript", "nginx", "Docker", "GitHub Actions", "Cloudflare Workers", "Playwright"]
links:
  website: "https://joshualowrance.com"
  repository: "https://github.com/lowranceworks/joshualowrance.com"
startDate: "2026-03-26"
---

## Overview

This is the site you're reading. It's a static Astro site, and the repository is public.

## What's implemented

- **Content collections** for projects, writing, and notes, with schemas that require only what's known, so a page can't claim a field nobody verified.
- **One source for the resume.** The resume page and its PDF come from the same data; a script renders the PDF with a headless browser.
- **Design tokens.** Styles use generated design-system tokens only, and the test suite rejects raw colors.
- **A container image**: the built site on unprivileged nginx, which also handles the redirects for the resume subdomain, `www`, and my other domain.
- **CI on every push**: type checks, tests, and the build. On `main`, the image is built, smoke-tested for every hostname it serves (status codes and redirects), and pushed to GitHub's container registry.
- **A contact form** backed by a Cloudflare Worker on the site's route. It validates with the same rules as the browser, rate-limits by IP address, sends mail through Cloudflare's email binding with no stored secrets, and logs only error codes.

## Current status

The rebuild is in progress.
