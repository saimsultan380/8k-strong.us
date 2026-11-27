"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Tv,
  Film,
  Sparkles,
  Wifi,
  Smartphone,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Check,
  Users,
  Compass,
  Headphones,
  FileText,
  Clock,
  Layers,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp, whatsappUrlWithText } from "@/lib/site";

const cardStyle = {
  backgroundColor: "var(--feature-card-bg)",
  borderColor: "var(--feature-card-border)",
  boxShadow: "var(--feature-card-shadow)",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 4: Free Trial Section                                              */
/* -------------------------------------------------------------------------- */
const TRIAL_CHECKLIST = [
  {
    title: "Device Compatibility",
    desc: "Check the setup process on your compatible streaming device.",
    icon: Smartphone,
  },
  {
    title: "Live TV Channels",
    desc: "Explore the available channels and categories.",
    icon: Tv,
  },
  {
    title: "Movies & TV Shows",
    desc: "Check the available on-demand entertainment.",
    icon: Film,
  },
  {
    title: "Streaming Quality",
    desc: "Test the available HD, Full HD, or UHD options where supported.",
    icon: Sparkles,
  },
  {
    title: "IPTV Player Setup",
    desc: "Check the login and configuration process using a supported application.",
    icon: HelpCircle,
  },
  {
    title: "Playback Experience",
    desc: "See how the available content performs with your internet connection.",
    icon: Wifi,
  },
] as const;

export function ContactFreeTrialSection() {
  return (
    <section
      id="request-free-trial"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="mx-auto max-w-4xl text-center">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Test Before You Subscribe
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Request Your Strong 8K IPTV Free Trial Before Subscribing
            </h2>
            <p
              className="mt-5 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Want to explore Strong 8K before choosing a subscription? Contact our team
              to ask about a free IPTV trial and check whether trial access is available
              for your device.
            </p>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              A trial gives you an opportunity to explore the available live TV
              channels, movies, TV shows, and supported streaming features before
              selecting a longer subscription.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12">
          <FadeIn delay={0.1}>
            <h3
              className="text-center text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--hero-heading)" }}
            >
              What Can You Check During Your IPTV Free Trial?
            </h3>
          </FadeIn>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRIAL_CHECKLIST.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.title}
                  direction="up"
                  delay={0.04 * idx}
                  once
                  className="h-full"
                >
                  <div
                    className="flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:border-[var(--hero-accent)]"
                    style={cardStyle}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: "rgba(232, 197, 71, 0.12)",
                          color: "var(--hero-accent)",
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4
                        className="text-base font-bold"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <p
                      className="mt-3 text-xs leading-[1.7] sm:text-sm"
                      style={{ color: "var(--hero-muted)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <FadeIn delay={0.15}>
            <div
              className="mt-8 rounded-2xl border p-6 text-center sm:p-8"
              style={{
                borderColor: "rgba(232, 197, 71, 0.25)",
                backgroundColor: "rgba(232, 197, 71, 0.04)",
              }}
            >
              <p
                className="text-xs leading-[1.7] sm:text-sm"
                style={{ color: "var(--hero-muted)" }}
              >
                Trial availability, duration, and access conditions may vary. Contact
                our team for the latest information before requesting access.
              </p>
              <h4
                className="mt-4 text-base font-bold sm:text-lg"
                style={{ color: "var(--hero-heading)" }}
              >
                Explore Strong 8K Before Choosing Your Subscription!
              </h4>
              <div className="mt-6 flex justify-center">
                <a
                  href={enquiryWhatsApp("free-trial")}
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
                  Request Your Strong 8K IPTV Free Trial
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 5: Compatible Devices & Installation Guides                        */
/* -------------------------------------------------------------------------- */
const COMPATIBLE_DEVICES = [
  {
    category: "Amazon Firestick & Fire TV",
    examples:
      "Fire TV Stick, Fire TV Stick 4K, Fire TV Cube, and compatible Fire TV models",
  },
  {
    category: "Android TV & Google TV",
    examples:
      "Sony, Philips, TCL, Chromecast with Google TV, and compatible Android TV devices",
  },
  {
    category: "Android Phones & Tablets",
    examples:
      "Samsung Galaxy, Google Pixel, OnePlus, Xiaomi, Oppo, and other compatible Android devices",
  },
  {
    category: "Android TV Boxes",
    examples:
      "NVIDIA Shield, Xiaomi TV Box, and compatible Android streaming boxes",
  },
  {
    category: "Samsung Smart TVs",
    examples: "Supported Samsung Smart TV models",
  },
  {
    category: "LG Smart TVs",
    examples: "Supported LG webOS Smart TV models",
  },
  {
    category: "Other Smart TVs",
    examples:
      "Compatible Hisense, Philips, Sony, TCL, and other Smart TV models",
  },
  {
    category: "iPhone & iPad",
    examples: "Compatible iPhone and iPad models",
  },
  {
    category: "Apple TV",
    examples: "Supported Apple TV devices and IPTV applications",
  },
  {
    category: "Windows Computers",
    examples: "Windows 10, Windows 11, laptops, and desktop computers",
  },
  {
    category: "Mac & MacBook",
    examples: "Compatible macOS devices, iMac, and MacBook",
  },
  {
    category: "Roku Devices",
    examples:
      "Roku Express, Roku Streaming Stick, Roku Ultra, and Roku TV through supported alternatives where available",
  },
  {
    category: "MAG Boxes",
    examples: "Compatible MAG devices where portal access is supported",
  },
] as const;

const GUIDE_TARGETS = [
  { name: "Strong 8K IPTV on Firestick", href: "/installation-guide#firestick" },
  { name: "Strong 8K IPTV on Android TV", href: "/installation-guide#android-tv" },
  {
    name: "Strong 8K IPTV on Android TV Boxes",
    href: "/installation-guide#android-box",
  },
  {
    name: "Strong 8K IPTV on Samsung Smart TVs",
    href: "/installation-guide#samsung-tv",
  },
  { name: "Strong 8K IPTV on LG Smart TVs", href: "/installation-guide#lg-tv" },
  { name: "Strong 8K IPTV on iPhone and iPad", href: "/installation-guide#ios" },
  { name: "Strong 8K IPTV on Apple TV", href: "/installation-guide#apple-tv" },
  { name: "Strong 8K IPTV on Windows", href: "/installation-guide#windows" },
  { name: "Strong 8K IPTV on Mac", href: "/installation-guide#mac" },
  { name: "Strong 8K IPTV on Roku", href: "/installation-guide#roku" },
  { name: "Strong 8K IPTV on MAG Boxes", href: "/installation-guide#mag" },
] as const;

export function ContactDevicesGuidesSection() {
  return (
    <section
      id="compatible-devices"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Device Setup & Compatibility
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong 8K IPTV Compatible Devices & Installation Guides
            </h2>
            <p
              className="mt-4 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Strong 8K can be configured through compatible IPTV players and devices,
              depending on the available applications, software versions, and supported
              login methods.
            </p>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Not sure how to get started? Check the relevant device category below to
              find installation instructions and setup information.
            </p>
          </div>
        </FadeIn>

        {/* 13-row Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border" style={cardStyle}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="border-b text-xs font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-accent)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Device Category
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Compatible Devices & Examples
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y text-xs sm:text-sm"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-heading)",
                }}
              >
                {COMPATIBLE_DEVICES.map((row) => (
                  <tr
                    key={row.category}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-bold">{row.category}</td>
                    <td
                      className="px-6 py-4 leading-[1.7]"
                      style={{ color: "var(--hero-muted)" }}
                    >
                      {row.examples}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Note */}
        <FadeIn delay={0.1}>
          <div
            className="mt-6 rounded-2xl border p-5 text-xs leading-[1.7] sm:text-sm"
            style={{
              borderColor: "var(--feature-card-border)",
              backgroundColor: "rgba(255, 255, 255, 0.01)",
              color: "var(--hero-muted)",
            }}
          >
            <p>
              Device compatibility depends on the operating system, application
              availability, and Strong 8K&apos;s supported login methods. Roku devices
              do not support standard Android IPTV APK installations, and MAG portal
              access should be confirmed before configuration.
            </p>
          </div>
        </FadeIn>

        {/* Need Help Installing */}
        <div
          className="mt-12 rounded-2xl border p-6 sm:p-8 lg:p-10"
          style={cardStyle}
        >
          <FadeIn delay={0.1}>
            <h3
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Need Help Installing Strong 8K IPTV?
            </h3>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Our installation guides explain how to configure Strong 8K on compatible
              devices using supported IPTV applications.
            </p>
            <p
              className="mt-2 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--hero-accent)" }}
            >
              You can explore instructions for:
            </p>
          </FadeIn>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDE_TARGETS.map((guide) => (
              <Link
                key={guide.name}
                href={routes.installationGuide}
                className="group flex items-center justify-between rounded-xl border p-3.5 text-xs font-medium transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-sm"
                style={{
                  borderColor: "var(--feature-card-border)",
                  backgroundColor: "rgba(255, 255, 255, 0.01)",
                  color: "var(--hero-heading)",
                }}
              >
                <span>{guide.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" style={{ color: "var(--hero-accent)" }} />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href={routes.installationGuide}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{
                background: "var(--hero-cta-primary-bg)",
                boxShadow: "var(--hero-cta-primary-shadow)",
                color: "var(--hero-cta-primary-fg)",
              }}
            >
              View the Complete Strong 8K IPTV Installation Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 6: Technical Help Centre                                           */
/* -------------------------------------------------------------------------- */
const TECH_PROBLEMS = [
  {
    problem: "Strong 8K IPTV Buffering",
    tip: "Check your internet connection, restart your router, and close unnecessary background applications.",
  },
  {
    problem: "Channels Not Loading",
    tip: "Refresh your playlist and check whether the issue affects one channel or the entire service.",
  },
  {
    problem: "Incorrect Login Details",
    tip: "Verify your username, password, and server address against the details provided.",
  },
  {
    problem: "IPTV App Not Working",
    tip: "Restart the application and check whether an update is available.",
  },
  {
    problem: "Missing Channels",
    tip: "Refresh your channel list and check whether the selected channel is currently available.",
  },
  {
    problem: "EPG Not Updating",
    tip: "Refresh the programme guide and check your device's time-zone settings.",
  },
  {
    problem: "Movies or TV Shows Not Playing",
    tip: "Try another available title and check your internet connection and IPTV player.",
  },
  {
    problem: "Connection Errors",
    tip: "Restart your device and check your network connection and account status.",
  },
] as const;

export function ContactTechHelpSection() {
  return (
    <section
      id="technical-help"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Troubleshooting & Support
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong 8K IPTV Technical Help Centre
            </h2>
            <h3
              className="mt-4 text-lg font-bold sm:text-xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Experiencing an IPTV Streaming or Setup Problem?
            </h3>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Some IPTV issues can be resolved by checking your internet connection,
              refreshing your playlist, or restarting your IPTV player. Before contacting
              support, review these common problems and their possible solutions.
            </p>
          </div>
        </FadeIn>

        {/* 8-row Troubleshooting Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border" style={cardStyle}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="border-b text-xs font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-accent)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Common IPTV Problem
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Quick Troubleshooting Tip
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y text-xs sm:text-sm"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-heading)",
                }}
              >
                {TECH_PROBLEMS.map((row) => (
                  <tr
                    key={row.problem}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-bold">{row.problem}</td>
                    <td
                      className="px-6 py-4 leading-[1.7]"
                      style={{ color: "var(--hero-muted)" }}
                    >
                      {row.tip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Still Having Trouble Card */}
        <FadeIn delay={0.1}>
          <div
            className="mt-10 rounded-2xl border p-6 sm:p-8"
            style={{
              borderColor: "rgba(232, 197, 71, 0.25)",
              backgroundColor: "rgba(232, 197, 71, 0.04)",
            }}
          >
            <h3
              className="text-lg font-bold sm:text-xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Still Having Trouble With Strong 8K?
            </h3>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              If these quick checks don&apos;t resolve the issue, contact our support
              team. Include your device model, IPTV player, the error message, and a
              short description of what happens when you try to stream.
            </p>
            <p
              className="mt-2 text-xs leading-[1.7] sm:text-sm"
              style={{ color: "var(--hero-muted)" }}
            >
              This information can help us direct you towards the appropriate
              troubleshooting steps.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={whatsappUrlWithText(
                  "Hello Strong 8K Support, I am experiencing a technical issue with my IPTV streaming. Here are my details:\nDevice:\nPlayer:\nError Message:\nDescription:"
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
                Get Strong 8K Technical Support
              </a>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 7: Information Preparation Table & Privacy Notice                  */
/* -------------------------------------------------------------------------- */
const INFO_PREPARATION = [
  {
    type: "Subscription Questions",
    info: "Preferred subscription duration and the information you need about available plans",
  },
  {
    type: "Installation Help",
    info: "Device brand, model, operating system, and IPTV player",
  },
  {
    type: "Login Problems",
    info: "Order reference, application name, and the error message displayed",
  },
  {
    type: "Buffering Issues",
    info: "Device, IPTV player, internet connection type, and when the problem occurs",
  },
  {
    type: "Missing Content",
    info: "Exact channel, movie, or TV show name",
  },
  {
    type: "Free Trial Request",
    info: "Device model and preferred IPTV player",
  },
  {
    type: "Reseller Enquiry",
    info: "Preferred credit package and your reseller requirements",
  },
] as const;

export function ContactInfoPreparationSection() {
  return (
    <section
      id="what-information-to-include"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Before You Contact Us
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              What Information Should You Include When Contacting Strong 8K?
            </h2>
            <p
              className="mt-4 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Providing the right details helps our team understand your question and
              guide you more effectively.
            </p>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Before sending your enquiry, prepare the information relevant to your
              issue.
            </p>
          </div>
        </FadeIn>

        {/* 7-row Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border" style={cardStyle}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="border-b text-xs font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-accent)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Enquiry Type
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Useful Information to Provide
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y text-xs sm:text-sm"
                style={{
                  borderColor: "var(--feature-card-border)",
                  color: "var(--hero-heading)",
                }}
              >
                {INFO_PREPARATION.map((row) => (
                  <tr
                    key={row.type}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-bold">{row.type}</td>
                    <td
                      className="px-6 py-4 leading-[1.7]"
                      style={{ color: "var(--hero-muted)" }}
                    >
                      {row.info}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Privacy & Security Note */}
        <FadeIn delay={0.1}>
          <div
            className="mt-6 flex items-start gap-3 rounded-2xl border p-5 text-xs leading-[1.7] sm:text-sm"
            style={{
              borderColor: "rgba(232, 197, 71, 0.3)",
              backgroundColor: "rgba(232, 197, 71, 0.03)",
              color: "var(--hero-muted)",
            }}
          >
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--hero-accent)" }} />
            <p>
              For account-related issues, provide your order reference where necessary.
              Never share your password, payment card number, security code, or private
              playlist URL through public messages.
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 8: Subscription Plans & Pricing Information                        */
/* -------------------------------------------------------------------------- */
const PRICING_SUMMARY = [
  { duration: "1 Month", price: "$13.24" },
  { duration: "3 Months", price: "$23.82" },
  { duration: "6 Months", price: "$33.10" },
  { duration: "12 Months", price: "$55.62" },
] as const;

const PLAN_QUESTIONS = [
  "Available Strong 8K IPTV subscription plans",
  "Subscription activation and account details",
  "Available simultaneous connection options",
  "Supported devices and IPTV players",
  "Streaming quality and available content",
  "Trial availability before purchasing",
  "Subscription renewal and account questions",
] as const;

export function ContactPricingSection() {
  return (
    <section
      id="subscription-pricing-info"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Subscription Plans & Pricing
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Contact Strong 8K for Subscription Plans & Pricing Information
            </h2>
            <p
              className="mt-4 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Choosing the right IPTV subscription depends on your preferred duration,
              viewing requirements, and device setup.
            </p>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Strong 8K offers different subscription durations so customers can choose
              an option that suits their needs.
            </p>
          </div>
        </FadeIn>

        {/* 4-row Pricing Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border max-w-xl" style={cardStyle}>
          <table className="w-full text-left text-sm">
            <thead
              className="border-b text-xs font-semibold uppercase tracking-wider"
              style={{
                borderColor: "var(--feature-card-border)",
                color: "var(--hero-accent)",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <tr>
                <th scope="col" className="px-6 py-4">
                  Subscription Duration
                </th>
                <th scope="col" className="px-6 py-4">
                  Price
                </th>
              </tr>
            </thead>
            <tbody
              className="divide-y text-xs sm:text-sm"
              style={{
                borderColor: "var(--feature-card-border)",
                color: "var(--hero-heading)",
              }}
            >
              {PRICING_SUMMARY.map((row) => (
                <tr
                  key={row.duration}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4 font-bold">{row.duration}</td>
                  <td
                    className="px-6 py-4 text-base font-bold"
                    style={{ color: "var(--hero-accent)" }}
                  >
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Questions block */}
        <div className="mt-12 rounded-2xl border p-6 sm:p-8" style={cardStyle}>
          <FadeIn delay={0.1}>
            <h3
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Have Questions About Our IPTV Subscription Plans?
            </h3>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Contact our team if you need information about:
            </p>
          </FadeIn>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {PLAN_QUESTIONS.map((q) => (
              <div key={q} className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--hero-accent)" }} />
                <span className="text-xs sm:text-sm" style={{ color: "var(--hero-heading)" }}>
                  {q}
                </span>
              </div>
            ))}
          </div>

          <p
            className="mt-6 text-xs leading-[1.7] sm:text-sm"
            style={{ color: "var(--hero-muted)" }}
          >
            Our team can help you understand the available options before you choose
            your preferred subscription duration.
          </p>

          <div className="mt-6">
            <Link
              href={routes.subscriptionPlans}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-110 sm:text-[15px]"
              style={{
                background: "var(--hero-cta-primary-bg)",
                boxShadow: "var(--hero-cta-primary-shadow)",
                color: "var(--hero-cta-primary-fg)",
              }}
            >
              Explore Strong 8K IPTV Subscription Plans
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 9: Reseller Panel & Business Enquiries                             */
/* -------------------------------------------------------------------------- */
const RESELLER_TOPICS = [
  {
    title: "Strong 8K Reseller Panel",
    desc: "Learn about reseller access and available management tools.",
  },
  {
    title: "120-Credit Starter Package",
    desc: "Ask about the minimum opening credit requirement.",
  },
  {
    title: "240-Credit Package",
    desc: "Explore the available option for a growing customer base.",
  },
  {
    title: "360-Credit Package",
    desc: "Ask about higher-credit reseller options.",
  },
  {
    title: "Customer Management",
    desc: "Learn about available account creation and renewal features.",
  },
  {
    title: "Credit Management",
    desc: "Understand credit deductions, balance tracking, and usage conditions.",
  },
  {
    title: "White-Label Options",
    desc: "Ask about personal domains, branded panel URLs, and available configurations.",
  },
  {
    title: "Reseller Activation",
    desc: "Find out about the activation process, payment, and account requirements.",
  },
] as const;

export function ContactResellerSection() {
  return (
    <section
      id="reseller-business-enquiries"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Wholesale & Partners
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong 8K IPTV Reseller Panel & Business Enquiries
            </h2>
            <p
              className="mt-4 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Interested in starting an IPTV reseller business? Strong 8K also provides
              reseller-related options for people who want to manage customer
              subscriptions through a dedicated panel.
            </p>
            <p
              className="mt-3 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Whether you&apos;re a new reseller or already managing an IPTV customer
              base, contact our team to learn about the available credit packages and
              reseller requirements.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10">
          <FadeIn delay={0.1}>
            <h3
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--hero-heading)" }}
            >
              What Can You Ask About?
            </h3>
          </FadeIn>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESELLER_TOPICS.map((topic, i) => (
              <ScrollReveal
                key={topic.title}
                direction="up"
                delay={0.03 * i}
                once
                className="h-full"
              >
                <div
                  className="flex h-full flex-col rounded-2xl border p-5"
                  style={cardStyle}
                >
                  <h4
                    className="text-sm font-bold sm:text-base"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {topic.title}
                  </h4>
                  <p
                    className="mt-2 text-xs leading-[1.7] sm:text-sm"
                    style={{ color: "var(--hero-muted)" }}
                  >
                    {topic.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <FadeIn delay={0.15}>
            <div
              className="mt-8 rounded-2xl border p-6 text-xs leading-[1.7] sm:text-sm"
              style={{
                borderColor: "rgba(232, 197, 71, 0.25)",
                backgroundColor: "rgba(232, 197, 71, 0.04)",
                color: "var(--hero-muted)",
              }}
            >
              <p>
                Package pricing, credit deductions, and additional reseller arrangements
                should be confirmed with our team before purchasing.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href={routes.resellerPanel}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                  style={{
                    background: "var(--hero-cta-primary-bg)",
                    boxShadow: "var(--hero-cta-primary-shadow)",
                    color: "var(--hero-cta-primary-fg)",
                  }}
                >
                  Explore the Strong 8K Reseller Panel
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={enquiryWhatsApp("reseller")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:bg-white/[0.04] sm:text-[15px]"
                  style={{
                    borderColor: "var(--hero-cta-secondary-border)",
                    color: "var(--hero-cta-secondary-fg)",
                    backgroundColor: "var(--hero-cta-secondary-bg)",
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Contact Reseller Support
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 10: Support Process & Why Contact Strong 8K Support                */
/* -------------------------------------------------------------------------- */
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send Your Enquiry",
    desc: "Contact us with your question about subscriptions, installation, account access, technical problems, or reseller options.",
  },
  {
    step: "02",
    title: "Share the Relevant Details",
    desc: "Provide your device model, IPTV player, order reference, or error message where applicable.",
  },
  {
    step: "03",
    title: "Let Our Team Review Your Question",
    desc: "Our team can review your enquiry and identify the relevant information or troubleshooting guidance.",
  },
  {
    step: "04",
    title: "Receive Guidance",
    desc: "Get assistance with the appropriate subscription information, installation instructions, account questions, or next steps.",
  },
  {
    step: "05",
    title: "Follow the Recommended Steps",
    desc: "Use the information provided to complete your setup or address the issue. If the problem continues, share any new error details with support.",
  },
] as const;

const WHY_CONTACT_REASONS = [
  {
    title: "Subscription Guidance",
    desc: "Get information about available plans, durations, and subscription requirements.",
    icon: Compass,
  },
  {
    title: "Device Setup Assistance",
    desc: "Find relevant installation instructions for your compatible streaming device.",
    icon: Smartphone,
  },
  {
    title: "Technical Troubleshooting",
    desc: "Get guidance for login errors, buffering, playback problems, and other common issues.",
    icon: Headphones,
  },
  {
    title: "Free Trial Information",
    desc: "Ask about trial availability and the requirements for testing the service.",
    icon: Sparkles,
  },
  {
    title: "Reseller Enquiries",
    desc: "Discuss available credit packages, reseller panel access, and activation requirements.",
    icon: Users,
  },
  {
    title: "Account Assistance",
    desc: "Get help understanding your account, subscription status, and renewal information.",
    icon: FileText,
  },
] as const;

export function ContactProcessWhySection() {
  return (
    <section
      id="support-process"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        {/* Support Process */}
        <FadeIn delay={0.05}>
          <div className="max-w-3xl">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              How It Works
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              What Happens After You Contact Strong 8K?
            </h2>
            <p
              className="mt-4 text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              We aim to make the support process straightforward. Once you submit your
              enquiry, our team can review the information and guide you towards the
              relevant next step.
            </p>
            <h3
              className="mt-6 text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Our Simple Support Process
            </h3>
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <ScrollReveal
              key={step.step}
              direction="up"
              delay={0.04 * i}
              once
              className="h-full"
            >
              <div
                className="flex h-full flex-col rounded-2xl border p-5"
                style={cardStyle}
              >
                <span
                  className="text-2xl font-black"
                  style={{ color: "var(--hero-accent)" }}
                >
                  {step.step}.
                </span>
                <h4
                  className="mt-2 text-sm font-bold sm:text-base"
                  style={{ color: "var(--hero-heading)" }}
                >
                  {step.title}
                </h4>
                <p
                  className="mt-2 text-xs leading-[1.7] sm:text-sm"
                  style={{ color: "var(--hero-muted)" }}
                >
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Why Contact Section */}
        <div className="mt-20">
          <FadeIn delay={0.1}>
            <div className="max-w-3xl">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.22em]"
                style={{ color: "var(--hero-accent)" }}
              >
                Our Commitment
              </span>
              <h2
                className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
                style={{ color: "var(--hero-heading)" }}
              >
                Why Contact Strong 8K IPTV Support?
              </h2>
              <p
                className="mt-4 text-sm leading-[1.8] sm:text-base"
                style={{ color: "var(--hero-muted)" }}
              >
                Getting the right information before subscribing or making changes to
                your setup can save time and help you avoid unnecessary installation
                problems.
              </p>
              <p
                className="mt-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--hero-accent)" }}
              >
                Here are some reasons to contact our team:
              </p>
            </div>
          </FadeIn>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CONTACT_REASONS.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <ScrollReveal
                  key={reason.title}
                  direction="up"
                  delay={0.04 * idx}
                  once
                  className="h-full"
                >
                  <div
                    className="flex h-full flex-col rounded-2xl border p-6"
                    style={cardStyle}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: "rgba(232, 197, 71, 0.12)",
                          color: "var(--hero-accent)",
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4
                        className="text-base font-bold"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {reason.title}
                      </h4>
                    </div>
                    <p
                      className="mt-3 text-xs leading-[1.7] sm:text-sm"
                      style={{ color: "var(--hero-muted)" }}
                    >
                      {reason.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <FadeIn delay={0.15}>
            <p
              className="mt-8 text-center text-sm leading-[1.8] sm:text-base"
              style={{ color: "var(--hero-muted)" }}
            >
              Our goal is to help you find the correct information and make your Strong
              8K IPTV experience easier to manage.
            </p>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 12: Feedback or Suggestions                                        */
/* -------------------------------------------------------------------------- */
const FEEDBACK_AREAS = [
  "IPTV installation guides",
  "Device compatibility information",
  "Channel and content availability",
  "Subscription information",
  "Customer support resources",
  "General website suggestions",
] as const;

export function ContactFeedbackSection() {
  return (
    <section
      id="feedback"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        <div
          className="rounded-2xl border p-6 sm:p-10 lg:p-12"
          style={cardStyle}
        >
          <FadeIn delay={0.05}>
            <div className="max-w-3xl">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.22em]"
                style={{ color: "var(--hero-accent)" }}
              >
                Help Us Improve
              </span>
              <h2
                className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-[36px]"
                style={{ color: "var(--hero-heading)" }}
              >
                Have Feedback or Suggestions for Strong 8K?
              </h2>
              <p
                className="mt-4 text-sm leading-[1.8] sm:text-base"
                style={{ color: "var(--hero-muted)" }}
              >
                Your feedback can help us understand what customers need from our IPTV
                service, installation guides, and support resources.
              </p>
              <p
                className="mt-3 text-sm leading-[1.8] sm:text-base"
                style={{ color: "var(--hero-muted)" }}
              >
                Have a suggestion about device compatibility, a question about a
                channel, or an idea for improving our setup instructions? Share it with
                our team.
              </p>
              <p
                className="mt-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--hero-accent)" }}
              >
                We welcome feedback about:
              </p>
            </div>
          </FadeIn>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEEDBACK_AREAS.map((area) => (
              <div key={area} className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--hero-accent)" }} />
                <span className="text-xs sm:text-sm" style={{ color: "var(--hero-heading)" }}>
                  {area}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={whatsappUrlWithText(
                "Hello Strong 8K Support, I would like to share feedback or suggestions regarding:"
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
              Share Your Feedback With Strong 8K
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
