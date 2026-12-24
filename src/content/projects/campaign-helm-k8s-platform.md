---
title: "Campaign Helm: Kubernetes platform"
subtitle: "GitOps for Campaign Helm's clusters"
summary: "The GitOps repository for Campaign Helm's Kubernetes clusters: Argo CD configuration, cluster registration, and the platform services every cluster runs, deployed by ApplicationSets that select clusters by label."
category: "Platform engineering"
order: 3
status: in-development
icon: git-branch
technologies: ["Kubernetes", "Argo CD", "Helm", "Kustomize", "External Secrets", "cert-manager", "MetalLB", "Longhorn", "Tailscale"]
privateSource: true
startDate: "2026-12-07"
---

## Overview

This repository holds what runs inside [Campaign Helm](/projects/campaign-helm)'s Kubernetes clusters. The clusters themselves are built elsewhere (Proxmox networks and VMs, then the Talos layer and Cilium); this repository takes over once a cluster has a working pod network.

## What's implemented

- **Argo CD bootstrap.** An app-of-apps root that reads AppProjects, ApplicationSets, Applications, and cluster registrations from their own directories.
- **Scopes and teams.** An organization scope run by a platform team and a software-engineering scope limited to the application's namespaces, enforced by AppProjects.
- **Label-based selection.** Cluster registrations carry labels for team, provider, environment, and optional capabilities such as storage. ApplicationSets deploy a service wherever the labels match, so adding a cluster means registering it, not copying manifests.
- **Platform services.** Gateway API, MetalLB, cert-manager, External Secrets, Longhorn or local-path storage, and the Tailscale operator, from wrapper charts with pinned versions.
- **Layered values.** Chart defaults, then provider values, then per-cluster values only where a cluster really differs.
- **No credentials in Git.** Remote cluster registrations are ExternalSecrets resolved from a secret manager.
- **Validation in CI** on every pull request, plus runbooks for migrations and collaborator access.

## Current status

The management cluster runs Argo CD and the platform services. The development cluster is declared and waits on its secret store; a QA cluster is planned.

The repository is private. I'm glad to walk through it on a call.
