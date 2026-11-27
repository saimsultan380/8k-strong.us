"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FadeIn } from "@/components/animation/fade-in";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  PRICING_PLAN_FEATURES,
  PLAN_DURATIONS,
  PLAN_PRICES,
  planEnquiryHref,
} from "@/lib/plans";
import Link from "next/link";
import { enquiryWhatsApp } from "@/lib/site";

const CONNECTION_OPTIONS = [1, 2, 3, 4] as const;

const PLAN_SUMMARY_ROWS = [
  {
    plan: "1-Month Plan",
    duration: "1 Month",
    price: "$13.24",
    bestFor: "Short-term viewing",
  },
  {
    plan: "3-Month Plan",
    duration: "3 Months",
    price: "$23.82",
    bestFor: "Flexible entertainment",
  },
  {
    plan: "6-Month Plan",
    duration: "6 Months",
    price: "$33.10",
    bestFor: "Extended viewing",
  },
  {
    plan: "12-Month Plan",
    duration: "12 Months",
    price: "$55.62",
    bestFor: "Long-term entertainment",
  },
] as const;

function PriceGlowDivider() {
  return (
    <div className="relative my-6 h-[2px] w-full" aria-hidden>
      <div
        className="absolute inset-x-[10%] top-1/2 h-3 -translate-y-1/2 blur-md"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245, 230, 163, 0.55) 0%, rgba(212, 168, 75, 0.25) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(184, 134, 11, 0.15) 12%, #b8860b 28%, #e8c547 42%, #fff8e0 50%, #e8c547 58%, #b8860b 72%, rgba(184, 134, 11, 0.15) 88%, transparent 100%)",
          boxShadow:
            "0 0 10px rgba(232, 197, 71, 0.45), 0 0 22px rgba(212, 168, 75, 0.25)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 h-[3px] w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, #ffffff 0%, #fff4c4 35%, transparent 70%)",
          boxShadow: "0 0 12px 2px rgba(255, 248, 224, 0.7)",
        }}
      />
    </div>
  );
}

function PricingCard({
  plan,
  connections,
  delay = 0,
}: {
  plan: (typeof PLAN_DURATIONS)[number];
  connections: number;
  delay?: number;
}) {
  const price = PLAN_PRICES[connections][plan.months];
  const href = planEnquiryHref(plan.months, connections);
  const cardCtaLabel =
    connections === 1
      ? `Get Your ${plan.label} Subscription`
      : `Get ${plan.label} (${connections} Connections)`;

  return (
    <ScrollReveal direction="up" delay={delay} once className="h-full">
      <div
        className="relative flex h-full flex-col rounded-xl border px-6 py-7 transition-all duration-300 md:px-7 md:py-8"
        style={{
          backgroundColor: "var(--feature-card-bg)",
          borderColor: "var(--feature-card-border)",
          boxShadow: "var(--feature-card-shadow)",
        }}
      >
        <p className="text-gradient-brand text-sm font-bold tracking-[0.14em] uppercase">
          {plan.label}
        </p>
        <p
          className="mt-4 text-4xl font-bold tracking-tight md:text-[42px]"
          style={{ color: "var(--hero-heading)" }}
        >
          {price}
          {connections > 1 && (
            <span
              className="ml-2 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--hero-muted)" }}
            >
              / {connections} conn
            </span>
          )}
        </p>
        <PriceGlowDivider />
        <p
          className="text-[13px] font-semibold"
          style={{ color: "var(--hero-heading)" }}
        >
          Every plan includes:
        </p>
        <ul className="mt-3 mb-8 flex flex-1 flex-col gap-2.5">
          {PRICING_PLAN_FEATURES.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-[13px] leading-[1.55]"
            >
              <span
                className="shrink-0 font-bold"
                style={{ color: "var(--hero-accent)" }}
                aria-hidden
              >
                ✓
              </span>
              <span style={{ color: "rgba(255, 255, 255)" }}>{feature}</span>
            </li>
          ))}
        </ul>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-auto w-full"
        >
          <Link
            href={href}
            className="flex w-full items-center justify-center rounded-xl px-4 py-3.5 text-center text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110"
            style={{
              background: "var(--grad-brand)",
              boxShadow: "var(--hero-cta-primary-shadow)",
            }}
          >
            {cardCtaLabel}
          </Link>
        </motion.div>
      </div>
    </ScrollReveal>
  );
}

export function MultiConnectionPlansSection() {
  const [connections, setConnections] =
    useState<(typeof CONNECTION_OPTIONS)[number]>(1);

  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden py-20 md:py-28"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div className="mb-10 max-w-4xl md:mb-12">
          <FadeIn delay={0.05}>
            <h2
              className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong8K Premium IPTV Subscription & Plans
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p
              className="mt-5 text-sm leading-[1.75] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Choose the right Strong 8K IPTV subscription with flexible 1, 3, 6,
              and 12-month plans at competitive prices. Every plan offers access
              to the same available live TV channels, movies, and on-demand
              entertainment, so you can select your preferred duration with
              confidence.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.12} className="mb-10">
          <h3
            className="mb-4 text-lg font-bold tracking-tight sm:text-xl"
            style={{ color: "var(--hero-heading)" }}
          >
            Strong 8K Subscription Plans
          </h3>
          <div
            className="overflow-x-auto rounded-2xl border"
            style={{ borderColor: "var(--feature-card-border)" }}
          >
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                  <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>
                    Subscription Plan
                  </th>
                  <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>
                    Duration
                  </th>
                  <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>
                    Price (USD)
                  </th>
                  <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>
                    Best For
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAN_SUMMARY_ROWS.map((row) => (
                  <tr
                    key={row.plan}
                    style={{ borderBottom: "1px solid var(--feature-card-border)" }}
                  >
                    <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>
                      {row.plan}
                    </td>
                    <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>
                      {row.duration}
                    </td>
                    <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-accent)" }}>
                      {row.price}
                    </td>
                    <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2 sm:gap-3"
            role="tablist"
            aria-label="Connection allowance"
          >
            {CONNECTION_OPTIONS.map((count) => {
              const active = connections === count;
              return (
                <button
                  key={count}
                  type="button"
                  role="tab"
                  id={`pricing-tab-${count}`}
                  aria-selected={active}
                  aria-controls={`pricing-panel-${count}`}
                  onClick={() => setConnections(count)}
                  className={cn(
                    "rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200"
                  )}
                  style={{
                    borderColor: active
                      ? "transparent"
                      : "var(--feature-card-border)",
                    color: active
                      ? "var(--hero-cta-primary-fg)"
                      : "var(--hero-muted)",
                    background: active
                      ? "var(--hero-cta-primary-bg)"
                      : "var(--feature-card-bg)",
                    boxShadow: active
                      ? "var(--hero-cta-primary-shadow)"
                      : "var(--feature-card-shadow)",
                  }}
                >
                  {count} {count === 1 ? "Connection" : "Connections"}
                </button>
              );
            })}
          </div>
          {connections > 1 && (
            <p className="text-xs sm:text-sm" style={{ color: "var(--hero-muted)" }}>
              Showing {connections} simultaneous streams package
            </p>
          )}
        </div>

        {CONNECTION_OPTIONS.map((count) => {
          const active = connections === count;
          return (
            <div
              key={count}
              id={`pricing-panel-${count}`}
              role="tabpanel"
              aria-labelledby={`pricing-tab-${count}`}
              hidden={!active}
              className={cn(!active && "hidden")}
            >
              <div className="grid w-full items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {PLAN_DURATIONS.map((plan, i) => (
                  <PricingCard
                    key={`${count}-${plan.months}`}
                    plan={plan}
                    connections={count}
                    delay={active ? 0.04 * i : 0}
                  />
                ))}
              </div>
            </div>
          );
        })}

        <FadeIn delay={0.15} className="mx-auto mt-10 max-w-3xl text-center">
          <p
            className="text-sm leading-[1.75] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            Looking for a Strong 8K IPTV subscription that fits your needs? Choose your preferred duration and get started with Strong8K.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              View All Subscription Plans
            </a>
            <Link
              href={enquiryWhatsApp("free-trial")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-[13px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-[15px]"
              style={{
                borderColor: "var(--hero-btn-border)",
                color: "var(--hero-heading)",
              }}
            >
              Ask About a Free Trial
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
