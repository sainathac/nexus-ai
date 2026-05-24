import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Building2,
  Cpu,
  DatabaseZap,
  Fingerprint,
  Gauge,
  Globe2,
  Headphones,
  Layers3,
  LineChart,
  LockKeyhole,
  MessageSquareText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const metrics = [
  { value: "2.8B", label: "tokens orchestrated daily" },
  { value: "99.98%", label: "model routing uptime" },
  { value: "64%", label: "average workflow cost reduction" },
];

export const features: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Adaptive AI agents",
    description:
      "Deploy role-aware agents that reason across support, research, operations, and revenue workflows.",
    icon: BrainCircuit,
  },
  {
    title: "Live model routing",
    description:
      "Route each task to the right model by latency, context depth, quality target, and budget.",
    icon: Workflow,
  },
  {
    title: "Enterprise data fabric",
    description:
      "Connect docs, tickets, tables, APIs, and product telemetry with guarded retrieval and audit trails.",
    icon: DatabaseZap,
  },
  {
    title: "Governed automation",
    description:
      "Set approval paths, role permissions, sandboxed tools, and observability before agents take action.",
    icon: ShieldCheck,
  },
  {
    title: "Human-in-loop review",
    description:
      "Keep experts in control with handoff queues, confidence scoring, and explainable decision logs.",
    icon: Fingerprint,
  },
  {
    title: "Realtime intelligence",
    description:
      "Stream market, customer, and product signals into dashboards your teams can act on immediately.",
    icon: Gauge,
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    monthly: 49,
    annual: 39,
    description: "For small teams proving AI-assisted workflows.",
    features: ["3 workspaces", "50K routed tasks", "Core agent templates", "Email support"],
  },
  {
    name: "Pro",
    monthly: 149,
    annual: 119,
    description: "For growing teams standardizing AI operations.",
    featured: true,
    features: [
      "Unlimited workspaces",
      "500K routed tasks",
      "Advanced governance",
      "Realtime analytics",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    monthly: 499,
    annual: 399,
    description: "For regulated organizations with custom controls.",
    features: [
      "Custom usage pools",
      "Private model gateways",
      "SAML and SCIM",
      "Dedicated success pod",
      "Security reviews",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Nexus AI moved our internal automation from demos to production workflows with governance our legal team actually trusted.",
    name: "Mira Shah",
    role: "VP Operations",
    company: "HelioGrid",
  },
  {
    quote:
      "The routing layer alone paid for itself. We cut model spend while raising answer quality for our support teams.",
    name: "Jon Bell",
    role: "Head of AI",
    company: "Northstar Labs",
  },
  {
    quote:
      "Our analysts now work from one live intelligence surface instead of fifteen disconnected tools.",
    name: "Ari Kim",
    role: "Strategy Lead",
    company: "Vector Bank",
  },
];

export const pageSummaries = {
  features: {
    eyebrow: "Capability layer",
    title: "Everything your team needs to ship AI systems safely.",
    description:
      "Nexus AI combines agent orchestration, governed tool use, analytics, and data connectivity in one platform.",
  },
  about: {
    eyebrow: "Our mission",
    title: "We build AI infrastructure for teams that cannot afford guesswork.",
    description:
      "Nexus AI is designed around trust, operator control, and measurable business outcomes.",
  },
  blog: {
    eyebrow: "Field notes",
    title: "Research and operating playbooks from the Nexus AI team.",
    description:
      "Practical writing on model operations, governance, agent UX, and enterprise AI adoption.",
  },
  contact: {
    eyebrow: "Talk to us",
    title: "Design your first production AI workflow with our team.",
    description:
      "Tell us what you want to automate and we will help scope the safest first launch path.",
  },
  careers: {
    eyebrow: "Careers",
    title: "Join the team building the operating layer for AI-native companies.",
    description:
      "We are looking for careful builders who enjoy complex systems, beautiful interfaces, and high-trust work.",
  },
  dashboard: {
    eyebrow: "Dashboard preview",
    title: "One command center for models, agents, teams, and outcomes.",
    description:
      "Monitor usage, quality, latency, spend, and approvals across every AI workflow.",
  },
};

export const platformTiles = [
  { label: "Model routing", value: "14 active models", icon: Cpu },
  { label: "Guardrails", value: "327 policies enforced", icon: LockKeyhole },
  { label: "Workflows", value: "1,284 runs today", icon: Layers3 },
  { label: "Teams", value: "42 operators online", icon: Users },
];

export const blogPosts = [
  {
    title: "How to evaluate AI agents before they touch production data",
    tag: "Governance",
    read: "7 min read",
  },
  {
    title: "Why model routing is becoming a core platform primitive",
    tag: "Infrastructure",
    read: "5 min read",
  },
  {
    title: "Designing approval queues that operators will actually use",
    tag: "Product",
    read: "6 min read",
  },
];

export const jobs = [
  { title: "Founding Product Engineer", location: "Remote", type: "Full-time" },
  { title: "AI Systems Designer", location: "New York or Remote", type: "Full-time" },
  { title: "Enterprise Security Lead", location: "Remote", type: "Full-time" },
];

export const footerGroups = [
  {
    title: "Platform",
    links: ["Agents", "Governance", "Analytics", "Security"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "Status", "Changelog", "Trust center"],
  },
];

export const iconPool = {
  BadgeCheck,
  BarChart3,
  Building2,
  Globe2,
  Headphones,
  LineChart,
  MessageSquareText,
  Rocket,
  Sparkles,
};
