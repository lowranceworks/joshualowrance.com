---
title: "Campaign Helm"
summary: "A workspace where agency teams and AI agents revise creative work, with every change reviewable."
role: "Platform & backend engineer"
period: "Oct 2026 to present"
status: building
order: 2
stack: ["Go", "PostgreSQL", "Kubebuilder", "CEL", "Helm", "Datastar", "Cloudflare"]
private: true
---

## What it is

Campaign Helm gives an agency team one place to gather client knowledge, work with AI agents, revise creative deliverables, see exactly what changed, and approve a specific version. It's early and being built with a first customer.

## My part

I own the platform and much of the backend: the Go API over PostgreSQL, the deployment (Helm chart, container images, environment values), and the Kubernetes operator that runs agent work.

## Running AI agents on Kubernetes without trusting them

Agent jobs can spend money and touch client material, so the interesting work is in the boundary, not the model. The operator defines two namespaced resources:

- **ExecutionEnvironment** names the image an agent runs in. The image must be pinned by sha256 digest. Floating tags are rejected at admission.
- **CampaignRun** is one attempt at one step. Its references are immutable, enforced with CEL validation rules, and its state can only move from `Run` to `Cancel`. A retry is a new object, never a mutation.

A few choices kept it small and safe:

- **No admission webhooks.** Schema and CEL do the enforcing, so there's no extra service whose outage blocks every run.
- **The operator can't create its own work.** Its RBAC can't create or delete the custom resources. Only the application's service identity can, so a controller restart or resync can never re-authorize paid work.
- **The database stays the source of truth.** Clients, approvals, and history live in PostgreSQL. The custom resources carry references only.

It's verified with an envtest suite against a real kube-apiserver and a kind cluster run that checks CEL enforcement and RBAC with impersonation.

The repository is private. I can talk through the design decisions in detail.
