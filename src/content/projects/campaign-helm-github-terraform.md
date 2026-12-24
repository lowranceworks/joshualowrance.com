---
title: "Campaign Helm: GitHub organization"
subtitle: "Scaffold"
summary: "A scaffold for managing Campaign Helm's GitHub organization in Terraform: roots for membership, repositories, secrets, teams, packages, and projects, with a reusable ruleset module. No resources yet."
category: "Cloud infrastructure"
order: 18
status: in-development
icon: github
technologies: ["Terraform", "Terragrunt", "GitHub"]
privateSource: true
startDate: "2026-12-01"
draft: true
---

## Overview

A scaffold for [Campaign Helm](/projects/campaign-helm)'s GitHub organization. Roots are laid out for membership, packages, a people roster, projects, repositories, secrets, and teams, plus a reusable repository-ruleset module.

## Current status

Every root is empty. Two provider gaps are documented: the GitHub provider can't create packages, and its project resources only support the classic Projects that GitHub has removed.

The repository is private. I'm glad to walk through it on a call.
