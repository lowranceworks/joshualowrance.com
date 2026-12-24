---
title: "Talos clusters"
subtitle: "Encrypted Talos Linux configuration and runbooks"
summary: "The public half of my homelab: encrypted Talos Linux machine configuration for every cluster, with runbooks for creating and upgrading clusters over Tailscale."
category: "Cloud infrastructure"
order: 3
status: active
icon: server-cluster
technologies: ["Talos Linux", "SOPS", "Tailscale", "Task", "pre-commit"]
links:
  repository: "https://github.com/lowranceworks/talos-clusters"
startDate: "2025-12-29"
relatedPosts: ["creating-kubernetes-clusters-with-talos-linux-on-tailscale"]
---

## Overview

This repository holds the Talos Linux machine configuration for the Kubernetes clusters on my [homelab](/projects/homelab). It's public, so others can use the patterns, and everything sensitive in it is encrypted.

## What's in it

- **One directory per cluster**, laid out as `provider/organization/lifecycle/cluster`, with the shared control-plane and worker configuration and a small patch per node.
- **Selective encryption with SOPS.** Only sensitive values are encrypted, so hostnames and other non-secret fields stay readable in review. Decrypted files are gitignored and never committed.
- **Task commands** to encrypt, decrypt, check status, and verify every file decrypts.
- **Pre-commit checks** that block decrypted files, private keys, and common secret patterns.
- **Runbooks** for creating a cluster and upgrading one, written down rather than kept in memory.

## Guides

- [Create a Talos Linux cluster](https://github.com/lowranceworks/talos-clusters/blob/main/docs/CREATE_NEW_CLUSTER.md)
- [Upgrade a Talos Linux cluster](https://github.com/lowranceworks/talos-clusters/blob/main/docs/UPGRADE_CLUSTER.md)
