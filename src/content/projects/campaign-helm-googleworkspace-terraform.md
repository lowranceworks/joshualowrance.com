---
title: "Campaign Helm: Google Workspace"
subtitle: "Scaffold"
summary: "A scaffold for managing Campaign Helm's Google Workspace in Terraform: one root per resource area, each requesting only its own OAuth scopes, applied in dependency order. No resources yet."
category: "Cloud infrastructure"
order: 19
status: in-development
icon: layers
technologies: ["Terraform", "Terragrunt", "Google Workspace"]
privateSource: true
startDate: "2026-12-01"
draft: true
---

## Overview

A scaffold for [Campaign Helm](/projects/campaign-helm)'s Google Workspace: roots for domains, organizational units, schemas, users, groups, roles, Chrome policies, and Gmail settings. Each pins a maintained community fork of the archived HashiCorp provider and requests only its own OAuth scopes.

## Current status

No resources are declared yet. Remote state is configured.

The repository is private. I'm glad to walk through it on a call.
