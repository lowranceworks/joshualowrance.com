---
title: "Developer environment as code"
summary: "My macOS environment managed with chezmoi, including the AI agent skills and worktree workflow I use every day."
category: "Developer experience"
status: personal
role: "Owner"
period: "Ongoing"
order: 6
stack: ["chezmoi", "Neovim", "fish", "workmux", "AI agent skills"]
resources:
  - label: "dotfiles on GitHub"
    url: "https://github.com/lowranceworks/dotfiles"
---

## Overview

One repository sets up every machine I use: fish, Neovim, terminal and window manager config, and role-based templates that keep work and personal settings apart.

## Why it's a platform

It applies the same rule as everything else I build: a new machine is reproduced from Git, not configured by hand. It also carries the agent skills and the worktree workflow I use to plan, write, and review infrastructure code with several AI agents running in parallel, each in its own Git worktree.
