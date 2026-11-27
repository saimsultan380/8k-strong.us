"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { routes } from "@/lib/routes";
import { enquiryWhatsApp } from "@/lib/site";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FaqAccordionSection, type FaqItem } from "@/components/sections/faq-section";

const cardStyle = {
  backgroundColor: "var(--feature-card-bg)",
  borderColor: "var(--feature-card-border)",
  boxShadow: "var(--feature-card-shadow)",
} as const;

const buttonClass =
  "inline-flex items-center justify-center rounded-xl bg-gradient-brand px-6 py-3.5 text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110 sm:text-[15px]";

const WHY_CHOOSE_ITEMS = [
  {
    title: "Flexible Strong 8K IPTV Subscription Plans",
    description:
      "Choose from 1, 3, 6, or 12-month plans to find an option that suits your entertainment needs and budget.",
  },
  {
    title: "Fast & Simple Activation",
    description:
      "Receive your subscription details after your order is confirmed and get ready to set up your IPTV service.",
  },
  {
    title: "Wide Device Compatibility",
    description:
      "Access Strong 8K IPTV on supported Fire TV devices, Android devices, Smart TVs, smartphones, tablets, and more.",
  },
  {
    title: "HD, Full HD & UHD Streaming Options",
    description:
      "Enjoy available channels and on-demand content in HD, Full HD, or UHD quality where supported.",
  },
  {
    title: "Easy Setup & Installation",
    description:
      "Follow straightforward setup instructions for compatible devices and supported IPTV player applications.",
  },
  {
    title: "24/7 Customer Support",
    description:
      "Get assistance with installation, account access, device compatibility, and common streaming issues whenever you need help.",
  },
] as const;

const WHAT_YOU_GET_ITEMS = [
  {
    title: "Quick IPTV Activation",
    description:
      "Receive your Strong8K subscription details after your order is confirmed and get ready to set up your service.",
  },
  {
    title: "Wide Device Compatibility",
    description:
      "Use Strong 8K IPTV on supported Fire TV devices, Android devices, Smart TVs, smartphones, tablets, and other compatible platforms.",
  },
  {
    title: "Easy IPTV App Setup",
    description:
      "Add your subscription details to a supported IPTV player and access available live TV channels, movies, and TV shows.",
  },
  {
    title: "Flexible Login Options",
    description:
      "Set up your service using the supported login method provided with your subscription, such as Xtream Codes or an M3U playlist, where available.",
  },
  {
    title: "Helpful Customer Support",
    description:
      "Get assistance with subscription access, device compatibility, installation, and common streaming issues.",
  },
  {
    title: "Step-by-Step Installation Guidance",
    description:
      "Follow clear IPTV installation instructions to configure your subscription on a compatible device and player.",
  },
] as const;

const COMPATIBLE_DEVICES = [
  {
    device: "Amazon Fire TV Stick / Fire TV Cube",
    players: "TiviMate, IPTV Smarters Pro, XCIPTV",
  },
  {
    device: "Android TV / Android TV Boxes",
    players: "TiviMate, IPTV Smarters Pro, XCIPTV, OTT Navigator",
  },
  {
    device: "Android Phones & Tablets",
    players: "IPTV Smarters Pro, XCIPTV, Televizo",
  },
  {
    device: "Samsung Smart TVs",
    players: "Smart IPTV, IBO Player Pro, SmartOne IPTV",
  },
  {
    device: "LG Smart TVs",
    players: "Smart IPTV, IBO Player Pro, SmartOne IPTV",
  },
  {
    device: "Apple TV",
    players: "IPTVX, iPlayTV, Smarters Player Lite",
  },
  {
    device: "iPhone & iPad",
    players: "Smarters Player Lite, GSE Smart IPTV, IPTVX",
  },
  {
    device: "Windows PC & Laptops",
    players: "VLC Media Player, IPTV Smarters Pro, Kodi",
  },
  {
    device: "MacBook & macOS",
    players: "VLC Media Player, IPTVX, Kodi",
  },
  {
    device: "Google Chromecast with Google TV",
    players: "TiviMate, IPTV Smarters Pro, XCIPTV",
  },
  {
    device: "NVIDIA Shield TV",
    players: "TiviMate, IPTV Smarters Pro, OTT Navigator",
  },
  {
    device: "Infomir MAG STB Boxes",
    players: "Built-in MAG Portal / Stalker Middleware",
  },
  {
    device: "Roku Devices & Roku TVs",
    players: "Screen Mirroring or a compatible external streaming device",
  },
] as const;

const GET_STARTED_STEPS = [
  {
    step: "STEP 01",
    title: "Choose Your IPTV Plan",
    description: "Select a 1, 3, 6, or 12-month Strong 8K subscription.",
  },
  {
    step: "STEP 02",
    title: "Complete Your Order",
    description:
      "Confirm your order and receive your subscription details after payment confirmation.",
  },
  {
    step: "STEP 03",
    title: "Install a Compatible IPTV Player",
    description:
      "Set up a supported IPTV app on your Firestick, Smart TV, Android, or other compatible device.",
  },
  {
    step: "STEP 04",
    title: "Enter Your Login Details & Stream",
    description:
      "Add your subscription details to the IPTV player and start exploring available content.",
  },
] as const;

const RENEWAL_POINTS = [
  {
    title: "Confirm Your Plan",
    description:
      "Tell us if you want to keep your current subscription duration and connection allowance.",
  },
  {
    title: "Check Renewal Pricing",
    description:
      "We will confirm the available plan and price before you make payment.",
  },
  {
    title: "Update Your Device",
    description:
      "If you are switching devices, share your old and new device models and preferred IPTV player.",
  },
  {
    title: "Restore Your Access",
    description:
      "Follow the setup instructions provided by our team to update your login details, playlist, or device connection where required.",
  },
] as const;

const PRICING_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "1. How Much Does a Strong 8K IPTV Subscription Cost?",
    a: (
      <div className="space-y-2">
        <p>Strong 8K IPTV offers four flexible subscription plans to suit different viewing needs:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>1-Month Plan: $13.24</li>
          <li>3-Month Plan: $23.82</li>
          <li>6-Month Plan: $33.10</li>
          <li>12-Month Plan: $55.62</li>
        </ul>
        <p>Choose your preferred duration and contact the team to complete your subscription.</p>
      </div>
    ),
  },
  {
    id: "faq-2",
    q: "2. Which Strong 8K IPTV Subscription Plan Should I Choose?",
    a: "It depends on how long you want to use the service. The 1-month plan is suitable for short-term use, while the 3-month and 6-month options offer longer access. The 12-month plan is ideal if you prefer a longer subscription without frequent renewals.",
  },
  {
    id: "faq-3",
    q: "3. Do All Strong 8K IPTV Plans Include the Same Channels and Content?",
    a: "Yes. All subscription durations provide access to the same available content catalog, including live TV channels, movies, and TV shows. The main difference between the plans is their validity period.",
  },
  {
    id: "faq-4",
    q: "4. Does Strong 8K IPTV Offer a Free Trial Before Purchase?",
    a: "You can contact the Strong 8K support team to ask about a free trial before choosing a paid plan. The team can confirm trial availability and explain how to test the service on your compatible device.",
  },
  {
    id: "faq-5",
    q: "5. How Can I Buy a Strong 8K IPTV Subscription?",
    a: (
      <div className="space-y-2">
        <p>Getting your subscription is simple:</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Select your preferred subscription duration.</li>
          <li>Contact the Strong 8K team to place your order.</li>
          <li>Complete the payment using an available payment method.</li>
          <li>Receive your subscription details after order confirmation.</li>
          <li>Set up your account using a compatible IPTV player.</li>
        </ol>
      </div>
    ),
  },
  {
    id: "faq-6",
    q: "6. How Quickly Will I Receive My IPTV Subscription Details?",
    a: "Your account details are provided after your order and payment have been confirmed. Follow the setup instructions supplied by the team to activate your Strong 8K IPTV subscription.",
  },
  {
    id: "faq-7",
    q: "7. How Many Connections Are Included in a Strong 8K IPTV Plan?",
    a: "The standard Strong 8K IPTV subscription includes one active connection. Additional options for 2, 3, or 4 simultaneous connections may be available. Contact support to confirm the applicable price and availability before ordering.",
  },
  {
    id: "faq-8",
    q: "8. Can I Use My Strong 8K Subscription on Multiple Devices?",
    a: "You can install a compatible IPTV player on supported devices, but the number of simultaneous streams depends on your subscription's connection allowance. Installing the service on multiple devices does not automatically increase the number of active connections.",
  },
  {
    id: "faq-9",
    q: "9. Which Devices Can I Use With a Strong 8K IPTV Subscription?",
    a: "Strong 8K IPTV supports compatible Fire TV devices, Android TV, Android smartphones, tablets, and selected Smart TVs. Device and application compatibility can vary, so confirm your device model with support before purchasing.",
  },
  {
    id: "faq-10",
    q: "10. Can I Renew My Strong 8K IPTV Plan After It Expires?",
    a: "Yes. Contact the support team with your existing account or order reference to check available renewal options. You can ask about renewing for 1, 3, 6, or 12 months and confirm the price before payment.",
  },
  {
    id: "faq-11",
    q: "11. What Streaming Quality Is Available With Strong 8K IPTV?",
    a: "Depending on the content source and device, available streams may support HD, Full HD, or UHD quality. Actual picture quality also depends on your internet connection and compatible IPTV player. Not every stream is available in native 8K.",
  },
  {
    id: "faq-12",
    q: "12. What Payment Methods Can I Use to Purchase Strong 8K IPTV?",
    a: "Contact the Strong 8K team to confirm the currently accepted payment methods and complete your order. Available payment options and instructions can be provided before you make a payment.",
  },
  {
    id: "faq-13",
    q: "13. Can I Change My Strong 8K IPTV Subscription Plan?",
    a: "If you want to change your subscription duration or connection allowance, contact customer support with your existing account details. The team can explain the available options and any applicable price differences.",
  },
  {
    id: "faq-14",
    q: "14. How Can I Get Help With My Strong 8K IPTV Subscription?",
    a: "You can contact the Strong 8K support team for assistance with purchasing a plan, receiving account details, installation, device compatibility, renewal, and common streaming issues.",
  },
];

export function PricingDetails() {
  return (
    <>
      {/* Why Choose Strong 8K IPTV? */}
      <section
        id="why-choose"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Why Choose Strong 8K IPTV?
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Enjoy a premium IPTV streaming experience with flexible subscription
              plans, a wide range of entertainment, easy setup, and customer
              support whenever you need it. Strong8K makes it simple to enjoy
              live TV, movies, and shows on compatible devices.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                direction="up"
                delay={0.04 * index}
                once
                className="h-full"
              >
                <article
                  className="flex h-full flex-col rounded-2xl border p-6 sm:p-7"
                  style={cardStyle}
                >
                  <h3
                    className="text-lg font-bold leading-snug"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-[1.75]"
                    style={{ color: "var(--hero-muted)" }}
                  >
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* What You Get With Your Strong 8K IPTV Subscription */}
      <section
        id="what-you-get"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              What You Get With Your Strong 8K IPTV Subscription
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Get a convenient streaming experience with your Strong 8K IPTV
              subscription. From simple activation to compatible IPTV players and
              setup assistance, everything is designed to help you get started
              with ease.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_YOU_GET_ITEMS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                direction="up"
                delay={0.04 * index}
                once
                className="h-full"
              >
                <article
                  className="flex h-full flex-col rounded-2xl border p-6 sm:p-7"
                  style={cardStyle}
                >
                  <h3
                    className="text-lg font-bold leading-snug"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-[1.75]"
                    style={{ color: "var(--hero-muted)" }}
                  >
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <FadeIn delay={0.16} className="mt-10">
            <div
              className="rounded-2xl border p-6 sm:p-8"
              style={{
                backgroundColor: "var(--feature-card-bg)",
                borderColor: "var(--feature-card-border)",
              }}
            >
              <h3
                className="text-xl font-bold tracking-tight"
                style={{ color: "var(--hero-heading)" }}
              >
                Need Help Getting Started?
              </h3>
              <p
                className="mt-3 max-w-2xl text-sm leading-[1.8] sm:text-[15px]"
                style={{ color: "var(--hero-muted)" }}
              >
                Contact the Strong 8K support team for assistance with your
                subscription, device setup, or IPTV installation.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={enquiryWhatsApp("installation")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass}
                  style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
                >
                  Contact Strong 8K Support
                </Link>
                <Link
                  href={routes.installationGuide}
                  className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-[13px] font-bold transition-all duration-200 hover:border-[var(--hero-accent)] sm:text-[15px]"
                  style={{
                    borderColor: "var(--hero-btn-border)",
                    color: "var(--hero-heading)",
                  }}
                >
                  View Installation Guide
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Compatible Devices & Recommended Players */}
      <section
        id="compatible-devices"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong 8K IPTV Compatible Devices & Recommended Players
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Enjoy Strong 8K IPTV on a range of compatible devices, including
              Fire TV Stick, Android TV, Smart TVs, smartphones, tablets, and
              computers. Simply choose a supported IPTV player for your device,
              enter your subscription details, and start exploring available live
              TV channels, movies, and TV shows. Check the recommended devices
              and IPTV apps below to find the right setup for your streaming
              needs.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <h3
              className="mb-4 text-lg font-bold tracking-tight sm:text-xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Supported Devices & IPTV Players
            </h3>
            <div
              className="overflow-x-auto rounded-2xl border"
              style={{ borderColor: "var(--feature-card-border)" }}
            >
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th
                      className="px-5 py-4 font-bold"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Compatible Device
                    </th>
                    <th
                      className="px-5 py-4 font-bold"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Recommended IPTV Players
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPATIBLE_DEVICES.map((item) => (
                    <tr
                      key={item.device}
                      style={{ borderBottom: "1px solid var(--feature-card-border)" }}
                    >
                      <td
                        className="px-5 py-3.5 font-semibold"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {item.device}
                      </td>
                      <td
                        className="px-5 py-3.5"
                        style={{ color: "var(--hero-muted)" }}
                      >
                        {item.players}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-8">
            <Link
              href={routes.installationGuide}
              className={buttonClass}
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              View Strong8K Installation Guide
            </Link>
          </FadeIn>
        </Container>
      </section>

      {/* How to Get Started with Strong 8K IPTV */}
      <section
        id="how-to-get-started"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              How to Get Started with Strong 8K IPTV
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Follow these four simple steps to activate your Strong 8K
              subscription and start streaming on a compatible device.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GET_STARTED_STEPS.map((item, index) => (
              <ScrollReveal
                key={item.step}
                direction="up"
                delay={0.05 * index}
                once
                className="h-full"
              >
                <div
                  className="flex h-full flex-col rounded-2xl border p-6"
                  style={cardStyle}
                >
                  <span
                    className="inline-block w-fit rounded-lg px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-black"
                    style={{ background: "var(--grad-brand)" }}
                  >
                    {item.step}
                  </span>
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

          <FadeIn delay={0.16} className="mt-10 text-center sm:text-left">
            <a
              href="#pricing"
              className={buttonClass}
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              Get Your 8K Strong Subscription
            </a>
          </FadeIn>
        </Container>
      </section>

      {/* Renew Your Strong 8K IPTV Subscription */}
      <section
        id="renewal"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <div
            className="overflow-hidden rounded-2xl border p-7 sm:p-10 lg:p-12"
            style={{
              borderColor: "var(--feature-card-border)",
              backgroundColor: "var(--feature-card-bg)",
              boxShadow: "var(--feature-card-shadow)",
            }}
          >
            <FadeIn delay={0.05}>
              <h2
                className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                style={{ color: "var(--hero-heading)" }}
              >
                Renew Your Strong 8K IPTV Subscription
              </h2>
              <p
                className="mt-4 max-w-3xl text-sm leading-[1.75] sm:text-[15px]"
                style={{ color: "var(--hero-muted)" }}
              >
                Has your Strong 8K IPTV subscription expired? Contact our support
                team with your existing account or order reference to check the
                available renewal options.
              </p>
            </FadeIn>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {RENEWAL_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border p-5"
                  style={{
                    borderColor: "var(--feature-card-border)",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                  }}
                >
                  <p
                    className="font-bold"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {point.title}:
                  </p>
                  <p
                    className="mt-2 text-sm leading-[1.65]"
                    style={{ color: "var(--hero-muted)" }}
                  >
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <FadeIn delay={0.16} className="mt-8">
              <p
                className="text-sm font-semibold sm:text-[15px]"
                style={{ color: "var(--hero-heading)" }}
              >
                Contact Strong8K support to check your renewal options and get
                back to streaming.
              </p>
              <div className="mt-5">
                <Link
                  href={enquiryWhatsApp("renewal")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass}
                  style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
                >
                  Ask About Subscription Renewal
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <FaqAccordionSection
        faqs={PRICING_FAQS}
        defaultOpenId="faq-1"
        eyebrow="FAQ"
        description=""
        title="Frequently Asked Questions"
      />
    </>
  );
}
