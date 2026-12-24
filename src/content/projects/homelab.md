---
title: "Homelab"
subtitle: "A self-hosted environment for learning, building, and experimenting."
summary: "My homelab provides the computing resources I need to develop software, experiment with infrastructure, and explore new technologies without accumulating unnecessary cloud expenses."
category: "Personal infrastructure"
order: 2
featured: true
status: active
icon: server-cluster
technologies: ["Proxmox VE", "Talos Linux"]
details: minimal
startDate: "2025-12-29"
relatedPosts: ["creating-kubernetes-clusters-with-talos-linux-on-tailscale"]
---

## Why I maintain a homelab

I believe some of the best engineering experience comes from building and operating systems yourself. A homelab gives me the freedom to experiment, make mistakes, and explore technologies outside the constraints of a production environment.

It also allows me to run persistent development environments and personal projects without paying recurring cloud infrastructure costs for every experiment. The server, electricity, and upkeep still cost money, but those costs are largely fixed, so trying something new doesn't add to a monthly bill.

Having dedicated infrastructure encourages me to explore new ideas, develop my skills, and build things that might otherwise be difficult to justify financially in a public cloud environment.

## Hardware

My homelab is built around a Dell PowerEdge R640, an enterprise rackmount server that provides a substantial amount of computing capacity for virtual machines, development environments, and personal projects.

### Dell PowerEdge R640

| Component | Specification |
|---|---|
| Processor | 2 × Intel Xeon Gold 5115 |
| CPU capacity | 20 physical cores / 40 logical CPUs |
| Memory | 368 GB DDR4 ECC |
| Storage | 3 × 4 TB SSD |
| Raw storage capacity | 12 TB |
| Storage configuration | RAID 5 |
| Nominal usable storage | Approximately 8 TB before formatting |

## Operating systems

- **Proxmox VE** runs on the server itself and hosts every virtual machine.
- **Talos Linux** runs the Kubernetes nodes. It's a minimal, immutable operating system built only to run Kubernetes.
