"use client";

import { Container } from "@/components/layout/container";
import { HeroReveal } from "@/components/animation/hero-reveal";
import { HeroTitleReveal } from "@/components/animation/hero-title-reveal";
import Link from "next/link";
import { enquiryWhatsApp } from "@/lib/site";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  "IPTV Reseller Panel",
  "Customer Management",
  "Credit Management",
  "Reseller Support",
] as const;

export function ResellerPanelHero() {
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
              Reseller Panel
            </span>
          </div>
        </HeroReveal>

        <HeroTitleReveal
          className="mx-auto max-w-[980px] text-center text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl md:text-[44px] lg:text-[50px]"
          style={{ color: "var(--hero-heading)" }}
          lines={[
            "Get the Strong8K Reseller Panel, Buy Strong 8K Credits & Become an 8K Reseller",
          ]}
        />

        <HeroReveal delay={0.18}>
          <div className="mx-auto mt-6 max-w-[780px] space-y-4 text-sm leading-[1.8] sm:text-[15px] md:text-base">
            <p style={{ color: "var(--hero-muted)" }}>
              Start and manage your IPTV reseller business with the Strong8K
              reseller panel. Purchase reseller credits, create customer
              subscriptions, manage renewals, and organise your customer
              accounts through one central dashboard.
            </p>
            <p style={{ color: "var(--hero-muted)" }}>
              Whether you are starting as a Strong 8K reseller or expanding an
              existing IPTV business, choose a credit package that matches your
              requirements. You can also enquire about custom branding, personal
              domains, VPS arrangements, and other available reseller options.
            </p>
          </div>
        </HeroReveal>

        <HeroReveal variant="cta" delay={0.34}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <a
                href="#reseller-packages"
                className="flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl bg-gradient-brand px-7 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  boxShadow: "var(--hero-cta-primary-shadow)",
                }}
              >
                Get Reseller Access
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={enquiryWhatsApp("reseller-pricing")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl border px-7 py-3.5 text-[14px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "transparent",
                }}
              >
                Contact Our Team
              </Link>
            </motion.div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.42}>
          <div
            className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-2 border-y py-4 sm:gap-6"
            style={{ borderColor: "var(--feature-card-border)" }}
          >
            {HIGHLIGHTS.map((item, index) => (
              <div key={item} className="flex items-center gap-2">
                {index > 0 && (
                  <span
                    className="hidden text-xs sm:inline"
                    style={{ color: "var(--hero-accent)" }}
                  >
                    |
                  </span>
                )}
                <span
                  className="text-xs font-semibold sm:text-sm"
                  style={{ color: "var(--hero-muted)" }}
                >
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
