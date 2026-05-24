"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0b]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold text-white">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-red-600 via-violet-600 to-blue-500 shadow-[0_0_32px_rgba(220,38,38,0.35)]">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-wide">Nexus AI</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition ${
                  active ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="absolute -bottom-3 left-0 h-0.5 w-full rounded-full bg-red-500 shadow-[0_0_16px_rgba(220,38,38,0.8)]" />
                ) : null}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="btn btn-ghost">
            Login
          </Link>
          <Link href="/signup" className="btn btn-primary">
            Start free
          </Link>
        </div>

        <button
          type="button"
          className="icon-button lg:hidden"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#0a0a0b] px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {[...navLinks, { href: "/login", label: "Login" }, { href: "/signup", label: "Signup" }].map(
              (link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-3 text-sm font-medium text-zinc-200 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  const groups = [
    { title: "Platform", links: ["Agents", "Governance", "Analytics", "Security"] },
    { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
    { title: "Resources", links: ["Docs", "Status", "Changelog", "Trust center"] },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#080809]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="flex items-center gap-3 font-semibold text-white">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-red-600">
              <Sparkles className="h-5 w-5" />
            </span>
            Nexus AI
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
            Production-grade AI orchestration for teams that need speed, control, and measurable outcomes.
          </p>
          <form className="mt-6 flex max-w-md gap-2">
            <input
              aria-label="Email address"
              placeholder="work@email.com"
              className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
            />
            <button className="btn btn-primary" type="submit">
              Join
            </button>
          </form>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <a key={link} className="text-sm text-zinc-400 transition hover:text-white" href="#">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-zinc-500">
        (c) 2026 Nexus AI. All systems operational.
      </div>
    </footer>
  );
}
