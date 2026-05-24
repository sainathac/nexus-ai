import Link from "next/link";
import { ArrowRight, Check, Play, Sparkles } from "lucide-react";
import {
  blogPosts,
  features,
  iconPool,
  jobs,
  metrics,
  pageSummaries,
  platformTiles,
  testimonials,
} from "@/lib/site-data";
import { PricingToggle } from "./pricing-toggle";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:min-h-[88vh] lg:pb-24 lg:pt-40">
      <div className="mesh-bg" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <div className="badge mb-6">
            <Sparkles className="h-4 w-4" />
            AI operations without the chaos
          </div>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Nexus AI
            <span className="block gradient-text">orchestrates your intelligent business.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
            Build, route, monitor, and govern production AI agents from one cinematic command layer built for serious
            teams.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="btn btn-primary">
              Start building
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/dashboard" className="btn btn-ghost">
              <Play className="h-4 w-4" />
              View dashboard
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="border-l border-white/10 pl-4">
                <div className="text-2xl font-bold text-white">{metric.value}</div>
                <div className="mt-1 text-sm text-zinc-500">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10">
          <div className="ai-orb mx-auto">
            <div className="orb-core" />
            <div className="orb-ring orb-ring-one" />
            <div className="orb-ring orb-ring-two" />
            <div className="orb-panel top-8">
              <span>Quality score</span>
              <strong>98.4%</strong>
            </div>
            <div className="orb-panel bottom-8 right-2">
              <span>Latency</span>
              <strong>212ms</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {!compact ? (
          <SectionIntro
            eyebrow="Platform"
            title="The control plane for AI-native operations."
            description="Nexus AI brings models, agents, data, policies, and human review into one reliable workflow fabric."
          />
        ) : null}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="panel group p-6">
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-red-600/90 to-blue-500/80 text-white shadow-[0_0_24px_rgba(220,38,38,0.25)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section bg-[#0d0d10]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Operators approve"
          title="Built for teams shipping AI into real workflows."
          description="Nexus AI balances speed with the reviews, controls, and observability enterprise teams expect."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="panel p-6">
              <p className="text-base leading-7 text-zinc-200">&quot;{item.quote}&quot;</p>
              <footer className="mt-6 border-t border-white/10 pt-5">
                <div className="font-semibold text-white">{item.name}</div>
                <div className="mt-1 text-sm text-zinc-500">
                  {item.role}, {item.company}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <>
      <section className="section pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Pricing"
            title="Start focused, then scale across every team."
            description="Transparent plans for proving workflows, expanding adoption, and operating at enterprise scale."
          />
        </div>
      </section>
      <PricingToggle />
    </>
  );
}

export function PageHero({ page }: { page: keyof typeof pageSummaries }) {
  const summary = pageSummaries[page];

  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
      <div className="mesh-bg" />
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="badge mb-6">{summary.eyebrow}</div>
        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl">{summary.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">{summary.description}</p>
      </div>
    </section>
  );
}

export function DashboardPreview() {
  return (
    <section className="section pt-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {platformTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <article key={tile.label} className="panel flex items-center gap-4 p-5">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/10">
                    <Icon className="h-5 w-5 text-red-300" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">{tile.label}</div>
                    <div className="font-semibold text-white">{tile.value}</div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="panel p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Live orchestration</h2>
                <p className="mt-1 text-sm text-zinc-500">Cost, quality, and approvals by workflow.</p>
              </div>
              <span className="badge">Live</span>
            </div>
            <div className="grid gap-4">
              {["Research agent", "Support copilot", "Revenue forecast", "Compliance review"].map((label, index) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-zinc-300">{label}</span>
                    <span className="text-zinc-500">{92 - index * 7}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5">
                    <div className="h-3 rounded-full bg-gradient-to-r from-red-600 via-violet-500 to-blue-500" style={{ width: `${92 - index * 7}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogList() {
  return (
    <section className="section pt-0">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.title} className="panel p-6">
            <span className="badge">{post.tag}</span>
            <h2 className="mt-5 text-xl font-semibold leading-7 text-white">{post.title}</h2>
            <p className="mt-8 text-sm text-zinc-500">{post.read}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CareersList() {
  return (
    <section className="section pt-0">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="grid gap-4">
          {jobs.map((job) => (
            <article key={job.title} className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">{job.title}</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {job.location} / {job.type}
                </p>
              </div>
              <Link href="/contact" className="btn btn-ghost">
                Apply
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPanel() {
  const { Headphones, MessageSquareText, Building2 } = iconPool;

  return (
    <section className="section pt-0">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-5">
          {[
            { icon: Headphones, title: "Sales engineering", text: "Scope your first automation workflow." },
            { icon: MessageSquareText, title: "Support", text: "Get launch guidance from platform specialists." },
            { icon: Building2, title: "Enterprise", text: "Review security, procurement, and deployment needs." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="panel flex gap-4 p-5">
                <Icon className="h-5 w-5 text-red-300" />
                <div>
                  <h2 className="font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm text-zinc-500">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        <form className="panel grid gap-4 p-6">
          <input className="field" placeholder="Name" aria-label="Name" />
          <input className="field" placeholder="Work email" aria-label="Work email" />
          <input className="field" placeholder="Company" aria-label="Company" />
          <textarea className="field min-h-36 resize-none" placeholder="What would you like Nexus AI to help automate?" aria-label="Message" />
          <button type="submit" className="btn btn-primary justify-center">
            Send request
          </button>
        </form>
      </div>
    </section>
  );
}

export function AuthPanel({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";

  return (
    <section className="grid min-h-screen place-items-center px-5 py-28">
      <div className="mesh-bg" />
      <div className="panel relative z-10 w-full max-w-md p-7">
        <Link href="/" className="mb-8 flex items-center gap-3 font-semibold text-white">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-red-600">
            <Sparkles className="h-5 w-5" />
          </span>
          Nexus AI
        </Link>
        <h1 className="text-3xl font-bold text-white">{isSignup ? "Create your workspace" : "Welcome back"}</h1>
        <p className="mt-2 text-sm text-zinc-500">
          {isSignup ? "Start with a guided production workflow." : "Continue managing your AI command layer."}
        </p>
        <form className="mt-7 grid gap-4">
          {isSignup ? <input className="field" placeholder="Full name" aria-label="Full name" /> : null}
          <input className="field" placeholder="Work email" aria-label="Work email" />
          <input className="field" placeholder="Password" aria-label="Password" type="password" />
          <button className="btn btn-primary justify-center" type="submit">
            {isSignup ? "Create account" : "Login"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-zinc-500">
          {isSignup ? "Already have an account? " : "New to Nexus AI? "}
          <Link className="text-red-300 hover:text-red-200" href={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Login" : "Create one"}
          </Link>
        </p>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="badge mb-5">{eyebrow}</div>
      <h2 className="text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg">{description}</p>
    </div>
  );
}

export function ChecklistSection() {
  const items = [
    "Policy-aware tool execution",
    "SOC2-ready audit history",
    "Prompt and retrieval versioning",
    "Quality scoring and fallback paths",
  ];

  return (
    <section className="section pt-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
        <SectionIntro
          eyebrow="Why Nexus"
          title="Fast enough for builders. Controlled enough for executives."
          description="Launch ambitious AI workflows while keeping oversight, cost, and quality visible from day one."
        />
        <div className="grid content-start gap-4">
          {items.map((item) => (
            <div key={item} className="panel flex items-center gap-4 p-5">
              <Check className="h-5 w-5 text-red-300" />
              <span className="font-medium text-white">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
