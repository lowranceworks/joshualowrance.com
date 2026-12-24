---
title: "Pull request–driven infrastructure as code"
summary: "Proxmox, Cloudflare, and GitHub managed with Terraform. For Cloudflare, a pull request shows the plan and a merge applies it behind an approval."
category: "Infrastructure engineering"
status: personal
role: "Owner"
period: "2024 to present"
order: 4
stack: ["Terraform", "Terragrunt", "GitHub Actions", "Proxmox", "Cloudflare", "GitHub", "cookiecutter"]
private: true
resources:
  - label: "terragrunt-demo on GitHub (public)"
    url: "https://github.com/lowranceworks/terragrunt-demo"
diagram:
  caption: "The change path for the Cloudflare stack today, and for Proxmox once a CI runner can reach the hypervisor."
  columns:
    - heading: "Propose"
      nodes:
        - title: "Pull request"
          detail: "Edit HCL. Console edits are drift and get reverted by the next plan"
    - heading: "Check"
      nodes:
        - title: "fmt, validate, plan"
          detail: "Run by GitHub Actions; the plan is saved as an artifact for review"
    - heading: "Apply"
      nodes:
        - title: "Merge to main"
          detail: "Apply runs behind the production environment approval"
---

## Overview

The infrastructure around my homelab, including the Proxmox hypervisor's access controls, my Cloudflare DNS zone, and my GitHub organizations, is managed with Terraform in its own repositories. For Cloudflare, every change goes through a pull request with a CI plan, the same way application code does. The Proxmox repository uses the same workflow file, with plans run locally for now.

## Problem

Clicking through three vendor consoles leaves no record of who changed what or why, and no way to rebuild it. Credentials created by hand tend to be broader than they need to be and are never rotated.

## Objectives

- Every change visible as a plan before it happens.
- Small, explicit blast radius per stack.
- Scoped, single-purpose API tokens created as code.

## Architecture

Each provider has its own repository. Inside, each leaf directory is one root module with its own state, organized by concern: `access/`, `networking/`, `compute/`, `storage/` for Proxmox; `domains/` for Cloudflare; one directory per organization for GitHub.

## Engineering decisions

**Directories, not workspaces.** Separate root modules make the blast radius of a change explicit, and let backends differ per stack.

**No environment tier that can't exist.** There's one Proxmox cluster and one DNS zone, so there's no `nonprod` directory pretending otherwise. Environment splits appear only where a second environment really exists.

**Identity first.** The Proxmox `access/` stack comes first because every other stack, and every non-Terraform tool, runs under the users, roles, and scoped tokens it defines. A read-only metrics token, for example, is created here.

**Let Terraform own only what it should.** The Proxmox node itself is read as data sources, never managed. Existing Cloudflare resources were imported rather than recreated.

**Reviewed plans only.** In CI, pull requests run `fmt`, `validate`, and `plan` and upload the plan as an artifact. Applies run only from `main`, behind a GitHub environment approval.

## Terragrunt and reusable foundations

Two earlier projects explored keeping Terraform DRY across environments:

- **terragrunt-demo** (public) keeps one module and per-environment Terragrunt configs, so `run-all plan` or `apply` covers every environment, or just one.
- **platform-generator** (private) is a cookiecutter template that bootstraps a company's starting set of repositories, including GitHub organization, teams, people, and repositories as Terraform managed through Terragrunt.

## Status

A personal project that's still growing. Stacks marked as future in each repository haven't been built yet. Proxmox plans and applies run locally because GitHub's hosted runners can't reach the hypervisor's API; a self-hosted runner, Tailscale, or a Cloudflare Tunnel would close that gap. The GitHub organization stacks don't have CI yet. The repositories are private; I can walk through them on a call.
