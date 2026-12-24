---
title: "Cloudflare as code"
subtitle: "Terraform for a DNS zone, its records, and scoped tokens"
summary: "Terraform for my Cloudflare account: a DNS zone and record imported from the console rather than recreated, and a least-privilege API token for a dynamic-DNS updater, with each stack in its own directory and state."
category: "Cloud infrastructure"
order: 16
status: in-development
icon: cloud
technologies: ["Terraform", "Cloudflare", "GitHub Actions"]
privateSource: true
startDate: "2026-10-10"
---

## Overview

This repository brings my Cloudflare account under Terraform. It's one of the repositories that manage the infrastructure around my [homelab](/projects/homelab), and it follows the same rule: if a setting isn't in Git, it shouldn't exist. Console edits count as drift, and the next plan reverts them.

## Personal and Campaign Helm repositories

My infrastructure repositories come in two sets: `lowranceworks/*` for what I own personally, and `campaignhelm/*` for Campaign Helm, where each repository manages an account Campaign Helm owns. The reasons are explained on the [Proxmox project](/projects/proxmox-terraform).

This repository is the personal side of Cloudflare. Campaign Helm's zones are managed separately, with records in its [DNSControl repository](/projects/campaign-helm-dnscontrol) and tunnels and Access policies in its [Cloudflare repository](/projects/campaign-helm-cloudflare-terraform). For now those zones still sit in my personal Cloudflare account; moving them to an account Campaign Helm owns is planned.

## What's implemented

- **The zone and an existing record**, imported from the console rather than recreated, so adopting Terraform didn't mean touching live DNS.
- **A scoped API token** for a dynamic-DNS updater: read and write on DNS records in this one zone, and nothing else.
- **A GitHub Actions workflow** that checks formatting, validates, and plans on pull requests, uploads the plan for review, and applies from `main` behind an environment approval. It isn't working yet (see below).

## Decisions and tradeoffs

**Directories, not workspaces.** Each leaf directory, such as `domains/prod/<zone>`, is its own root module and state, so the blast radius of a change is visible from the path. There's one zone, so there's no `nonprod` tier to pretend otherwise.

**Terraform owns the record, not its address.** The record points at a residential connection whose IP changes, and the updater rewrites it when it does. The record ignores changes to that one field; otherwise every plan would show drift on a value Terraform deliberately doesn't control. It also stays DNS-only, because Cloudflare's HTTP proxy can't carry the non-HTTP traffic the service receives.

**Two tokens, two jobs.** Terraform runs with its own token; the updater gets a separate one that can only edit DNS in one zone. Cloudflare shows a token's value only once, at creation, so the output is marked sensitive, and rotating it is a documented replace.

**Pinned provider.** The Cloudflare provider is pinned within major version 5, which renamed resources and changed schemas, and the lock file is committed. Upgrades are deliberate.

## Current status

Plans and applies run locally, and state is local too. Moving state to a remote backend (Terraform Cloud or Cloudflare R2) is the next step; until then the CI workflow has no state to plan against, so it isn't usable. The layout leaves room for networking stacks such as Tunnels and Zero Trust rules, but none exist yet.

The repository is private. I'm glad to walk through it on a call.
