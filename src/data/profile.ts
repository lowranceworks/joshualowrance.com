// Single source of truth for the site and the resume.
// The resume page is the source for public/joshua-lowrance-resume.pdf;
// regenerate it with `npm run resume:pdf` after changing anything here.
//
// Every claim here must be backed by the resume or a repository. Do not add
// metrics, employers, or tools that cannot be defended in an interview.

import type { IconName } from "./icons";

export const person = {
  name: "Joshua Lowrance",
  // Resume headline and supporting line (the resume page and PDF). These are
  // specializations, not job titles: the current employment title is
  // `currentRole` below, taken from the experience list.
  resumeHeadline: "Platform Engineering & Cloud Infrastructure",
  resumeFocus: "Kubernetes · GitOps · Infrastructure Automation",
  // What I specialize in, shown as the site's identity line. A discipline,
  // not a job title.
  discipline: "Platform Engineering · Cloud Infrastructure · Automation",
  email: "joshua@lowranceworks.com",
  // Paste the Calendly link here; the "Book a call" button appears once it's set.
  calendly: "",
  site: "joshualowrance.com",
  github: "https://github.com/lowranceworks",
  linkedin: "https://www.linkedin.com/in/lowranceworks/",
};

export const brand = {
  headline: "I build platforms that automate work and empower engineers.",
  description:
    "Designing GitOps-driven developer platforms, cloud-native infrastructure, and intelligent automation systems that simplify complexity and accelerate software delivery.",
  seoTitle: "Joshua Lowrance | Platform Engineering, GitOps & Cloud Infrastructure",
  seoDescription:
    "Joshua Lowrance is an engineer specializing in platform engineering, GitOps-driven Kubernetes, infrastructure as code, cloud-native architecture, and engineering automation, with over eight years of experience building systems that empower engineering teams.",
};

// Home page "What I do". Each block is an icon, a heading, and a short
// paragraph about what I build and why: no technology tags or keyword lists,
// and no employer names (those belong on /experience). `link` turns the first
// occurrence of its text in `body` into a link.
export type Capability = {
  title: string;
  icon: IconName;
  body: string;
  link?: { text: string; href: string };
};

export const expertise: Capability[] = [
  {
    title: "Platform engineering",
    icon: "layers",
    body: "Building internal developer platforms that simplify infrastructure provisioning, enable developer self-service, and give engineering teams greater autonomy over their applications.",
  },
  {
    title: "GitOps & continuous delivery",
    icon: "git-branch",
    body: "Building declarative software delivery systems with Git as the source of truth. I've implemented Argo CD-driven GitOps, centralized Kubernetes configuration, and standardized application delivery across environments.",
  },
  {
    title: "Cloud infrastructure",
    icon: "cloud",
    body: "Designing reliable cloud-native infrastructure using Kubernetes, infrastructure as code, and declarative configuration across cloud and self-hosted environments.",
  },
  {
    title: "Engineering automation",
    icon: "repeat",
    body: "Turning repetitive operational processes into reusable systems, automated workflows, and tools that reduce complexity and improve engineering productivity.",
  },
  {
    title: "Reliability & governance",
    icon: "shield-check",
    body: "Building infrastructure with operational resilience, security, reproducibility, and maintainability in mind.",
  },
  {
    title: "AI & agentic infrastructure",
    icon: "sparkle",
    body: "Exploring Kubernetes-native infrastructure for AI agents, reproducible execution environments, and intelligent workflow automation. I'm applying these concepts through Campaign Helm, an independent platform I'm building for agent-driven marketing workflows.",
    link: { text: "Campaign Helm", href: "/projects/campaign-helm" },
  },
];

// About page, "How I approach engineering": a personal approach, not a set of
// organizational standards. Four ideas, each a heading and a short paragraph:
// no technology tags or keyword lists.
export const philosophy = {
  motto: "If it isn't automated, it isn't done.",
  intro:
    "My approach to engineering is rooted in a few ideas: eliminate repetitive work, make systems reproducible, and give people the tools to operate independently.",
};

export type Principle = { title: string; icon: IconName; body: string };

export const principles: Principle[] = [
  {
    title: "Automate by default",
    icon: "repeat",
    body: "Engineering time should be spent solving new problems, not repeatedly solving old ones. I look for opportunities to turn manual processes into reliable, reusable systems.",
  },
  {
    title: "Make systems declarative",
    icon: "git-branch",
    body: "Infrastructure and application configuration should be version-controlled, auditable, and reproducible. Systems should be recoverable without relying on institutional knowledge.",
  },
  {
    title: "Build capabilities, not workarounds",
    icon: "layers",
    body: "Recurring problems deserve reusable solutions. I prefer building platform capabilities that benefit entire engineering teams over solving the same problem independently for each team.",
  },
  {
    title: "Give engineers autonomy",
    icon: "unlock",
    body: "A good platform removes unnecessary dependencies and makes secure, reliable engineering practices the easiest option. It should empower developers rather than become another bottleneck.",
  },
];

// The resume's professional summary: one paragraph.
export const summary =
  "Platform and DevOps Engineer with 8+ years of experience building cloud-native infrastructure, internal developer platforms, and automated software delivery systems. Specializing in Kubernetes, GitOps, infrastructure as code, multi-cloud architecture, and developer self-service.";

export type SkillGroup = { label: string; items: string[] };

// The resume's Technical Skills: disciplines and widely recognized
// technologies, rendered as comma-separated text per category. Keep it short
// and recruiter-readable; supporting ecosystem tools (cert-manager, SOPS,
// Talos Linux, …) belong on project pages, where they have context. Every item
// must be backed by an experience entry or a project on the resume.
export const skills: SkillGroup[] = [
  {
    label: "Kubernetes & Cloud Native",
    items: ["Kubernetes", "Docker", "Helm", "Kustomize", "Kubernetes Operators"],
  },
  {
    label: "DevOps & GitOps",
    items: ["Argo CD", "GitHub Actions", "CI/CD", "Multi-Cluster Management"],
  },
  {
    label: "Cloud & Infrastructure as Code",
    items: ["GCP", "AWS", "Oracle Cloud (OCI)", "Terraform", "Ansible", "AWX"],
  },
  { label: "Software & Automation Engineering", items: ["Go", "Python", "Bash", "REST APIs"] },
  {
    label: "Infrastructure Architecture",
    items: ["Distributed Systems", "Networking", "High Availability", "Disaster Recovery"],
  },
];

// One record per position. `bullets` are the resume; `overview`, `highlights`,
// and `focus` are the shorter take on /experience. Company, role, and dates are
// shared by both.
export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
  overview: string;
  highlights: string[];
  focus?: string[];
};

export const experience: Job[] = [
  {
    company: "Major League Baseball",
    role: "DevOps Engineer",
    start: "November 2022",
    end: "Present",
    bullets: [
      "Designed and implemented Argo CD-driven GitOps architecture, centralizing Kubernetes configuration and standardizing declarative application delivery across environments.",
      "Managed hundreds of containerized applications across distributed Kubernetes environments.",
      "Architected highly available infrastructure across Google Cloud and Oracle Cloud, incorporating disaster recovery and operational resilience.",
      "Designed and standardized CI/CD pipelines for containerized and monolithic applications, improving deployment consistency and reliability.",
    ],
    overview:
      "Designing and operating cloud-native infrastructure and application delivery systems supporting Major League Baseball's ticketing technology.",
    highlights: [
      "Established Argo CD-driven GitOps workflows and centralized Kubernetes configuration management across multiple environments.",
      "Managed hundreds of containerized applications across distributed environments.",
      "Architected highly available infrastructure across Google Cloud and Oracle Cloud, incorporating disaster recovery and operational resilience.",
      "Standardized CI/CD pipelines for containerized and monolithic applications, improving deployment reliability and consistency.",
    ],
    focus: [
      "Kubernetes",
      "GitOps",
      "Argo CD",
      "Cloud architecture",
      "CI/CD",
      "Application delivery",
      "Infrastructure reliability",
    ],
  },
  {
    company: "Avaya",
    role: "DevOps Engineer",
    start: "April 2021",
    end: "November 2022",
    bullets: [
      "Designed and built an internal developer platform for self-service infrastructure provisioning across Google Cloud and AWS, reducing operational dependencies and accelerating service delivery.",
      "Led a cross-functional DevOps transformation, establishing engineering standards that improved deployment frequency and reduced mean time to recovery (MTTR).",
      "Standardized multi-cloud infrastructure provisioning through infrastructure as code, improving reproducibility, security, and compliance.",
    ],
    overview:
      "Focused on modernizing software delivery practices and building internal platforms that enabled engineering teams to provision and manage infrastructure independently.",
    highlights: [
      "Designed and built an internal developer platform enabling self-service infrastructure provisioning across Google Cloud and AWS.",
      "Led a cross-functional DevOps transformation, establishing engineering standards and improving deployment frequency and recovery times.",
      "Standardized multi-cloud infrastructure provisioning through infrastructure as code, improving reproducibility, security, and operational consistency.",
    ],
    focus: [
      "Internal developer platforms",
      "Developer enablement",
      "Self-service infrastructure",
      "Infrastructure as code",
      "Multi-cloud architecture",
      "DevOps transformation",
    ],
  },
  {
    company: "Amazon",
    role: "Cloud Support Engineer",
    start: "October 2020",
    end: "April 2021",
    bullets: [
      "Automated AWS infrastructure provisioning, reducing deployment lead times from days to hours, and implemented Ansible configuration management for 1,000+ Amazon Lockers.",
      "Built Python-based self-service tooling for operational workflows, eliminating 10+ hours of manual work weekly.",
    ],
    overview:
      "Focused on automating cloud infrastructure and operational workflows supporting Amazon's distributed systems.",
    highlights: [
      "Automated AWS infrastructure provisioning, reducing deployment lead times from days to hours.",
      "Developed Ansible-based configuration management for more than 1,000 Amazon Lockers.",
      "Built Python-based automation and self-service tooling, eliminating more than 10 hours of manual work weekly.",
    ],
    focus: [
      "AWS",
      "Python",
      "Ansible",
      "Infrastructure automation",
      "Configuration management",
      "Distributed systems",
    ],
  },
  {
    company: "HealthTronics",
    role: "Systems Administrator",
    start: "May 2020",
    end: "October 2020",
    bullets: [
      "Built an enterprise automation framework integrating Jira, Slack, ServiceNow, and third-party APIs, eliminating 10+ hours of manual work weekly.",
      "Reduced employee provisioning time from four hours to 15 minutes and maintained 99.9% availability across 200+ servers.",
    ],
    overview:
      "Built automation frameworks and integrations supporting enterprise infrastructure and business operations.",
    highlights: [
      "Developed an enterprise automation framework integrating Jira, Slack, ServiceNow, and third-party APIs.",
      "Automated employee lifecycle management and access provisioning, reducing processing time from four hours to 15 minutes.",
      "Maintained 99.9% availability across more than 200 servers.",
    ],
    focus: [
      "Python",
      "Ansible",
      "API integrations",
      "Workflow automation",
      "Configuration management",
      "Identity and access management",
    ],
  },
  {
    company: "Arrive Logistics",
    role: "Support Engineer",
    start: "February 2018",
    end: "April 2020",
    bullets: [
      "Developed Python automation and implemented Ansible configuration management across 100+ Linux and Windows servers.",
    ],
    overview:
      "Developed foundational experience in infrastructure management, systems integration, and operational automation.",
    highlights: [
      "Developed Python-based automation for operational workflows and system monitoring.",
      "Implemented automated configuration management across more than 100 Linux and Windows servers using Ansible.",
    ],
  },
];

// The current position, from the experience list (newest first). The source
// for any "current job title" claim, such as structured data.
export const currentRole = experience[0];
