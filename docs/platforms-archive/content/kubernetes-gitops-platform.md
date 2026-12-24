---
title: "Kubernetes GitOps platform at Major League Baseball"
summary: "Argo CD GitOps, centralized Kubernetes configuration, and standardized CI/CD for hundreds of containerized applications across Google Cloud and Oracle Cloud."
category: "DevOps & GitOps"
status: professional
organization: "Major League Baseball"
role: "DevOps Engineer"
period: "Nov 2022 to present"
order: 1
featured: true
stack: ["Kubernetes", "Argo CD", "GitOps", "CI/CD", "Google Cloud", "Oracle Cloud"]
---

## Overview

At Major League Baseball I work on the ticketing platform: hundreds of containerized applications running across distributed environments.

## Problem

At this scale, every application that deploys a little differently is another special case to remember, and every environment configured on its own is another place for drift. Reliable releases depend on one way to deploy and one place for configuration.

## Objectives

- One deployment and release process across environments.
- Kubernetes configuration managed centrally, in Git.
- Infrastructure that stays available, with recovery designed in rather than improvised.

## Implementation

- Implemented Argo CD–driven GitOps workflows, so the desired state of each environment lives in Git and is reconciled automatically.
- Centralized Kubernetes configuration management, standardizing application deployments and release orchestration across environments.
- Designed and standardized CI/CD pipelines for both containerized and monolithic applications.
- Architected highly available cloud-native infrastructure across Google Cloud and Oracle Cloud, with disaster recovery and operational resilience built in.

## Outcomes

- Reliable deployments and scalable operations for hundreds of containerized applications.
- More consistent deployments and faster software delivery from standardized pipelines.
- One release process across environments instead of one per team.

## A note on detail

Architecture specifics, repository layout, and internal tooling at Major League Baseball are confidential, so this page stays at the level of my resume. The [homelab platform](/platforms/homelab-platform) applies the same GitOps patterns in public, and I'm glad to discuss the approach on a call.
