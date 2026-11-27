"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";

const POST_INSTALL_CHECKLIST = [
  {
    title: "Test Live TV Channels",
    description:
      "Open a few available channels to check that they load and play properly.",
  },
  {
    title: "Play Movies and TV Shows",
    description:
      "Select an on-demand movie and an available series episode to test playback.",
  },
  {
    title: "Check Audio and Subtitles",
    description:
      "Make sure the sound works correctly and available subtitle options display properly.",
  },
  {
    title: "Save Your Favorite Channels",
    description:
      "Add frequently watched channels to your favorites for quicker access.",
  },
  {
    title: "Review Parental Controls",
    description:
      "Configure parental control settings if your IPTV player supports them.",
  },
  {
    title: "Check EPG and Program Information",
    description:
      "Open the electronic program guide to review available channel schedules.",
  },
  {
    title: "Set the Correct Time Zone",
    description:
      "Select your local US time zone in your device or IPTV player. Check daylight-saving settings where applicable.",
  },
] as const;

export function InstallationAppsCodes() {
  return (
    <section
      id="test-after-install"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <h2
            className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
            style={{ color: "var(--hero-heading)" }}
          >
            How to Test Strong 8K IPTV Channels and On-Demand Content After Installation
          </h2>
          <p
            className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            After completing your Strong 8K IPTV installation, take a few minutes
            to check that your subscription and IPTV player are working
            correctly. Use this quick checklist:
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POST_INSTALL_CHECKLIST.map((item, index) => (
            <ScrollReveal
              key={item.title}
              direction="up"
              delay={0.04 * index}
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
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      background: "var(--grad-brand)",
                      color: "#000000",
                    }}
                  >
                    ✓
                  </span>
                  <h3
                    className="font-bold sm:text-base"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {item.title}
                  </h3>
                </div>
                <p
                  className="mt-3 text-sm leading-[1.75]"
                  style={{ color: "var(--hero-muted)" }}
                >
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <FadeIn delay={0.16} className="mt-8 space-y-3">
          <p
            className="text-sm leading-[1.75] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            If channel schedules appear at the wrong time, review your IPTV
            player&apos;s EPG and time-zone settings. You can also contact Strong
            8K support for assistance.
          </p>
          <p
            className="rounded-xl border p-4 text-xs leading-[1.7] sm:text-sm"
            style={{
              borderColor: "var(--feature-card-border)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              color: "var(--hero-muted)",
            }}
          >
            <strong style={{ color: "var(--hero-heading)" }}>Note:</strong> EPG
            information and catch-up TV are available only for supported
            channels and programs. Availability may vary across the content
            catalog.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
