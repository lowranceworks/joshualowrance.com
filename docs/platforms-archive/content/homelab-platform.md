---
title: "Homelab & hybrid cloud platform"
summary: "Kubernetes on Proxmox at home and on GKE, reconciled from Git by one Argo CD instance. Nothing is changed by hand."
category: "Infrastructure engineering"
status: personal
role: "Owner"
period: "Dec 2025 to present"
order: 3
featured: true
stack: ["Talos Linux", "Proxmox", "GKE", "Argo CD", "ApplicationSets", "Helm", "Cilium", "Istio", "Gateway API", "External Secrets", "SOPS", "Tailscale", "Renovate", "Crossplane"]
private: true
resources:
  - label: "talos-clusters on GitHub (public)"
    url: "https://github.com/lowranceworks/talos-clusters"
  - label: "Creating Kubernetes clusters with Talos Linux on Tailscale"
    url: "/writing/creating-kubernetes-clusters-with-talos-linux-on-tailscale"
  - label: "Guide: create a Talos Linux cluster"
    url: "https://github.com/lowranceworks/talos-clusters/blob/main/docs/CREATE_NEW_CLUSTER.md"
  - label: "Guide: upgrade a Talos Linux cluster"
    url: "https://github.com/lowranceworks/talos-clusters/blob/main/docs/UPGRADE_CLUSTER.md"
diagram:
  caption: "How a change reaches the clusters: from a reviewed pull request in Git to every cluster that matches its label."
  columns:
    - heading: "Source"
      nodes:
        - title: "Pull request"
          detail: "Written by me, or opened by Renovate when a pinned version updates"
        - title: "task validate"
          detail: "Lints the YAML and renders every Helm chart before merge"
    - heading: "Control plane"
      nodes:
        - title: "Argo CD"
          detail: "Watches main on the platform cluster"
        - title: "ApplicationSets"
          detail: "Select clusters by label; values layer by provider, then cluster"
    - heading: "Clusters"
      nodes:
        - title: "Proxmox, at home"
          detail: "Talos Linux nodes: platform services and development"
        - title: "GKE, us-west1"
          detail: "Application staging and production"
    - heading: "At runtime"
      nodes:
        - title: "External Secrets"
          detail: "Pulls credentials from GCP Secret Manager; none live in Git"
---

## Overview

A small hybrid cloud I run like production: Kubernetes on Proxmox at home and on Google Kubernetes Engine, all reconciled from Git by a single Argo CD instance. It's where I test the platform patterns I'd defend at work, with nobody else to blame when it breaks.

## Problem

Homelabs usually decay into snowflakes. A quick fix over SSH, a config edited in place, a credential pasted into a file, and six months later nobody, including the owner, can say how a machine got the way it is or rebuild it.

## Objectives

- Nothing changes by hand. If it isn't in Git, it doesn't exist.
- Adding a cluster should mean registering it, not copying manifests.
- No credentials in any repository.
- Every node can be rebuilt from its configuration.

## Architecture

| Cluster | Role | Provider |
|---|---|---|
| `prod-platform-cluster` | Platform services and the Argo CD control plane | Proxmox, at home |
| `dev-app-cluster` | Application development | Proxmox, at home |
| `staging-app-cluster` | Application staging | GKE, us-west1 |
| `prod-app-cluster` | Application production | GKE, us-west1 |

Two repositories do the work:

- **talos-clusters** (public) holds the Talos machine configuration for every node, encrypted with SOPS. Talos has no SSH and no shell, so a node is exactly what its config says it is.
- **k8s-platform** (private) is the GitOps repository. One root Argo CD application bootstraps AppProjects, ApplicationSets, and cluster registrations.

## Implementation

The platform layer is Cilium as the CNI and kube-proxy replacement, Istio and Gateway API for traffic, cert-manager, MetalLB, Longhorn for storage, CloudNativePG for Postgres, RustFS for S3-compatible object storage, the Tailscale operator for private ingress, and Crossplane. Renovate opens pull requests when images update.

Creating and upgrading a cluster are written down step by step in the talos-clusters repository, not kept in someone's memory.

## Engineering decisions

**Resource-first layout.** The repository is organized by what a file is (`argocd/`, `services/`, `config/`), with teams as subfolders, so "where are all the cluster registrations?" has one answer.

**Clusters selected by label.** ApplicationSets match clusters by label, so a new cluster picks up the right platform services when it's registered.

**Layered values.** Helm values resolve from chart defaults, then provider (every Proxmox cluster gets the same Cilium config), then cluster only when a cluster is genuinely different.

**No secrets in Git.** Each cluster registration is a non-sensitive Secret plus an ExternalSecret that pulls credentials from GCP Secret Manager at runtime. Node configs are SOPS-encrypted.

**Access is code too.** Collaborators get declarative Roles and RoleBindings per provider, onboarded with a CSR script and written instructions, and removed the same way.

## Outcomes

- Adding a cluster is a registration and a label, not a copy of manifests.
- No credentials live in either repository.
- Version updates arrive as reviewed pull requests instead of manual upgrades.
- Nodes are reproducible from encrypted configuration, with no shell access to drift them.

The GitOps repository is private because it carries other people's workloads. I'm happy to walk through it on a call.
