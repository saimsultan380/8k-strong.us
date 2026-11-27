"use client";

import { Container } from "@/components/layout/container";
import { HeroReveal } from "@/components/animation/hero-reveal";
import { HeroTitleReveal } from "@/components/animation/hero-title-reveal";
import { enquiryWhatsApp } from "@/lib/site";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  "IPTV Subscription Support",
  "Device Compatibility",
  "Installation Assistance",
  "Account & Technical Help",
] as const;

export function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden pb-12 md:pb-16">
      <Container className="relative z-10 pt-32 text-center sm:pt-36">
        <HeroReveal delay={0.05}>
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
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
              Contact Strong 8K IPTV for Support, Installation Help & Free Trial
            </span>
          </div>
        </HeroReveal>

        <HeroTitleReveal
          className="mx-auto max-w-[960px] text-center text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl md:text-[46px] lg:text-[50px]"
          style={{ color: "var(--hero-heading)" }}
          lines={[
            "Need Help With Your Strong 8K IPTV Subscription? We're Here to Help!",
          ]}
        />

        <HeroReveal delay={0.18}>
          <div className="mx-auto mt-6 max-w-[780px] space-y-4 text-sm leading-[1.8] sm:text-[15px] md:text-base">
            <p style={{ color: "var(--hero-muted)" }}>
              Have a question about your Strong 8K IPTV subscription, device
              compatibility, installation, or account? Contact our team and tell us
              what you need. Whether you&apos;re considering a subscription,
              requesting a free IPTV trial, or already using Strong8K, we&apos;re
              here to help you find the right information.
            </p>
            <p style={{ color: "var(--hero-muted)" }}>
              Get assistance with compatible devices, IPTV player setup, login
              details, streaming problems, subscription options, and reseller
              enquiries. Share your question with our team so we can guide you
              towards the appropriate solution.
            </p>
          </div>
        </HeroReveal>

        <HeroReveal variant="cta" delay={0.28}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <a
                href={enquiryWhatsApp("subscription")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl bg-gradient-brand px-7 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  boxShadow: "var(--hero-cta-primary-shadow)",
                }}
              >
                Contact Strong 8K Support
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <a
                href={enquiryWhatsApp("free-trial")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl border px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:max-w-none sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                  backgroundColor: "transparent",
                }}
              >
                Request a Free IPTV Trial
              </a>
            </motion.div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.38}>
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
