---
title: "Campaign Helm: Google Cloud foundation"
subtitle: "Organization, IAM, networking, and secrets in Terraform"
summary: "Terraform for Campaign Helm's Google Cloud organization: a bootstrap for state and Terraform identities, organization policies and IAM, projects, workload identity, Secret Manager, and shared VPC networking, applied in order by Terragrunt."
category: "Cloud infrastructure"
order: 7
status: in-development
icon: cloud
technologies: ["Terraform", "Terragrunt", "Google Cloud"]
privateSource: true
startDate: "2026-12-01"
---

## Overview

This repository lays out [Campaign Helm](/projects/campaign-helm)'s Google Cloud organization: organization, core services, network, platform, and software-engineering areas, with one Terraform root per environment leaf.

## What's implemented

- **Bootstrap**, run by a person rather than automation: a seed project, the state bucket, and one Terraform service identity per infrastructure repository, each limited to its own state.
- **Organization policies and IAM**, and the projects for core services and networking.
- **Workload identity** and **Secret Manager** for non-production and production.
- **Shared VPC networking** with host and service networks and firewall rules, starting with non-production.
- **Dependency order** declared per unit and applied with Terragrunt.

## Current status

The roots above have configuration. The rest, including certificate authorities, KMS, GKE, databases, and object storage, are scaffolding with no resources yet.

The repository is private. I'm glad to walk through it on a call.
