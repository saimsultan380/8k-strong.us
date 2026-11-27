"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";
import { Container } from "@/components/layout/container";
import { HeroReveal } from "@/components/animation/hero-reveal";
import { HeroTitleReveal } from "@/components/animation/hero-title-reveal";

const HIGHLIGHTS = [
  "12+ Device Guides",
  "Step-by-Step Installation Instructions",
  "Multiple Compatible Platforms",
  "Helpful Setup Assistance",
] as const;

export function InstallationGuideHero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 md:pb-20">
      <Container className="relative z-10 pt-32 text-center sm:pt-36">
        <HeroReveal delay={0.05}>
          <div
            className="mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
            style={{
              borderColor: "var(--hero-pill-border)",
              backgroundColor: "transparent",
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
              Setup Guide
            </span>
          </div>
        </HeroReveal>

        <HeroTitleReveal
          className="mx-auto max-w-[960px] text-center text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl md:text-[44px] lg:text-[48px]"
          style={{ color: "var(--hero-heading)" }}
          lines={[
            "Strong 8K IPTV Installation Guide | How to Download & Set Up Strong8K",
          ]}
        />

        <HeroReveal delay={0.18}>
          <div className="mx-auto mt-6 max-w-[780px] space-y-4 text-sm leading-[1.8] sm:text-[15px] md:text-base">
            <p style={{ color: "var(--hero-muted)" }}>
              Learn how to download, install, and set up Strong 8K IPTV on
              Firestick, Android TV, Smart TVs, iPhone, iPad, Apple TV, MAG Box,
              Windows, and other compatible devices. Follow our step-by-step
              Strong8K setup guides to install a supported IPTV player, enter
              your subscription details, and start watching live TV, sports,
              movies, and TV shows with ease.
            </p>
          </div>
        </HeroReveal>

        <HeroReveal variant="cta" delay={0.34}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <a
                href="#device-guides"
                className="flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl bg-gradient-brand px-6 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  boxShadow: "var(--hero-cta-primary-shadow)",
                }}
              >
                Explore Device Installation Guides
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={routes.subscriptionPlans}
                className="flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl border px-6 py-3.5 text-[14px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "transparent",
                }}
              >
                Get Your Strong 8K IPTV Subscription
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={enquiryWhatsApp("installation")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl border px-6 py-3.5 text-[14px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "transparent",
                }}
              >
                Contact Setup Support
              </Link>
            </motion.div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.42}>
          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-2 border-y py-4 sm:gap-6" style={{ borderColor: "var(--feature-card-border)" }}>
            {HIGHLIGHTS.map((item, index) => (
              <div key={item} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="hidden text-xs sm:inline" style={{ color: "var(--hero-accent)" }}>
                    |
                  </span>
                )}
                <span className="text-xs font-semibold sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </HeroReveal>
      </Container>
    </section>
  );
}
