"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";

const STEPS = [
  {
    step: "1",
    title: "Choose Your Subscription Plan",
    description: "Select the package that suits your entertainment needs.",
  },
  {
    step: "2",
    title: "Request a Free Trial",
    description: "Test available channels, movies, and streaming quality.",
  },
  {
    step: "3",
    title: "Complete Your Setup",
    description: "Install a compatible IPTV player and enter your subscription details.",
  },
  {
    step: "4",
    title: "Start Streaming",
    description: "Explore live TV, sports, movies, and on-demand entertainment.",
  },
] as const;

export function HowToBuySection() {
  return (
    <section
      id="how-to-buy"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05} className="text-center">
          <h2
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
            style={{ color: "var(--hero-heading)" }}
          >
            Want to Buy Premium 8K Strong IPTV
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, index) => (
            <ScrollReveal
              key={item.step}
              direction="up"
              delay={0.05 * index}
              once
              className="h-full"
            >
              <div
                className="flex h-full flex-col rounded-2xl border p-6"
                style={{
                  backgroundColor: "var(--feature-card-bg)",
                  borderColor: "var(--feature-card-border)",
                  boxShadow: "var(--feature-card-shadow)",
                }}
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-black"
                  style={{ background: "var(--grad-brand)" }}
                >
                  {item.step}
                </div>
                <h3
                  className="mt-5 text-lg font-bold leading-snug"
                  style={{ color: "var(--hero-heading)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-[1.65]"
                  style={{ color: "var(--hero-muted)" }}
                >
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
