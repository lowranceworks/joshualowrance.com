---
title: "Campaign Helm: Proxmox infrastructure"
subtitle: "Private networks and Talos VMs on Proxmox"
summary: "Terraform for Campaign Helm's Proxmox infrastructure: cloud-style private networks without a router VM, a validated address plan, firewall policy, shared images, and a module that builds a Talos cluster's VMs from its address-plan entry."
category: "Cloud infrastructure"
order: 5
status: in-development
icon: layers
technologies: ["Terraform", "Terragrunt", "Proxmox", "Talos Linux", "TFLint", "GitHub Actions"]
privateSource: true
startDate: "2026-11-30"
---

## Overview

This repository gives [Campaign Helm](/projects/campaign-helm) cloud-style private networks on the same Proxmox node as my [homelab](/projects/homelab), as a tenant inside the address ranges the node grants it. Networks, firewall policy, and the Talos VMs are all code.

## What's implemented

- **Private networks without a router VM**, using Proxmox SDN: a simple zone, VNets, gateways, SNAT, and IPAM, with separate production and non-production networks.
- **An address plan in one file**, validated in CI, that assigns VNets, subnets, and clusters.
- **Firewall policy** with IP sets, aliases, and one security group per lifecycle.
- **Modules** for a private network, firewall policy, a virtual machine with fixed addresses, and a Talos cluster built from its address-plan entry.
- **Identity** for Proxmox users, roles, and least-privilege API tokens, and add-only shared VM images.
- **Checks:** formatting, validation, Terraform tests, TFLint, and ShellCheck. Remote state, with each repository's service identity limited to its own prefix.

## Current status

A development cluster and a management cluster run on these networks; QA clusters are planned. Changes to the live node follow a written migration runbook, and enabling the datacenter firewall is a separately approved step.

The repository is private. I'm glad to walk through it on a call.
