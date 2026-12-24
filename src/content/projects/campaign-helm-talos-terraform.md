---
title: "Campaign Helm: Talos layer"
subtitle: "Talos machine configuration and bootstrap in Terraform"
summary: "Terraform for everything that talks to the Talos API in Campaign Helm's clusters: cluster secrets, machine configuration, etcd bootstrap, client configuration, Cilium, and the Argo CD install on the management cluster."
category: "Platform engineering"
order: 4
status: in-development
icon: server-cluster
technologies: ["Terraform", "Terragrunt", "Talos Linux", "Kubernetes", "Cilium", "Argo CD", "Tailscale"]
privateSource: true
startDate: "2026-12-07"
---

## Overview

[Campaign Helm](/projects/campaign-helm)'s infrastructure repositories are split by provider. This one owns the Talos layer, using the `siderolabs/talos` provider: it starts where the Proxmox repository leaves off (VMs exist) and stops where the GitOps repository takes over (the cluster has a pod network).

## What's implemented

- **A reusable module** for one cluster's Talos layer, with one root per cluster that mirrors the Proxmox repository's layout.
- **Cluster secrets in state.** Certificate authorities and bootstrap tokens live in Terraform state, which is the source of truth for them, in a remote backend that only this repository's service identity can write.
- **Node inventory from the Proxmox stack**, read from its state rather than duplicated.
- **Selectable access paths.** Terraform, `talosctl`, and `kubectl` reach nodes over the tailnet by default, or through a tunnel when a node isn't on it yet.
- **Tailnet join, off by default.** Each node can join the tailnet with its own cluster's credentials, so one cluster's key can't reach another's nodes. A root that enables it refuses to plan without the key.
- **Kubernetes API over a Tailscale Service**, hosted by every control plane, so Argo CD on the management cluster reaches the API with failover.

## Current status

Two clusters, a development cluster and a management cluster, are managed here. Changes roll out as staged configuration, applied node by node.

The repository is private. I'm glad to walk through it on a call.
