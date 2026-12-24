---
title: "Proxmox as code"
subtitle: "Identity and networking for my Proxmox node"
summary: "Terraform for my Proxmox node: least-privilege identities and API tokens, a node-wide address plan that rejects overlapping ranges at plan time, a shared management network, and a datacenter firewall switch."
category: "Cloud infrastructure"
order: 15
status: in-development
icon: server-cluster
technologies: ["Terraform", "Proxmox", "GitHub Actions"]
privateSource: true
startDate: "2026-10-10"
---

## Overview

This repository manages the Proxmox node under my [homelab](/projects/homelab) with the `bpg/proxmox` provider. It owns the node itself: everything node-wide. [Campaign Helm's Proxmox infrastructure](/projects/campaign-helm-proxmox-terraform) runs on the same node as a tenant. Each leaf directory is its own root module and state, and UI edits count as drift.

## Personal and Campaign Helm repositories

My infrastructure repositories come in two sets. `lowranceworks/*` manages what I own personally: this node, my domains, and my GitHub account. `campaignhelm/*` manages Campaign Helm, and each of those repositories manages an account Campaign Helm owns: its Google Cloud organization, GitHub organization, Google Workspace, and tailnet.

The Proxmox node is where the two meet, because there's only one. This repository owns the address plan and the ranges granted to tenants, the shared management network, the datacenter firewall, storage settings, and the bootstrap identity. Campaign Helm's repository creates only objects carrying its own prefix, inside its granted ranges, and treats everything else as a prerequisite.

**Why split them.** Each node-wide setting has one owner, so two repositories never fight over it. Campaign Helm's repositories stay scoped to Campaign Helm, and my personal access rules never have to live in them. **The cost:** some Campaign Helm changes, such as granting a new range or enabling the firewall, need a change here first.

## What's implemented

- **Identity first.** Users, roles, ACLs, and scoped API tokens, starting with a read-only monitoring identity. Everything else runs under the tokens this stack defines. The node itself is read as data, never managed.
- **A node-wide address plan** in one file. Tenants get ranges inside it, and a plan fails on invalid, misaligned, or overlapping ranges.
- **A shared management network** on Proxmox SDN, with firewall IP sets, an alias, and a security group.
- **A datacenter firewall switch**, off by default, because turning it on affects every VM on the node.
- **Tests** that validate the plan against a mocked provider, and a written runbook for node-wide changes, including rollback.

## Current status

Plans and applies run locally. The GitHub Actions workflow exists, but hosted runners can't reach the Proxmox API, so its runs fail; a self-hosted runner or a tunnel would fix that. Compute and storage stacks are planned.

The repository is private. I'm glad to walk through it on a call.
