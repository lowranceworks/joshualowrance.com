// Single source of truth for the homepage and the resume.
// Every claim here comes from the resume or a repository; add nothing that
// cannot be backed up in an interview.

export const person = {
  name: "Joshua Lowrance",
  title: "Senior Platform & Site Reliability Engineer",
  location: "Austin, Texas",
  email: "lowranceworks@gmail.com",
  site: "joshualowrance.com",
  resumeUrl: "https://resume.joshualowrance.com",
  github: "https://github.com/lowranceworks",
  linkedin: "https://www.linkedin.com/in/lowranceworks/",
};

export const summary =
  "Platform and site reliability engineer with 8+ years designing, automating, and operating cloud and on-premises infrastructure. " +
  "At Tickets.com / MLB I run hundreds of containerized applications on Kubernetes with Argo CD GitOps, across Google Cloud and Oracle Cloud with disaster recovery designed in. " +
  "Earlier I led a DevOps transformation that raised deployment frequency and reduced mean time to recovery, and held 99.9% availability across 200+ servers. " +
  "I build platforms where every change is reviewed in Git, reproducible, and easy to roll back.";

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Kubernetes & GitOps",
    items: ["Kubernetes", "Argo CD", "Helm", "Kustomize", "Talos Linux", "Cilium", "Istio", "Gateway API", "cert-manager", "External Secrets", "CloudNativePG", "Kubebuilder operators"],
  },
  {
    label: "Cloud & infrastructure as code",
    items: ["Google Cloud (GKE)", "AWS", "Oracle Cloud", "Proxmox", "Terraform", "Ansible", "Cloudflare", "Tailscale", "SOPS"],
  },
  {
    label: "Reliability & delivery",
    items: ["High availability", "Disaster recovery", "Incident recovery (MTTR)", "CI/CD", "GitHub Actions", "Renovate", "Docker", "Linux", "Networking"],
  },
  {
    label: "Languages & automation",
    items: ["Go", "Python", "Bash", "PowerShell", "AI agent workflows"],
  },
];

export type Job = {
  company: string;
  context?: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    company: "Tickets.com / Major League Baseball",
    context: "Ticketing technology subsidiary of MLB Advanced Media",
    role: "DevOps Engineer",
    start: "Nov 2022",
    end: "Present",
    bullets: [
      "Operate hundreds of containerized applications across distributed environments, keeping deployments reliable and application operations scalable.",
      "Implemented Argo CD GitOps workflows and centralized Kubernetes configuration management, standardizing deployments and release orchestration across environments.",
      "Architected highly available cloud-native infrastructure across Google Cloud and Oracle Cloud with disaster recovery and operational resilience built in.",
      "Designed and standardized CI/CD pipelines for containerized and monolithic applications, improving deployment consistency and delivery speed.",
    ],
  },
  {
    company: "Avaya / CTIntegrations",
    context: "Unified communications and contact center software",
    role: "DevOps Engineer",
    start: "Apr 2021",
    end: "Nov 2022",
    bullets: [
      "Led a cross-functional DevOps transformation with engineering standards that increased deployment frequency and reduced mean time to recovery.",
      "Built an internal developer platform for self-service infrastructure provisioning across GCP and AWS, speeding delivery of new services.",
      "Standardized infrastructure as code across multi-cloud environments for consistency, repeatability, security, and compliance.",
    ],
  },
  {
    company: "Amazon",
    role: "Cloud Support Engineer",
    start: "Oct 2020",
    end: "Apr 2021",
    bullets: [
      "Automated cloud resource provisioning across AWS environments, cutting deployment lead time from days to hours.",
      "Built Ansible configuration management for 1,000+ Amazon Lockers, reducing maintenance downtime and repeat manual troubleshooting.",
      "Wrote Python self-service tooling for log analysis, access management, and environment configuration, removing 10+ hours of manual work each week.",
    ],
  },
  {
    company: "HealthTronics",
    role: "Systems Administrator",
    start: "May 2020",
    end: "Oct 2020",
    bullets: [
      "Maintained 99.9% availability across 200+ Linux and Windows servers, using Ansible to cut patch rollout from days to hours.",
      "Built an automation framework integrating Jira, Slack, ServiceNow, and third-party APIs, saving 10+ hours of manual effort each week.",
      "Automated employee provisioning and role-based access with Python and PowerShell, from four hours per request to 15 minutes.",
    ],
  },
  {
    company: "Arrive Logistics",
    context: "Freight brokerage and transportation technology",
    role: "Support Engineer",
    start: "Feb 2018",
    end: "Apr 2020",
    bullets: [
      "Implemented Ansible configuration management across 100+ Linux and Windows servers, reducing deployment time from days to hours.",
      "Wrote Python and PowerShell automation for provisioning, log analysis, and monitoring, eliminating 20+ hours of manual work each week.",
      "Automated identity and access provisioning, improving security consistency and reducing operational overhead.",
    ],
  },
];

export type Project = { name: string; role: string; period: string; bullets: string[] };

export const projects: Project[] = [
  {
    name: "Homelab Kubernetes platform",
    role: "Owner",
    period: "2025 to present",
    bullets: [
      "Run four Kubernetes clusters across Proxmox and GKE from one Argo CD app-of-apps repository, with ApplicationSets targeting clusters by label and layered Helm values per provider and cluster.",
      "Talos Linux nodes with encrypted machine configs (SOPS), Cilium replacing kube-proxy, Istio and Gateway API, cert-manager, Longhorn, CloudNativePG, and Renovate pull requests for image updates.",
      "No credentials in Git: External Secrets pulls cluster and app secrets from GCP Secret Manager at runtime; collaborator access is declarative RBAC with CSR-based onboarding.",
    ],
  },
  {
    name: "Campaign Helm",
    role: "Platform & backend engineer",
    period: "2026 to present",
    bullets: [
      "Building a workspace where agency teams and AI agents revise creative work, on a Go API over PostgreSQL with a server-rendered frontend, shipped as a Helm chart.",
      "Wrote a Kubebuilder operator that runs agent jobs in isolated execution environments: digest-pinned images enforced at admission, immutable run references enforced with CEL, no webhooks, and least-privilege RBAC.",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Solutions Architect, Associate", date: "Oct 2019", id: "7D1M0BE1MFVEQFSL" },
];
