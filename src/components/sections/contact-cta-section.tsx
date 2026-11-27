"use client";

import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { whatsappUrlWithText } from "@/lib/site";
import { routes } from "@/lib/routes";

export function ContactCtaSection() {
  return (
    <section
      id="contact-closing-cta"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div
          className="mx-auto max-w-4xl rounded-3xl border p-8 text-center sm:p-12 lg:p-16"
          style={{
            borderColor: "rgba(232, 197, 71, 0.3)",
            backgroundColor: "var(--feature-card-bg)",
            boxShadow: "var(--feature-card-shadow)",
          }}
        >
          <FadeIn delay={0.05}>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Get In Touch Today
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2
              className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-[40px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Have a Question? Let&apos;s Get You the Right Strong 8K Support!
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div
              className="mx-auto mt-6 max-w-2xl space-y-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              <p>
                Whether you&apos;re exploring Strong 8K IPTV for the first time, need
                help setting up your device, want to request a free trial, or have a
                question about an active subscription, our team is ready to help.
              </p>
              <p>
                Tell us what you need, provide the relevant details, and let us guide you
                towards the right information.
              </p>
              <p className="font-medium" style={{ color: "var(--hero-heading)" }}>
                Get in touch today and take the next step towards a smoother IPTV setup.
              </p>
            </div>
          </FadeIn>

          <ScrollReveal direction="up" delay={0.2} once>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappUrlWithText(
                  "Hello Strong 8K Support, I would like to get assistance with:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                style={{
                  background: "var(--hero-cta-primary-bg)",
                  boxShadow: "var(--hero-cta-primary-shadow)",
                  color: "var(--hero-cta-primary-fg)",
                }}
              >
                <MessageCircle className="h-4 w-4" />
                Contact Strong 8K Support
              </a>

              <Link
                href={routes.subscriptionPlans}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:bg-white/[0.04] sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-cta-secondary-border)",
                  color: "var(--hero-cta-secondary-fg)",
                  backgroundColor: "var(--hero-cta-secondary-bg)",
                }}
              >
                Explore IPTV Subscription Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
