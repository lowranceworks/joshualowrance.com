---
title: "Developer environment as code"
subtitle: "dotfiles"
summary: "My macOS environment managed with chezmoi: shell, editor, terminal, and window-manager configuration, role-based templates that keep work and personal machines apart, and provisioning scripts that set up a new machine from Git."
category: "Developer experience"
order: 14
status: active
icon: git-branch
technologies: ["chezmoi", "fish", "Neovim", "Nix", "Homebrew", "Starship", "AeroSpace", "Hammerspoon", "GitHub Actions"]
links:
  repository: "https://github.com/lowranceworks/dotfiles"
startDate: "2024-04-14"
---

## Overview

One repository sets up every machine I use. A new machine is reproduced from Git, not configured by hand, the same rule I apply to infrastructure.

## What's implemented

- **chezmoi** manages an XDG-style layout under `~/.config`: fish and Starship, Neovim on LazyVim, the terminal and multiplexer, lazygit, AeroSpace, SketchyBar, skhd, and Hammerspoon.
- **Roles.** Setup prompts for independent work and personal roles, which select machine-specific defaults, tools, and provisioning. A machine can carry both.
- **Provisioning scripts** install Homebrew packages, apply macOS settings through nix-darwin, and configure applications, re-running only when their inputs change.
- **Scoped Git credentials**, so repositories in my personal project directory always commit and authenticate as my personal account, whatever the global default.
- **AI agent tooling**: a collection of agent skills installed from a single manifest, coding-agent configuration, and a worktree workflow for running several agents in parallel, each in its own Git worktree.
- **Releases** tagged from labeled pull requests in GitHub Actions.

## Current status

In daily use, and changed often.
