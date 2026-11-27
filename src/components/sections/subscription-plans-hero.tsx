"use client";

import { Container } from "@/components/layout/container";
import { HeroReveal } from "@/components/animation/hero-reveal";
import { HeroTitleReveal } from "@/components/animation/hero-title-reveal";
import { motion } from "framer-motion";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";
import Link from "next/link";

export function SubscriptionPlansHero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 md:pb-20">
      <Container className="relative z-10 pt-32 text-center sm:pt-36">
        <HeroReveal delay={0.05}>
          <div
            className="mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
            style={{
              borderColor: "var(--hero-pill-border)",
              backgroundColor: "var(--glass-bg)",
              boxShadow: "var(--glass-shadow)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--hero-accent)" }}
            />
            <span
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Subscription Plans
            </span>
          </div>
        </HeroReveal>

        <HeroTitleReveal
          className="mx-auto max-w-[960px] text-center text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl md:text-[44px] lg:text-[48px]"
          style={{ color: "var(--hero-heading)" }}
          lines={[
            "Strong 8K IPTV Subscription Plans | Buy Premium IPTV in the USA",
          ]}
        />

        <HeroReveal delay={0.18}>
          <div className="mx-auto mt-6 max-w-[780px] space-y-4 text-sm leading-[1.8] sm:text-[15px] md:text-base">
            <p style={{ color: "var(--hero-muted)" }}>
              Choose a Strong 8K IPTV Subscription and explore a wide range of
              entertainment options at competitive prices. Get access to 40,000+
              live TV channels and 140,000+ movies and TV shows, including sports,
              international programming, and on-demand entertainment. Choose
              from flexible 1, 3, 6, or 12-month IPTV plans and find the right
              subscription for your viewing needs.
            </p>
            <p
              className="font-semibold"
              style={{ color: "var(--hero-heading)" }}
            >
              Contact Strong8K today to request your free IPTV trial and explore
              the available subscription options!
            </p>
          </div>
        </HeroReveal>

        <HeroReveal variant="cta" delay={0.36}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a
                href="#pricing"
                className="flex w-full max-w-xs items-center justify-center rounded-xl bg-gradient-brand px-7 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  boxShadow: "var(--hero-cta-primary-shadow)",
                }}
              >
                View IPTV Subscription Plans
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={enquiryWhatsApp("free-trial")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full max-w-xs items-center justify-center rounded-xl border px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:border-[var(--hero-accent)] hover:text-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "var(--hero-pill-bg)",
                }}
              >
                Get Your Free IPTV Trial
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={routes.installationGuide}
                className="flex w-full max-w-xs items-center justify-center rounded-xl border px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:border-[var(--hero-accent)] hover:text-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "var(--hero-pill-bg)",
                }}
              >
                IPTV Setup Guide
              </Link>
            </motion.div>
          </div>
        </HeroReveal>
      </Container>
    </section>
  );
}
