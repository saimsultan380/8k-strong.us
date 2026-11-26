"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FadeIn } from "@/components/animation/fade-in";
import { motion } from "framer-motion";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";

export function HomepageCtaSection() {
  return (
    <section
      className="relative isolate overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div
          className="mx-auto rounded-2xl border px-6 py-12 text-center sm:px-10 sm:py-14 md:px-14 md:py-16"
          style={{
            backgroundColor: "transparent",
            borderColor: "var(--feature-card-border)",
          }}
        >
          <FadeIn delay={0.05}>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Get Started
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2
              className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[44px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Your Next Entertainment Experience Starts with Strong8K IPTV!
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mx-auto mt-7 max-w-[700px] space-y-3 text-[15px] leading-[1.8] sm:text-base" style={{ color: "var(--hero-muted)" }}>
              <p>
                Make room for more entertainment with Strong 8K IPTV. Explore an extensive selection of live television, movies, TV shows, and international programming with flexible subscription options.
              </p>
              <p>
                Not sure which package suits your needs? Request a free trial, check device compatibility, and explore the available features before making your decision.
              </p>
              <p className="font-semibold" style={{ color: "var(--hero-heading)" }}>
                Find your preferred plan and get started today!
              </p>
            </div>
          </FadeIn>

          <ScrollReveal direction="up" delay={0.1} once>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <a
                  href={enquiryWhatsApp("free-trial")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl px-6 py-4 text-[14px] font-bold transition-all duration-200 hover:brightness-110 sm:px-8 sm:text-[15px]"
                  style={{
                    background: "var(--hero-cta-primary-bg)",
                    boxShadow: "var(--hero-cta-primary-shadow)",
                    color: "var(--hero-cta-primary-fg)",
                  }}
                >
                  Request Your Free Trial
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <Link
                  href={routes.subscriptionPlans}
                  className="flex items-center justify-center rounded-xl border px-6 py-4 text-[14px] font-bold transition-all duration-200 hover:brightness-110 sm:px-8 sm:text-[15px]"
                  style={{
                    borderColor: "var(--hero-pill-border)",
                    backgroundColor: "transparent",
                    color: "var(--hero-heading)",
                  }}
                >
                  Choose Your Subscription
                </Link>
              </motion.div>
            </div>
            <p className="mt-6 text-sm" style={{ color: "var(--hero-muted)" }}>
              Need assistance? Our support team is here to help you get started.
            </p>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
