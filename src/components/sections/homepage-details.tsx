"use client";

import Link from "next/link";
import { Clapperboard, Radio, MonitorPlay, Download } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";

const cardStyle = {
  backgroundColor: "var(--feature-card-bg)",
  borderColor: "var(--feature-card-border)",
  boxShadow: "var(--feature-card-shadow)",
} as const;

const CONTENT_TOPICS = [
  {
    number: "1",
    icon: Clapperboard,
    label: "Movie & TV Show Requests",
    body: "Looking for a specific movie or series? Send us the title, release year, preferred language, and subtitle requirements. Our team will check its availability for the on-demand library.",
  },
  {
    number: "2",
    icon: Radio,
    label: "Live Sports & Event Updates",
    body: "Interested in football, the Premier League, UFC, or Formula 1? Share the event name, date, start time, and US time zone so our team can check available viewing options.",
  },
  {
    number: "3",
    icon: MonitorPlay,
    label: "HD, Full HD & UHD Streaming",
    body: "Enjoy available HD, Full HD, and UHD content on compatible devices. Picture quality depends on the source, IPTV player, device, and internet connection. Strong 8K is our brand name and does not guarantee native 8K resolution on every stream.",
  },
] as const;

export function HomepageDetails() {
  return (
    <>
      <section id="content-requests" className="relative isolate overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Content Requests, Live Event Updates & UHD Picture Quality
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Get more from your Strong 8K IPTV subscription with content request assistance, live event updates, and multiple streaming quality options.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {CONTENT_TOPICS.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <ScrollReveal key={topic.label} direction="up" delay={0.05 * index} once className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border p-6 sm:p-7" style={cardStyle}>
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border"
                      style={{ borderColor: "var(--feature-card-border)", color: "var(--hero-accent)" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <p className="mt-5 text-lg font-bold leading-snug" style={{ color: "var(--hero-heading)" }}>
                      {topic.number}. {topic.label}
                    </p>
                    <p className="mt-3 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                      {topic.body}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
          <FadeIn delay={0.16} className="mt-10 text-center">
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={routes.subscriptionPlans}
                className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
              >
                Explore Subscription Plans
              </Link>
              <span className="hidden sm:inline" style={{ color: "var(--hero-muted)" }}>|</span>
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
                Ask About a Free Trial
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      <section id="app-code" className="relative isolate overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Install the Strong8k App and Configure Your Streaming Connections
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Set up your Strong 8K IPTV subscription on compatible Fire OS and Android devices using the Downloader app. Follow the installation details below to get started.
            </p>
          </FadeIn>
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <ScrollReveal direction="up" delay={0.05} once className="h-full">
              <article className="flex h-full flex-col rounded-2xl border p-6 sm:p-8" style={cardStyle}>
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{ borderColor: "var(--feature-card-border)", color: "var(--hero-accent)" }}
                >
                  <Download className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight sm:text-xl" style={{ color: "var(--hero-heading)" }}>
                  Strong 8K Downloader App Code
                </h3>
                <p className="mt-3 text-5xl font-black tracking-tight text-gradient-brand sm:text-6xl">4330396</p>
                <div className="mt-5 space-y-3 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                  <p>
                    Install Downloader by AFTVnews on your compatible device and enter code 4330396. Before installing, verify the download source with Strong8K support. Contact our team for your subscription login details.
                  </p>
                  <p>
                    Previously used code: 439873. If you have an older installation, contact support for update instructions. For Fire TV devices running Vega OS, confirm the compatible installation method with our team.
                  </p>
                </div>
              </article>
            </ScrollReveal>
            <div className="flex flex-col gap-4">
              <ScrollReveal direction="up" delay={0.1} once className="h-full">
                <article className="flex h-full flex-col justify-center rounded-2xl border p-6 sm:p-7" style={cardStyle}>
                  <h3 className="text-lg font-bold tracking-tight sm:text-xl" style={{ color: "var(--hero-heading)" }}>
                    Choose Your Streaming Connections
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                    Select between 1 and 4 simultaneous connections, depending on how many screens you want to stream on at the same time. Installing the application on additional devices does not increase your subscription&apos;s connection limit.
                  </p>
                  <p className="mt-4 rounded-xl border p-3.5 text-xs leading-[1.65] sm:text-sm" style={{ borderColor: "var(--feature-card-border)", backgroundColor: "rgba(255, 255, 255, 0.02)", color: "var(--hero-muted)" }}>
                    <strong style={{ color: "var(--hero-heading)" }}>Note:</strong> EPG information and catch-up functionality are limited and available only on supported content. Check your preferred channels and replay options during your trial.
                  </p>
                </article>
              </ScrollReveal>
            </div>
          </div>
          <FadeIn delay={0.18} className="mt-8 text-center">
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={routes.subscriptionPlans}
                className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
              >
                Get Your Strong 8K IPTV Subscription
              </Link>
              <Link
                href={enquiryWhatsApp("installation")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-[13px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                }}
              >
                Contact Support for Setup Help
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

const RESELLER_BENEFITS = [
  { title: "Reseller Opportunities", body: "Start offering Strong 8K IPTV subscriptions to your customers." },
  { title: "Subscription Management", body: "Manage customer subscription requirements through the available reseller facilities." },
  { title: "Flexible Business Options", body: "Explore reseller packages and available subscription options." },
  { title: "Customer Growth", body: "Build your own customer base and develop long-term business relationships." },
  { title: "Technical Assistance", body: "Get guidance from our support team regarding panel access and setup." },
  { title: "Business Support", body: "Contact our team for reseller information, pricing, and available opportunities." },
] as const;

export function HomepageResellerSection() {
  return (
    <section id="reseller" className="relative isolate overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--hero-base)" }}>
      <Container className="relative z-10">
        <div className="overflow-hidden rounded-2xl border p-7 sm:p-10 lg:p-12" style={{ borderColor: "var(--feature-card-border)", backgroundColor: "var(--feature-card-bg)", boxShadow: "var(--feature-card-shadow)" }}>
          <FadeIn delay={0.05}>
            <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl" style={{ color: "var(--hero-heading)" }}>
              Become a Strong 8K IPTV Reseller & Start Your Business
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Interested in starting your own IPTV business? The Strong 8K Reseller Panel provides an opportunity to explore IPTV reselling and offer subscription plans to your own customers. With the Strong 8K Panel, you can manage your reseller activities and build your customer base while our team assists you with the necessary information and support.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-8">
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: "var(--hero-heading)" }}>
              Why Choose the Strong 8K Reseller Panel?
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RESELLER_BENEFITS.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border p-5"
                  style={{
                    borderColor: "var(--feature-card-border)",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                  }}
                >
                  <p className="font-bold" style={{ color: "var(--hero-heading)" }}>
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-[1.65]" style={{ color: "var(--hero-muted)" }}>
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.15} className="mt-8 text-center sm:text-left">
            <div className="flex flex-col items-center justify-start gap-3 sm:flex-row">
              <Link
                href={routes.resellerPanel}
                className="bg-gradient-brand inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
              >
                Become a Reseller
              </Link>
              <Link
                href={enquiryWhatsApp("reseller-pricing")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-[13px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-[15px]"
                style={{
                  borderColor: "var(--hero-btn-border)",
                  color: "var(--hero-heading)",
                }}
              >
                Contact Us for Reseller Details
              </Link>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
