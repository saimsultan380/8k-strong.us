"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FadeIn } from "@/components/animation/fade-in";
import { cn } from "@/lib/utils";

export type FaqItem = {
  id: string;
  q: string;
  a: ReactNode;
};

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "1. What Is Strong 8K IPTV?",
    a: "Strong 8K IPTV is an internet-based television streaming service offering access to 40,000+ live TV channels and 140,000+ movies and TV shows. It provides different entertainment categories, international content, and multiple streaming quality options through compatible devices.",
  },
  {
    id: "faq-2",
    q: "2. How Much Does a Strong 8K IPTV Subscription Cost?",
    a: (
      <div className="space-y-2">
        <p>Strong 8K IPTV offers four subscription durations:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>1 Month: $13.24</li>
          <li>3 Months: $23.82</li>
          <li>6 Months: $33.10</li>
          <li>12 Months: $55.62</li>
        </ul>
        <p>All plans include the same available content library, with one active streaming connection.</p>
      </div>
    ),
  },
  {
    id: "faq-3",
    q: "3. Does Strong 8K IPTV Offer a Free Trial?",
    a: "Yes, you can contact the Strong8K support team to request a free trial. It allows you to explore available channels, movies, TV shows, and streaming quality before purchasing a subscription.",
  },
  {
    id: "faq-4",
    q: "4. Which Devices Are Compatible with Strong 8K IPTV?",
    a: "Strong8K supports compatible Amazon Fire TV devices, Android phones, Android TV boxes, Smart TVs, Apple devices, Windows PCs, and other supported streaming devices. Compatibility depends on the IPTV player and device operating system.",
  },
  {
    id: "faq-5",
    q: "5. Which IPTV Players Can I Use with Strong8K?",
    a: "Depending on your device, you can use compatible IPTV applications such as TiviMate, IPTV Smarters Pro, XCIPTV, OTT Navigator, IPTVX, and VLC Media Player. The required player and login method depend on your device and subscription details.",
  },
  {
    id: "faq-6",
    q: "6. How Do I Install Strong 8K IPTV on Firestick?",
    a: "Install the Downloader app by AFTVnews on your compatible Fire OS device and enter the installation code 4330396. Verify the download source with support before installing. Once configured, enter your subscription details to access the available content.",
  },
  {
    id: "faq-7",
    q: "7. Does Strong 8K IPTV Support 4K and 8K Streaming?",
    a: "Strong 8K IPTV offers available HD, Full HD, and UHD content, depending on the source and device. Despite the brand name, not every channel or movie is streamed in native 8K resolution.",
  },
  {
    id: "faq-8",
    q: "8. How Many Devices Can I Use with One Strong 8K Subscription?",
    a: "Strong8K offers subscription options with one to four simultaneous connections. The number of screens that can stream at the same time depends on your selected connection package. Installing the application on additional devices does not increase your connection allowance.",
  },
  {
    id: "faq-9",
    q: "9. Does Strong8K Include Live Sports and Movies?",
    a: "Strong8K offers available live TV channels, sports programming, movies, and TV shows. Content availability can vary, so contact support or use a free trial to check your preferred channels and entertainment options.",
  },
  {
    id: "faq-10",
    q: "10. Does Strong 8K IPTV Support EPG and Catch-Up?",
    a: "Yes, EPG information and catch-up functionality are available on supported content. However, these features are limited and may not work with every channel or program.",
  },
  {
    id: "faq-11",
    q: "11. How Can I Get Help with My Strong IPTV Subscription?",
    a: "You can contact the Strong8K support team for assistance with subscription details, installation, compatible IPTV players, and basic troubleshooting. Customer support is available 24/7.",
  },
  {
    id: "faq-12",
    q: "12. How Can I Become a Strong 8K IPTV Reseller?",
    a: "If you are interested in reselling Strong8K subscriptions, contact our team to learn about the Strong 8K Reseller Panel, available packages, pricing, and account setup requirements.",
  },
];

function AccordionItem({
  faq,
  isOpen,
  onToggle,
  delay,
  compact = false,
}: {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  delay: number;
  compact?: boolean;
}) {
  return (
    <ScrollReveal direction="up" delay={delay} once>
      <div
        className="glass-no-hover overflow-hidden rounded-2xl border transition-all duration-200"
        style={{
          backgroundColor: "var(--feature-card-bg)",
          boxShadow: isOpen
            ? "var(--glass-shadow), var(--glass-accent-ring)"
            : "var(--feature-card-shadow)",
        }}
      >
        <button
          onClick={onToggle}
          className={cn(
            "flex w-full items-center justify-between gap-3 text-left",
            compact ? "px-4 py-4" : "px-6 py-5 md:px-7"
          )}
          aria-expanded={isOpen}
        >
          <p
            className={cn(
              "font-bold leading-snug",
              compact ? "text-sm" : "text-[15px] md:text-base"
            )}
            style={{ color: "var(--hero-heading)" }}
          >
            {faq.q}
          </p>
          <span
            className={cn(
              "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300",
              isOpen ? "rotate-180" : "rotate-0"
            )}
            style={{
              borderColor: isOpen
                ? "var(--hero-accent)"
                : "var(--feature-card-border)",
              backgroundColor: isOpen
                ? "color-mix(in srgb, var(--hero-accent) 12%, transparent)"
                : "transparent",
            }}
          >
            <ChevronDown
              className="h-4 w-4 transition-colors duration-200"
              style={{
                color: isOpen ? "var(--hero-accent)" : "var(--feature-body)",
              }}
              strokeWidth={2.5}
            />
          </span>
        </button>

        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out",
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden">
            <div
              className={cn(
                "border-t text-sm leading-[1.8]",
                compact ? "px-4 pb-4 pt-3" : "px-6 pb-6 pt-4 md:px-7 md:pb-7"
              )}
              style={{
                borderColor:
                  "color-mix(in srgb, var(--hero-accent) 20%, transparent)",
                color: "var(--feature-body)",
              }}
            >
              {faq.a}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function FaqAccordionList({
  faqs,
  defaultOpenId,
  compact = false,
}: {
  faqs: FaqItem[];
  defaultOpenId?: string;
  compact?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? faqs[0]?.id ?? null
  );

  const toggle = (faqId: string) =>
    setOpenId((prev) => (prev === faqId ? null : faqId));

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.id}
          faq={faq}
          isOpen={openId === faq.id}
          onToggle={() => toggle(faq.id)}
          delay={0.04 * Math.min(i, 4)}
          compact={compact}
        />
      ))}
    </div>
  );
}

type FaqSectionProps = {
  faqs: FaqItem[];
  defaultOpenId?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  id?: string;
};

export function FaqAccordionSection({
  faqs,
  defaultOpenId,
  eyebrow = "FAQ",
  title,
  description = "",
  id = "faq",
}: FaqSectionProps) {
  return (
    <section
      id={id}
      className="relative py-20 md:py-28"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 60% at 0% 50%, var(--hero-blush-left) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 100% 50%, var(--hero-blush-right) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-start lg:gap-16">
          <div className="self-start lg:pt-1">
            <FadeIn delay={0.05}>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-gradient-brand" />
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: "var(--hero-accent)" }}
                >
                  {eyebrow}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2
                className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[44px]"
                style={{ color: "var(--hero-heading)" }}
              >
                {title}
              </h2>
            </FadeIn>
            {description ? (
              <FadeIn delay={0.15}>
                <p className="mt-6 max-w-sm text-sm leading-[1.75]" style={{ color: "var(--hero-muted)" }}>
                  {description}
                </p>
              </FadeIn>
            ) : null}
          </div>

          <div className="min-w-0">
            <FaqAccordionList faqs={faqs} defaultOpenId={defaultOpenId} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <FaqAccordionSection
      faqs={HOMEPAGE_FAQS}
      defaultOpenId="faq-1"
      eyebrow="FAQ"
      description=""
      title="Frequently Asked Questions (FAQs)"
    />
  );
}
