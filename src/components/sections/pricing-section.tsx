"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { motion } from "framer-motion";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";
import {
  HOME_PLAN_FEATURES,
  PLAN_DURATIONS,
  PLAN_PRICES,
  planEnquiryHref,
} from "@/lib/plans";

const PLAN_SUMMARY_ROWS = [
  { plan: "1-Month Plan", duration: "1 Month", price: "$13.24", bestFor: "Short-term viewing" },
  { plan: "3-Month Plan", duration: "3 Months", price: "$23.82", bestFor: "Flexible entertainment" },
  { plan: "6-Month Plan", duration: "6 Months", price: "$33.10", bestFor: "Extended viewing" },
  { plan: "12-Month Plan", duration: "12 Months", price: "$55.62", bestFor: "Long-term entertainment" },
] as const;

export function PricingSection() {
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
              Choose Your Strong 8K IPTV Subscription Plan
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div
              className="mt-5 space-y-3 text-sm leading-[1.75] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              <p>
                Find the right Strong 8K IPTV subscription for your entertainment needs. Whether you want a 1-month plan or a long-term premium IPTV subscription, Strong8K offers flexible options for viewers across the USA.
              </p>
              <p>
                Every Strong IPTV plan includes access to the same available live TV channels and on-demand entertainment catalog. Choose your preferred subscription length and enjoy premium IPTV with flexible streaming options.
              </p>
            </div>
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

        <div className="grid w-full items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PLAN_DURATIONS.map((plan, i) => (
            <ScrollReveal
              key={plan.months}
              direction="up"
              delay={0.04 * i}
              once
              className="h-full"
            >
              <article
                className="flex h-full flex-col rounded-xl border px-6 py-7 md:px-6 md:py-8"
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
                  className="mt-4 text-4xl font-bold tracking-tight md:text-[40px]"
                  style={{ color: "var(--hero-heading)" }}
                >
                  {PLAN_PRICES[1][plan.months]}
                </p>
                <p
                  className="mt-5 text-[13px] font-semibold"
                  style={{ color: "var(--hero-heading)" }}
                >
                  Every plan includes:
                </p>
                <ul className="mt-3 mb-8 flex flex-1 flex-col gap-2.5">
                  {HOME_PLAN_FEATURES.map((feature) => (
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
                      <span style={{ color: "rgba(255, 255, 255)" }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href={planEnquiryHref(plan.months, 1)}
                    className="flex w-full items-center justify-center rounded-xl px-4 py-3.5 text-center text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110"
                    style={{
                      background: "var(--grad-brand)",
                      boxShadow: "var(--hero-cta-primary-shadow)",
                    }}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <FadeIn delay={0.2} className="mx-auto mt-10 max-w-3xl text-center">
          <p
            className="text-sm leading-[1.75] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            Looking for a Strong 8K IPTV subscription that fits your needs? Choose your preferred duration and get started with Strong8K.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={routes.subscriptionPlans}
              className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              View All Subscription Plans
            </Link>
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
