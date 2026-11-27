"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { FaqAccordionSection, type FaqItem } from "@/components/sections/faq-section";

const ISSUES = [
  {
    id: "login",
    title: "Account Login Details Rejected",
    body: "Check your username, password, server address, playlist URL, and subscription expiry.",
  },
  {
    id: "channels-loading",
    title: "IPTV Channels or Playlist Not Loading",
    body: "Check your internet connection, restart the IPTV player, and refresh your playlist.",
  },
  {
    id: "single-channel",
    title: "One Channel or Movie Not Playing",
    body: "Try another channel or title and report the affected content to support.",
  },
  {
    id: "playback-stops",
    title: "Playback Stops on Another Device",
    body: "Check your subscription's simultaneous connection limit and close unused active streams.",
  },
  {
    id: "epg-issues",
    title: "EPG Not Updating or Showing Incorrect Times",
    body: "Refresh the program guide and check your device's time-zone and daylight-saving settings.",
  },
  {
    id: "catchup-unavailable",
    title: "Catch-Up TV Not Available",
    body: "Confirm whether the selected channel and program support catch-up playback.",
  },
  {
    id: "premium-activation",
    title: "IPTV Player Asking for Premium Activation",
    body: "Check the player's separate licensing requirements. Your IPTV subscription does not automatically include a paid player license.",
  },
  {
    id: "app-not-installing",
    title: "Strong 8K IPTV App Not Installing",
    body: "Check device compatibility and available storage. Ask support to confirm the latest installation method and Downloader code.",
  },
  {
    id: "buffering-freezing",
    title: "Strong 8K IPTV Buffering or Freezing",
    body: "Check your Wi-Fi connection, restart your router, close background applications, or try a wired connection.",
  },
] as const;

const INSTALLATION_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "1. How do I install Strong 8K IPTV on my device?",
    a: "To install Strong 8K IPTV, choose a compatible IPTV player for your device, download it from an available app store or supported source, and open it. Enter your Strong 8K subscription details using the login method provided by the service.",
  },
  {
    id: "faq-2",
    q: "2. Can I install Strong 8K IPTV on Amazon Firestick?",
    a: "Yes, you can set up Strong 8K IPTV on a compatible Firestick using a supported IPTV player. Follow the Firestick installation guide to install the required app and enter your subscription details. Installation methods may vary depending on your Fire TV model and operating system.",
  },
  {
    id: "faq-3",
    q: "3. Which IPTV player should I use with Strong 8K?",
    a: "You can consider players such as TiviMate, IPTV Smarters Pro, XCIPTV, and other compatible applications. The right option depends on your device and the login formats supported by Strong 8K.",
  },
  {
    id: "faq-4",
    q: "4. Can I use Strong 8K IPTV on Android TV and Google TV?",
    a: "Yes, Strong 8K IPTV can be configured on compatible Android TV and Google TV devices through a supported IPTV player. Install the player, select the available login method, and enter your subscription credentials.",
  },
  {
    id: "faq-5",
    q: "5. How do I set up Strong 8K IPTV on a Smart TV?",
    a: "For a Samsung, LG, or other compatible Smart TV, check the TV's app store for a supported IPTV player. Install the application and configure it with your Strong 8K login details. Available apps and setup options depend on your TV model and software.",
  },
  {
    id: "faq-6",
    q: "6. Can I watch Strong 8K IPTV on my iPhone or iPad?",
    a: "You can set up Strong 8K IPTV on a compatible iPhone or iPad using a supported IPTV player available for iOS. After installing the application, enter your subscription details using the supported login format.",
  },
  {
    id: "faq-7",
    q: "7. Is Strong 8K IPTV compatible with Apple TV?",
    a: "You can use a compatible IPTV player on Apple TV if the application and service login method are supported. Check the App Store for available players and follow the Apple TV setup instructions.",
  },
  {
    id: "faq-8",
    q: "8. Can I install Strong 8K IPTV on a Windows PC or Mac?",
    a: "Yes, you can access IPTV through a compatible player on Windows and macOS. Install a supported application, add your playlist or account details if supported, and start watching available content.",
  },
  {
    id: "faq-9",
    q: "9. Can I use Strong 8K IPTV on Roku?",
    a: "Roku does not support standard Android IPTV APK installations. Depending on your setup, you may be able to use screen mirroring or connect an external compatible streaming device, such as a Fire TV Stick. Check the available options for your Roku model.",
  },
  {
    id: "faq-10",
    q: "10. What login details do I need to set up Strong 8K IPTV?",
    a: "You need the subscription credentials provided after your order is confirmed. Depending on the IPTV player and supported login method, these may include a username, password, server URL, or M3U playlist URL.",
  },
  {
    id: "faq-11",
    q: "11. Why is Strong 8K IPTV not working after installation?",
    a: "Common reasons include incorrect login details, an expired subscription, an unstable internet connection, an outdated playlist, or an incompatible IPTV player. Check your account information, refresh the playlist, and restart the application. Contact support if the issue continues.",
  },
  {
    id: "faq-12",
    q: "12. Can I install Strong 8K IPTV on multiple devices?",
    a: "You can install a compatible IPTV player on multiple supported devices, but the number of devices that can stream simultaneously depends on your subscription's connection limit. Check your selected plan or contact support before using multiple connections.",
  },
];

export function InstallationTroubleshooting() {
  return (
    <>
      <section
        id="troubleshooting"
        className="relative py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: "var(--hero-accent)" }}
            >
              Troubleshooting
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="mt-4 max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[42px]">
              How to Fix Common Strong 8K IPTV Login, Installation and Playback Problems
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              Having trouble with your Strong 8K IPTV setup? Check these common
              issues and quick solutions to restore your streaming experience.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
            {ISSUES.map((issue, i) => (
              <ScrollReveal
                key={issue.id}
                direction="up"
                delay={0.04 * i}
                once
                className="h-full"
              >
                <article
                  className="flex h-full flex-col rounded-2xl border p-5 sm:p-6"
                  style={{
                    borderColor: "var(--feature-card-border)",
                    backgroundColor: "var(--feature-card-bg)",
                  }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                    style={{
                      borderColor: "var(--feature-icon-border)",
                      color: "var(--hero-accent)",
                    }}
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="mt-4 text-base font-bold leading-snug sm:text-lg"
                    style={{ color: "#ffffff" }}
                  >
                    {issue.title}
                  </h3>
                  <p
                    className="mt-2.5 flex-1 text-sm leading-[1.75]"
                    style={{ color: "var(--feature-body)" }}
                  >
                    {issue.body}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <FaqAccordionSection
        id="faq"
        faqs={INSTALLATION_FAQS}
        defaultOpenId="faq-1"
        eyebrow="FAQ"
        description=""
        title="Frequently Asked Questions About Strong 8K IPTV Installation"
      />
    </>
  );
}
