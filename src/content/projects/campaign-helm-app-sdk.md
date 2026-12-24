---
title: "Campaign Helm: App SDK"
subtitle: "A Go SDK and starter for integrations"
summary: "A Go SDK and a working local-development starter for building individual Campaign Helm integrations, with a deny-by-default test host, a credential-free descriptor inspector, and a published, hash-verified release."
category: "Developer tools"
order: 11
status: in-development
icon: layers
technologies: ["Go", "GitHub Actions"]
privateSource: true
startDate: "2026-11-05"
---

## Overview

This repository is the authoring kit for [Campaign Helm](/projects/campaign-helm) integrations, called Apps. It's a shared Go SDK plus a starter App to copy. It isn't the Campaign Helm application.

## What's implemented

- **The SDK.** App, schema, and test-host packages: transport-neutral authoring contracts with a deny-by-default fixture host.
- **A starter App** against a fictional service: a connection check, a read, and a write that requires approval, with fake HTTP tests for failures, redirects, invalid bodies, and uncertain writes.
- **Tooling.** A descriptor inspector that needs no credentials, an allowlisted development archive with a SHA-256 checksum, and copy-and-rename guidance.
- **A published release**, `v0.0.1`, which the starter pins. Acceptance builds a copied, renamed consumer from an empty module cache to prove it works without local overrides.
- **CI** that checks both a workspace mode with no secrets and the published pin, and skips the latter explicitly for forks instead of reporting it green.

## Current status

The boundaries are stated plainly: there's no plugin transport, installation, OAuth service, credential vault, tenant isolation, or live provider integration yet. The test host isn't a sandbox.

The repository is private. I'm glad to walk through it on a call.
