"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { motion } from "framer-motion";
import { enquiryWhatsApp } from "@/lib/site";
import { routes } from "@/lib/routes";

export function HomepageFreeTrialSection() {
  return (
    <section
      id="free-trial"
      className="relative isolate overflow-hidden py-20 md:py-28"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div
          className="rounded-2xl border"
          style={{
            borderColor: "var(--feature-card-border)",
            backgroundColor: "var(--feature-card-bg)",
            boxShadow: "var(--feature-card-shadow)",
          }}
        >
          <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
            <div
              className="flex flex-col items-center justify-center border-b p-8 text-center lg:border-b-0 lg:border-r lg:p-12"
              style={{ borderColor: "var(--feature-card-border)" }}
            >
              <FadeIn delay={0.05}>
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: "var(--hero-muted)" }}
                >
                  Test before you buy
                </span>
                <p className="mt-4 text-5xl font-black leading-none text-gradient-brand sm:text-6xl">
                  Free
                </p>
                <p className="mt-3 text-xl font-black uppercase" style={{ color: "var(--hero-accent)" }}>
                  trial
                </p>
                <p className="mt-6 text-sm font-semibold" style={{ color: "var(--hero-heading)" }}>
                  24/7 customer support
                </p>
              </FadeIn>
            </div>

            <div className="p-7 sm:p-10 lg:p-12">
              <FadeIn delay={0.1}>
                <h2
                  className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                  style={{ color: "var(--hero-heading)" }}
                >
                  Request Your Strong 8K IPTV Free Trial
                </h2>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div className="mt-6 max-w-xl space-y-4 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                  <p>
                    Want to explore Strong 8K IPTV before choosing a subscription? Request a free IPTV trial and discover the available live TV channels, movies, TV shows, and streaming quality options. Test the service on your compatible device, check your preferred content, and experience the features before making a purchase.
                  </p>
                  <p>
                    Our support team can help you with trial access, device compatibility, and initial setup.
                  </p>
                  <p className="font-semibold" style={{ color: "var(--hero-heading)" }}>
                    Ready to get started? Contact Strong8K today and request your free trial!
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.2} className="mt-8">
                <div className="flex flex-col items-center justify-start gap-3 sm:flex-row">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                    <Link
                      href={enquiryWhatsApp("free-trial")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-brand px-7 py-4 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:w-auto sm:text-[15px]"
                      style={{
                        boxShadow: "var(--hero-cta-primary-shadow)",
                      }}
                    >
                      Request Your Free Trial
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                    <Link
                      href={routes.contactUs}
                      className="inline-flex w-full items-center justify-center rounded-xl border px-7 py-4 text-[14px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:w-auto sm:text-[15px]"
                      style={{
                        borderColor: "var(--hero-btn-border)",
                        color: "var(--hero-heading)",
                      }}
                    >
                      Contact Support
                    </Link>
                  </motion.div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
