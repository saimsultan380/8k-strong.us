"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";

const AT_A_GLANCE_ROWS = [
  ["Live TV Channels", "40,000+"],
  ["Movies & TV Shows", "140,000+"],
  ["Streaming Quality", "HD, Full HD & UHD where supported"],
  ["Content Selection", "International & multilingual"],
  ["Device Compatibility", "Compatible Fire OS & Android devices"],
  ["Customer Support", "24/7 assistance"],
] as const;

const DIFFERENTIATORS = [
  {
    title: "Extensive Channel Selection",
    body: "Explore 40,000+ available live TV channels across different categories.",
  },
  {
    title: "Large VOD Library",
    body: "Enjoy access to 140,000+ available movies and TV shows.",
  },
  {
    title: "Multiple Streaming Qualities",
    body: "Choose available HD, Full HD, and UHD options.",
  },
  {
    title: "International Entertainment",
    body: "Discover multilingual content from different regions.",
  },
  {
    title: "EPG & Catch-Up Support",
    body: "Access limited program guide information and catch-up on supported content.",
  },
  {
    title: "Device Support",
    body: "Set up Strong IPTV on compatible Fire OS and Android devices with customer assistance.",
  },
] as const;

export function IptvSubscriptionExplainer() {
  return (
    <section
      id="what-is-strong-8k"
      className="relative isolate overflow-hidden border-y py-20 md:py-28"
      style={{
        backgroundColor: "var(--hero-base)",
        borderColor: "var(--feature-card-border)",
      }}
    >
      <Container className="relative z-10 space-y-12">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <FadeIn delay={0.05}>
              <span
                className="text-[11px] font-bold uppercase tracking-[0.24em]"
                style={{ color: "var(--hero-accent)" }}
              >
                About Strong 8K
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                className="mt-4 max-w-xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-[44px]"
                style={{ color: "var(--hero-heading)" }}
              >
                What Is Strong 8K IPTV?
              </h2>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div
                className="mt-6 max-w-xl space-y-4 text-sm leading-[1.8] sm:text-[15px] md:text-base"
                style={{ color: "var(--hero-muted)" }}
              >
                <p>
                  Strong 8K IPTV is a premium IPTV service that brings live TV channels, movies, TV shows, and international entertainment together through an internet connection. Designed for viewers in the USA, Strong8K offers a large content library, flexible subscription plans, and compatibility with supported streaming devices.
                </p>
                <p>
                  Whether you enjoy live sports, entertainment programs, international channels, or movies, Strong 8K IPTV provides different viewing options through its available content library.
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.18}>
            <div
              className="rounded-2xl border p-6 sm:p-8"
              style={{
                borderColor: "var(--feature-card-border)",
                backgroundColor: "var(--feature-card-bg)",
                boxShadow: "var(--feature-card-shadow)",
              }}
            >
              <h3
                className="text-lg font-bold tracking-tight sm:text-xl"
                style={{ color: "var(--hero-heading)" }}
              >
                Strong 8K IPTV at a Glance
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <th className="py-3 pr-4 font-bold" style={{ color: "var(--hero-heading)" }}>
                        Service Highlights
                      </th>
                      <th className="py-3 font-bold" style={{ color: "var(--hero-heading)" }}>
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {AT_A_GLANCE_ROWS.map(([highlight, detail]) => (
                      <tr
                        key={highlight}
                        style={{ borderBottom: "1px solid var(--feature-card-border)" }}
                      >
                        <td className="py-3 pr-4 font-semibold" style={{ color: "var(--hero-heading)" }}>
                          {highlight}
                        </td>
                        <td className="py-3" style={{ color: "var(--hero-muted)" }}>
                          {detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div>
            <h3
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--hero-heading)" }}
            >
              What Makes Strong8K Different?
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DIFFERENTIATORS.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: "var(--feature-card-border)",
                    backgroundColor: "var(--feature-card-bg)",
                  }}
                >
                  <p className="text-sm font-bold sm:text-base" style={{ color: "var(--hero-heading)" }}>
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-[1.65]" style={{ color: "var(--hero-muted)" }}>
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.24} className="text-center">
          <p className="mx-auto max-w-2xl text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Looking for a Premium IPTV Service? Explore Strong 8K IPTV subscription plans and find the right option for your entertainment needs.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={routes.subscriptionPlans}
              className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              Explore Subscription Plans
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
              Get a Free Trial
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
