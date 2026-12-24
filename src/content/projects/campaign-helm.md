---
title: "Campaign Helm"
subtitle: "Agentic automation platform"
summary: "An independent platform I'm building for orchestrating AI agents and automating marketing workflows, with an emphasis on isolated execution, reproducible infrastructure, and extensible integrations."
category: "Platform engineering"
order: 1
featured: true
status: in-development
icon: sparkle
technologies: ["Go", "PostgreSQL", "Kubernetes", "Kubebuilder", "CEL", "Helm"]
links:
  website: "https://campaignhelm.ai"
websiteNote: "Intended home of the project. No public application is running there yet."
privateSource: true
startDate: "2026-10-22"
---

## Overview

Campaign Helm is an independent software project I'm building to apply agentic automation to marketing workflows. The aim is one workspace where people and AI agents work from the same client knowledge: agents carry out structured work and produce deliverables, people review exactly what changed between revisions, and a specific, identifiable version is what gets approved.

I treat it as an engineering project first. The product idea is simple to state; the hard part is running agent work in a way that is isolated, reproducible, and impossible to trigger by accident.

## Motivation

Agent jobs can spend money and touch client material. That makes the execution boundary, not the model, the core problem: which image an agent runs in, who is allowed to start a run, and what happens when something restarts halfway through. I wanted to work through those questions with real code, using the platform patterns I rely on professionally: declarative resources, Git as the source of truth, and controllers that reconcile rather than improvise.

## What's implemented

- **Application API.** A Go service over PostgreSQL, described by an OpenAPI contract, with organization-scoped login, clients, campaigns, deliverables, and retained revision history.
- **Kubernetes operator.** A Kubebuilder operator that defines the execution boundary for agent work through two custom resources (below).
- **Run dispatch.** The API records a run, creates the matching `CampaignRun` in the cluster under the application's own service identity, and reports back whether the operator admitted it.
- **Deployment.** A Helm chart, container images, and per-environment values. The development environment runs on my [homelab](/projects/homelab).
- **Web interface.** An early server-rendered interface for clients, campaigns, and deliverables. Parts of it still run on fixture data.

## The execution boundary

The operator defines two namespaced resources:

- **ExecutionEnvironment** names the image an agent runs in. The image must be pinned by `sha256` digest, and floating tags are rejected at admission, so a run always uses exactly the bits that were reviewed.
- **CampaignRun** is one attempt at one step. Its references are immutable, enforced by CEL validation rules, and its state can only move from `Run` to `Cancel`. A retry is a new object, never a mutation of an old one.

### Decisions and tradeoffs

**No admission webhooks.** The schema and CEL rules do the enforcing. A webhook would be one more service whose outage blocks every run, and these rules don't need anything a webhook offers.

**The operator can't create its own work.** Its RBAC can't create or delete the custom resources; only the application's service identity can. A controller restart or resync can never re-authorize paid or irreversible work.

**The database stays the source of truth.** Clients, approvals, and history live in PostgreSQL. The custom resources carry references only, so Kubernetes never becomes a second, competing record of the business.

**One attempt per object.** Treating each run as immutable keeps reconciliation boring: the controller never has to guess whether a changed spec means "retry" or "continue."

### Verification

The operator is tested with an envtest suite against a real kube-apiserver, plus a run on a kind cluster that checks CEL enforcement live and verifies the RBAC rules with impersonation.

## Current status

Campaign Helm is in development and has no public release. What exists today is the boundary: runs can be requested, validated, and admitted. Agents don't execute yet.

Planned next, and not yet built:

- Connecting admitted runs to an agent runtime, so a `CampaignRun` actually executes work.
- Isolation profiles: defining what a named execution profile resolves to in terms of resources and network access.
- Review and approval flows in the interface, and integrations with external services.

[campaignhelm.ai](https://campaignhelm.ai) is the project's intended domain. It isn't serving the application yet.

The repository is private. I'm glad to walk through the design and code on a call.
