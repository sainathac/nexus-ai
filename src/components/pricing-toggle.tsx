"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { pricingPlans } from "@/lib/site-data";

export function PricingToggle() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="section pt-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex justify-center">
          <div className="grid grid-cols-2 rounded-lg border border-white/10 bg-white/5 p-1">
            {[
              { label: "Monthly", value: false },
              { label: "Annual", value: true },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setAnnual(option.value)}
                className={`rounded-md px-5 py-2 text-sm font-semibold transition ${
                  annual === option.value ? "bg-red-600 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`panel p-7 ${plan.featured ? "border-red-500/70 shadow-[0_0_48px_rgba(220,38,38,0.2)]" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{plan.description}</p>
                </div>
                {plan.featured ? <span className="badge">Popular</span> : null}
              </div>
              <div className="mt-8 flex items-end gap-2">
                <span className="text-5xl font-bold text-white">${annual ? plan.annual : plan.monthly}</span>
                <span className="pb-2 text-sm text-zinc-500">/mo</span>
              </div>
              <button type="button" className={`mt-7 w-full ${plan.featured ? "btn btn-primary" : "btn btn-ghost"}`}>
                Choose {plan.name}
              </button>
              <ul className="mt-7 grid gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-zinc-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
