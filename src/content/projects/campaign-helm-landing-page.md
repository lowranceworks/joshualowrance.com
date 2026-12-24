---
title: "Campaign Helm: Landing page"
subtitle: "Prelaunch site"
summary: "Campaign Helm's prelaunch landing page, built with Next.js and React, with a validated demo-request flow and colors mapped from the same pinned design tokens the application uses."
category: "Web development"
order: 12
status: in-development
icon: monitor
technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
privateSource: true
startDate: "2026-10-27"
---

## Overview

This is the prelaunch site for [Campaign Helm](/projects/campaign-helm). The product visuals on it are illustrative, not screenshots of a working product, and it makes no claims about testimonials, prices, usage, or launch dates.

## What's implemented

- **A demo-request flow**: a qualification form validated in the browser and on the server, in an accessible native dialog, before a scheduling step is shown.
- **Design tokens.** Colors come from the same pinned design-system tokens the application uses, exposed through aliases rather than raw values.
- **A registry overview page** describing a planned workflow registry. The registry itself isn't built.

## Current status

Not launched. Form submissions are validated but not stored or sent, and scheduling is a labeled placeholder. Lead capture, rate limiting, and a privacy notice are needed before launch.

The repository is private. I'm glad to walk through it on a call.
