---
title: "GitHub as code"
subtitle: "Repositories and teams in Terraform"
summary: "Terraform for my GitHub repositories and settings, using a community repository module, with existing repositories imported rather than recreated and state kept in my homelab's S3-compatible object storage."
category: "Cloud infrastructure"
order: 17
status: active
icon: github
technologies: ["Terraform", "GitHub", "RustFS", "pre-commit", "TFLint", "tfsec"]
privateSource: true
startDate: "2023-10-16"
---

## Overview

This repository manages my GitHub repositories as code, one directory per account or organization. I started it in 2023 and reworked it in 2026.

## What's implemented

- **Repositories as data.** A list of repository definitions in a variables file, passed to a community module for repository settings, branch protection, collaborators, and teams.
- **Imported, not recreated.** Existing repositories were brought under management with `import` blocks.
- **Teams and membership** for a second organization.
- **Self-hosted state** in an S3-compatible bucket on my homelab, reached over Tailscale.
- **Pre-commit hooks** for formatting, validation, TFLint, tfsec, and generated module documentation.

## Current status

In use. Plans and applies run locally; there's no CI workflow yet.

The repository is private. I'm glad to walk through it on a call.
