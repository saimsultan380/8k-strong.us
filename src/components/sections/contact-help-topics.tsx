"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";

const TOPICS = [
  {
    title: "IPTV Subscription Questions",
    description:
      "Need help choosing a Strong 8K IPTV subscription? Ask about available plans, subscription durations, pricing, activation, and general service information.",
  },
  {
    title: "Device Compatibility",
    description:
      "Not sure if your Firestick, Android TV, Smart TV, Apple TV, iPhone, or another device is compatible? Share your device model so we can guide you towards the relevant setup information.",
  },
  {
    title: "Installation & Setup Assistance",
    description:
      "Having difficulty installing an IPTV player or configuring your account? Tell us which device and application you're using so we can direct you to the appropriate installation instructions.",
  },
  {
    title: "Account & Login Support",
    description:
      "Having trouble accessing your account or finding your login information? Contact support with your order reference and a description of the issue.",
  },
  {
    title: "Streaming & Playback Issues",
    description:
      "Experiencing buffering, channels not loading, playback errors, or missing content? Share the problem and your device details to help us identify the next troubleshooting step.",
  },
  {
    title: "Free Trial Enquiries",
    description:
      "Want to explore Strong 8K before purchasing? Contact our team to ask about trial availability, access requirements, and how to test the service on your compatible device.",
  },
  {
    title: "Reseller Enquiries",
    description:
      "Interested in becoming a Strong 8K IPTV reseller? Ask about available reseller credit packages, panel access, activation, and reseller requirements.",
  },
  {
    title: "Content & Channel Questions",
    description:
      "Looking for a particular channel, movie, TV show, or live event? Send us the content name so we can help you check its availability.",
  },
] as const;

export function ContactHelpTopics() {
  return (
    <section
      id="how-can-we-help"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <h2
            className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
            style={{ color: "var(--hero-heading)" }}
          >
            How Can Strong 8K IPTV Help You?
          </h2>
          <p
            className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            Whether you&apos;re a new visitor or an existing subscriber, you can
            contact Strong 8K for assistance with different aspects of your IPTV
            experience.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((topic, i) => (
            <ScrollReveal
              key={topic.title}
              direction="up"
              delay={0.04 * i}
              once
              className="h-full"
            >
              <div
                className="flex h-full flex-col rounded-2xl border p-6"
                style={{
                  borderColor: "var(--feature-card-border)",
                  backgroundColor: "var(--feature-card-bg)",
                  boxShadow: "var(--feature-card-shadow)",
                }}
              >
                <h3
                  className="text-base font-bold leading-snug sm:text-lg"
                  style={{ color: "var(--hero-heading)" }}
                >
                  {topic.title}
                </h3>
                <p
                  className="mt-3 text-xs leading-[1.7] sm:text-sm"
                  style={{ color: "var(--hero-muted)" }}
                >
                  {topic.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
