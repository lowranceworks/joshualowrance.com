---
title: "Campaign Helm: Tailscale configuration"
subtitle: "The tailnet policy, DNS, and automation keys in Terraform"
summary: "Terraform for Campaign Helm's tailnet: the policy file, DNS, tailnet settings, OAuth clients for automation, and Tailscale Services, split into roots that each request only their own OAuth scopes."
category: "Cloud infrastructure"
order: 6
status: in-development
icon: shield-check
technologies: ["Terraform", "Terragrunt", "Tailscale"]
privateSource: true
startDate: "2026-12-07"
---

## Overview

This repository manages [Campaign Helm](/projects/campaign-helm)'s Tailscale network with the `tailscale/tailscale` provider. Private access to the clusters runs through it.

## What's implemented

- **The policy file**, managed whole, and applied before anything that depends on it.
- **DNS and tailnet settings.**
- **OAuth clients** for the Kubernetes operator and for Talos nodes joining the tailnet.
- **A Tailscale Service** for a cluster's Kubernetes API, so clients reach whichever control plane is up.
- **Least-privilege roots.** Each root requests only the OAuth scopes it needs, and roots apply in dependency order with Terragrunt.

Roots for device approval, log streaming, and webhooks are laid out but empty.

## Current status

In use for the Campaign Helm clusters. State is remote; credentials come only from the environment.

The repository is private. I'm glad to walk through it on a call.
