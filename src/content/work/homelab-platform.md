---
title: "Homelab platform"
summary: "Four Kubernetes clusters on two providers, run from one Git repository by Argo CD."
role: "Owner"
period: "Dec 2025 to present"
status: running
order: 1
stack: ["Talos Linux", "Proxmox", "GKE", "Argo CD", "Cilium", "Istio", "External Secrets", "SOPS", "Renovate"]
repo: "https://github.com/lowranceworks/talos-clusters"
private: true
---

## Why it exists

I wanted a place to run the same platform patterns I'd defend at work, with nobody else to blame when it breaks. The rule is that nothing gets changed by hand. If it isn't in Git, it doesn't exist.

## The shape of it

| Cluster | Role | Provider |
|---|---|---|
| `prod-platform-cluster` | Platform services and the Argo CD control plane | Proxmox, at home |
| `dev-app-cluster` | Application development | Proxmox, at home |
| `staging-app-cluster` | Application staging | GKE, us-west1 |
| `prod-app-cluster` | Application production | GKE, us-west1 |

Two repositories do the work:

- **talos-clusters** (public) holds the Talos machine configuration for every node, encrypted with SOPS. Talos has no SSH and no shell, so a node is exactly what its config says it is. Creating and upgrading a cluster are written runbooks, not memory.
- **k8s-platform** (private) is the GitOps repository. One root Argo CD application bootstraps AppProjects, ApplicationSets, and cluster registrations. ApplicationSets match clusters by label, so adding a cluster means registering it, not copying manifests.

## Decisions worth explaining

**Resource-first layout.** The repo is organized by what a file is (`argocd/`, `services/`, `config/`) with teams as subfolders, so "where are all the cluster registrations?" has one answer.

**Layered values.** Helm values resolve from chart defaults, then provider (every Proxmox cluster gets the same Cilium config), then cluster only when a cluster is genuinely different.

**No secrets in Git.** Each cluster registration is a non-sensitive Secret plus an ExternalSecret that pulls credentials from GCP Secret Manager at runtime. Node configs are SOPS-encrypted.

**Access is code too.** Collaborators get declarative Roles and RoleBindings per provider, onboarded with a CSR script and a written runbook, and removed the same way.

## What runs on it

Cilium as the CNI and kube-proxy replacement, Istio and Gateway API for traffic, cert-manager, MetalLB, Longhorn for storage, CloudNativePG for Postgres, RustFS for S3-compatible object storage, the Tailscale operator for private ingress, and Crossplane. Renovate opens pull requests when images update.

This site will be served from the platform cluster too.

The GitOps repository is private because it carries other people's workloads. I'm happy to walk through it on a call.
