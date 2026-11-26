"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FadeIn } from "@/components/animation/fade-in";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";

const ENTERTAINMENT_CATEGORIES = [
  {
    number: "1",
    title: "Movies & Popular Streaming Platforms",
    paragraphs: [
      "Explore a diverse collection of movies, TV series, and on-demand entertainment inspired by popular platforms and networks, including Netflix, Amazon Prime Video, Disney+, HBO Max, Apple TV+, AMC, DAZN, CANAL+, Hulu, and Viaplay.",
      "Check available titles, languages, and content categories to find your next movie night favourite.",
    ],
    actionText: "Explore Movies & Series ↗",
    href: routes.subscriptionPlans,
  },
  {
    number: "2",
    title: "International TV Channels & Broadcasters",
    paragraphs: [
      "Discover television programming from popular networks and broadcasters, including HBO, NBC, FOX, Sky, ESPN, beIN SPORTS, and other international and regional channels.",
    ],
    actionText: "Explore TV Channels ↗",
    href: routes.subscriptionPlans,
  },
  {
    number: "3",
    title: "Football & International Soccer",
    paragraphs: [
      "Keep up with exciting football action and major international competitions. Explore available coverage of the English Premier League, FIFA football events, and other popular football competitions.",
    ],
    actionText: "Explore Football Coverage ↗",
    href: routes.subscriptionPlans,
  },
  {
    number: "4",
    title: "Formula 1 & Motorsport Events",
    paragraphs: [
      "Follow the excitement of motorsports with available Formula 1 coverage and racing events. Check practice sessions, qualifying rounds, race schedules, and available broadcast sources to plan your viewing.",
    ],
    actionText: "Explore Motorsport Coverage ↗",
    href: routes.subscriptionPlans,
  },
  {
    number: "5",
    title: "NBA, NFL, MLB & NHL Sports",
    paragraphs: [
      "Follow your favourite American sports with available coverage of NBA basketball, NFL football, MLB baseball, and NHL hockey.",
      "From basketball matchups and football game days to baseball fixtures and hockey competitions, check the specific game, local start time, and regional feed before watching.",
    ],
    actionText: "Explore American Sports ↗",
    href: routes.subscriptionPlans,
  },
  {
    number: "6",
    title: "UFC, Boxing & Live Sporting Events",
    paragraphs: [
      "Stay connected with major combat sports and special sporting events. Explore available UFC competitions, boxing matches, and other live sports programming.",
      "Check event dates, broadcast sources, and regional availability to find the right viewing option for upcoming fights and sporting occasions.",
    ],
    actionText: "Explore Live Events ↗",
    href: routes.subscriptionPlans,
  },
] as const;

export function EverythingIncludedSection() {
  return (
    <section
      id="content-library"
      className="relative isolate overflow-hidden py-20 md:py-28"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div className="mb-12 max-w-4xl md:mb-16">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[44px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Explore Movies, TV Channels & Live Sports on 8K Strong IPTV
            </h2>
            <p className="mt-5 max-w-3xl text-[15px] leading-[1.75]" style={{ color: "var(--hero-muted)" }}>
              Discover a wide range of entertainment with 8K Strong IPTV. Explore popular streaming content, international TV channels, premium sports coverage, movies, and live events. From your favourite TV shows to major sporting competitions, find entertainment across multiple categories and check the availability of the content you enjoy.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENTERTAINMENT_CATEGORIES.map((cat, i) => (
            <ScrollReveal key={cat.title} direction="up" delay={0.04 * i} once className="h-full">
              <div
                className="flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300 hover:border-[var(--hero-accent)]"
                style={{
                  backgroundColor: "var(--feature-card-bg)",
                  borderColor: "var(--feature-card-border)",
                  boxShadow: "var(--feature-card-shadow)",
                }}
              >
                <span className="text-sm font-bold" style={{ color: "var(--hero-accent)" }}>
                  {cat.number}.
                </span>
                <p className="mt-2 text-lg font-bold leading-snug" style={{ color: "var(--hero-heading)" }}>
                  {cat.title}
                </p>
                <div className="mt-3 flex-1 space-y-2 text-sm leading-[1.65]" style={{ color: "var(--feature-body)" }}>
                  {cat.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className="mt-4 pt-3">
                  <Link
                    href={cat.href}
                    className="inline-flex items-center text-sm font-semibold transition-colors hover:underline"
                    style={{ color: "var(--hero-accent)" }}
                  >
                    {cat.actionText}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <FadeIn delay={0.2} className="mx-auto mt-14 max-w-3xl text-center">
          <h3
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--hero-heading)" }}
          >
            Find the Entertainment You Love with 8K Strong IPTV
          </h3>
          <p className="mt-4 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Whether you enjoy blockbuster movies, popular TV series, international channels, Premier League football, Formula 1, basketball, or UFC events, 8K Strong IPTV brings different entertainment categories together in one place.
          </p>
          <p className="mt-3 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Explore the available channel lineup, check your preferred content, and choose an IPTV subscription that suits your viewing needs.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={routes.subscriptionPlans}
              className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              Explore 8K Strong IPTV Plans
            </Link>
            <Link
              href={enquiryWhatsApp("free-trial")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-[13px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-[15px]"
              style={{
                borderColor: "var(--hero-btn-border)",
                color: "var(--hero-heading)",
              }}
            >
              Request a Free IPTV Trial
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
