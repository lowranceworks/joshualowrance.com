---
title: "Campaign Helm: Cloudflare edge"
subtitle: "Tunnels and Zero Trust Access in Terraform"
summary: "Terraform for Campaign Helm's Cloudflare edge: a Cloudflare Tunnel and its ingress, plus Zero Trust Access applications and policies, imported from the dashboard. DNS records stay in the separate DNSControl repository."
category: "Cloud infrastructure"
order: 9
status: in-development
icon: cloud
technologies: ["Terraform", "Terragrunt", "Cloudflare"]
privateSource: true
startDate: "2026-11-30"
---

## Overview

This repository manages the parts of Cloudflare that aren't DNS for [Campaign Helm](/projects/campaign-helm). Records, including the tunnel's own CNAMEs, belong to the [DNSControl repository](/projects/campaign-helm-dnscontrol), so each record has exactly one owner.

## What's implemented

- **A Cloudflare Tunnel and its ingress** into the management cluster.
- **Zero Trust Access applications and policies** in front of the services the tunnel exposes.
- **Imported, not rebuilt.** These resources were first built in the dashboard and then imported.
- **The connector token never touches Terraform.** It lives in a secret manager, not in state.
- **Remote state** with a service identity limited to this repository's prefix.

## Current status

The edge root is the only one with resources. Roots for DNS, R2, CDN, and certificates are laid out but empty, and there's no deployment automation yet.

The repository is private. I'm glad to walk through it on a call.
