---
title: "Campaign Helm"
summary: "A workspace where agency teams and AI agents revise creative work, with every change reviewable. I own the platform and the Kubernetes operator that runs agent jobs."
category: "SaaS & agentic platforms"
status: in-development
role: "Platform & backend engineer"
period: "Oct 2026 to present"
order: 4
featured: true
stack: ["Go", "PostgreSQL", "Kubebuilder", "CEL", "Helm", "Datastar", "Cloudflare"]
private: true
diagram:
  caption: "Who is allowed to create agent work. The database stays the source of truth; custom resources carry references only."
  columns:
    - heading: "Application"
      nodes:
        - title: "Go API"
          detail: "The only identity allowed to create or cancel runs"
        - title: "PostgreSQL"
          detail: "Clients, approvals, and history"
    - heading: "Kubernetes API"
      nodes:
        - title: "ExecutionEnvironment"
          detail: "Image pinned by sha256 digest; floating tags rejected at admission"
        - title: "CampaignRun"
          detail: "Immutable references enforced with CEL; state moves Run to Cancel only"
    - heading: "Operator"
      nodes:
        - title: "Controller"
          detail: "Runs agent jobs; RBAC cannot create or delete its own work"
---

## Overview

Campaign Helm is a product I'm building for agency teams. It gives a team one place to gather client knowledge, work with AI agents, revise creative deliverables, see exactly what changed, and approve a specific version. It's early and being built with a first customer.

I own the platform and much of the backend: the Go API over PostgreSQL, the deployment (Helm chart, container images, environment values), and the Kubernetes operator that runs agent work.

## Problem

Agent jobs can spend money and touch client material. Running them is easy; running them so that nothing can quietly re-run paid work, swap the image underneath, or act without an approved request is the hard part. The interesting work is in that boundary, not in the model.

## Architecture

The operator defines two namespaced resources:

- **ExecutionEnvironment** names the image an agent runs in. The image must be pinned by sha256 digest. Floating tags are rejected at admission.
- **CampaignRun** is one attempt at one step. Its references are immutable, enforced with CEL validation rules, and its state can only move from `Run` to `Cancel`. A retry is a new object, never a mutation.

## Engineering decisions

**No admission webhooks.** Schema and CEL do the enforcing, so there's no extra service whose outage blocks every run.

**The operator can't create its own work.** Its RBAC can't create or delete the custom resources. Only the application's service identity can, so a controller restart or resync can never re-authorize paid work.

**The database stays the source of truth.** Clients, approvals, and history live in PostgreSQL. The custom resources carry references only.

## Verification

The operator is tested with an envtest suite against a real kube-apiserver, plus a kind cluster run that checks CEL enforcement and RBAC with impersonation.

## Status

In development. The repository is private. I can talk through the design decisions in detail.
