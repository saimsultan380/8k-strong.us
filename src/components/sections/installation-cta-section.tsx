"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";

export function InstallationCtaSection() {
  return (
    <section
      className="relative isolate overflow-hidden py-20 md:py-28"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div
          className="mx-auto max-w-4xl rounded-2xl border px-6 py-12 text-center sm:px-10 sm:py-14 md:px-14 md:py-16"
          style={{
            backgroundColor: "var(--feature-card-bg)",
            borderColor: "var(--feature-card-border)",
            boxShadow: "var(--feature-card-shadow)",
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
              className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Your Device Is Ready. Now Make Every Stream Count!
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mx-auto mt-7 max-w-[700px] space-y-4 text-[15px] leading-[1.8] sm:text-base">
              <p style={{ color: "var(--hero-muted)" }}>
                Setting up IPTV doesn&apos;t have to be complicated. With the right
                installation guide and a compatible IPTV player, you can get
                Strong 8K ready on your preferred device and explore a wide range
                of live TV channels, movies, and TV shows.
              </p>
              <p style={{ color: "var(--hero-muted)" }}>
                Need help choosing a player, entering your login details, or
                completing your setup? Our support team is available to guide you
                through the process and help you get started.
              </p>
              <p
                className="pt-2 text-base font-bold sm:text-lg"
                style={{ color: "var(--hero-heading)" }}
              >
                Get Connected With Strong 8K Today!
              </p>
            </div>
          </FadeIn>

          <ScrollReveal direction="up" delay={0.1} once>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
                <Link
                  href={routes.subscriptionPlans}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-brand px-8 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:text-[15px]"
                  style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
                >
                  Explore Strong 8K IPTV Plans
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
                <Link
                  href={enquiryWhatsApp("installation")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-center rounded-xl border px-8 py-3.5 text-[14px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:text-[15px]"
                  style={{
                    borderColor: "var(--hero-btn-border)",
                    color: "var(--hero-heading)",
                    backgroundColor: "transparent",
                  }}
                >
                  Get Installation Support
                </Link>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
