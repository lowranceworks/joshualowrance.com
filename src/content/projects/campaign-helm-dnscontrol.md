---
title: "Campaign Helm: DNS"
subtitle: "DNS records as code with DNSControl"
summary: "Campaign Helm's DNS records on Cloudflare, managed with DNSControl: every change is previewed on a pull request and applied on merge, a daily check catches dashboard drift, and a guard blocks unintended changes to email authentication records."
category: "Cloud infrastructure"
order: 8
status: in-development
icon: shield-check
technologies: ["DNSControl", "Cloudflare", "GitHub Actions", "Python"]
privateSource: true
startDate: "2026-12-01"
---

## Overview

This repository owns every DNS record in [Campaign Helm](/projects/campaign-helm)'s zones. Changes reach Cloudflare only through GitHub Actions; the credentials exist only as repository secrets.

## What's implemented

- **Preview, then apply.** A pull request posts the full preview as a comment: anything listed will be created, changed, or deleted. Merging is the approval, and the apply runs on `main`.
- **Daily drift check.** If someone edits a record in the dashboard, the check fails.
- **Email authentication guard.** MX, SPF, DKIM, and DMARC records are pinned in a separate file, and a script fails any change that alters them unless both files change together.
- **Zone import** from Cloudflare as a workflow, so a zone comes under management only after its current records are in the repository.
- **Pinned tooling.** DNSControl is installed at a fixed version with a verified checksum.
- **Snippets per zone**, concatenated in a fixed order because DNSControl has no include mechanism.

## Current status

Two zones are managed. DMARC is in its monitoring phase, with enforcement planned in stages. Branch protection and environment approvals wait on a GitHub plan that supports them for private repositories.

The repository is private. I'm glad to walk through it on a call.
