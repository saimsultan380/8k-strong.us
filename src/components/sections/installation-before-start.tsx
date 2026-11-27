"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";

const COMPATIBLE_DEVICE_ROWS = [
  { device: "Amazon Firestick & Fire TV", guide: "Strong 8K IPTV on Firestick and Fire TV", anchor: "#firestick" },
  { device: "Android TV & Google TV", guide: "Strong 8K IPTV on Android TV and Google TV", anchor: "#android-tv" },
  { device: "Android TV Boxes", guide: "Strong 8K IPTV on Android TV Boxes", anchor: "#android-box" },
  { device: "Android Phones & Tablets", guide: "Strong IPTV on Android Phones and Tablets", anchor: "#android-mobile" },
  { device: "Samsung Smart TVs", guide: "Strong 8K IPTV on Samsung Smart TV", anchor: "#samsung" },
  { device: "LG Smart TVs", guide: "Strong 8K IPTV on LG Smart TV", anchor: "#lg" },
  { device: "Other Smart TVs", guide: "IPTV Setup on Compatible Smart TVs", anchor: "#other-tv" },
  { device: "iPhone & iPad", guide: "Strong 8K IPTV on iPhone and iPad", anchor: "#ios" },
  { device: "Apple TV", guide: "Strong IPTV Setup on Apple TV", anchor: "#apple-tv" },
  { device: "Windows Computers", guide: "Strong 8K IPTV on Windows PC", anchor: "#windows" },
  { device: "Mac & MacBook", guide: "Strong8K Setup on macOS", anchor: "#mac" },
  { device: "Roku Devices & Roku TVs", guide: "Strong IPTV Viewing Options on Roku", anchor: "#roku" },
  { device: "MAG Boxes", guide: "Strong 8K IPTV on Compatible MAG Devices", anchor: "#mag" },
  { device: "Other Devices & Players", guide: "Additional IPTV Setup Methods", anchor: "#other" },
] as const;

const IPTV_PLAYERS_ROWS = [
  {
    player: "TiviMate",
    platforms: "Android TV, Google TV, Android TV Boxes, Fire TV where compatible",
    bestFor: "TV-based IPTV viewing",
  },
  {
    player: "IPTV Smarters Pro / Smarters Pro",
    platforms: "Android, iOS, Smart TVs, Apple TV, Windows and macOS versions where available",
    bestFor: "Multiple device platforms",
  },
  {
    player: "XCIPTV",
    platforms: "Compatible Android devices and TV platforms",
    bestFor: "Android IPTV setup",
  },
  {
    player: "OTT Navigator",
    platforms: "Android TV and compatible Android devices",
    bestFor: "Advanced playlist organization",
  },
  {
    player: "Televizo",
    platforms: "Android phones, tablets, and compatible TV devices",
    bestFor: "Mobile IPTV viewing",
  },
  {
    player: "Smart IPTV",
    platforms: "Supported Samsung, LG, Android TV, and Fire TV models",
    bestFor: "Smart TV playlist setup",
  },
  {
    player: "IPTVX",
    platforms: "iPhone, iPad, and Apple TV",
    bestFor: "Apple device streaming",
  },
  {
    player: "VLC Media Player",
    platforms: "Windows, macOS, and other supported platforms",
    bestFor: "Playing compatible M3U network streams",
  },
  {
    player: "Kodi",
    platforms: "Windows, macOS, Android, and supported TV devices",
    bestFor: "Configurable media playback",
  },
  {
    player: "MAG Portal / Stalker Middleware",
    platforms: "Compatible MAG set-top boxes",
    bestFor: "Portal-based IPTV setup",
  },
] as const;

const HOW_TO_CHOOSE_ITEMS = [
  {
    category: "For Firestick and Android TV",
    text: "TiviMate, IPTV Smarters Pro, or XCIPTV are options to check.",
  },
  {
    category: "For Android phones and tablets",
    text: "Consider Televizo, Smarters Pro, or XCIPTV.",
  },
  {
    category: "For Samsung and LG Smart TVs",
    text: "Check Smart IPTV or another player available in your television's app store.",
  },
  {
    category: "For iPhone, iPad, and Apple TV",
    text: "IPTVX and Smarters Pro are options to consider.",
  },
  {
    category: "For Windows and Mac",
    text: "Smarters Pro, VLC, and Kodi offer different playback and playlist options.",
  },
  {
    category: "For MAG devices",
    text: "Use the compatible built-in portal or Stalker middleware configuration supplied by your provider.",
  },
] as const;

export function InstallationBeforeStart() {
  return (
    <>
      {/* Which Devices Are Compatible With Strong 8K IPTV? */}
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
              Which Devices Are Compatible With Strong 8K IPTV?
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              You can set up Strong 8K IPTV on a range of streaming devices, Smart
              TVs, smartphones, tablets, and computers using a compatible IPTV
              player. Select your device below to find the recommended applications
              and step-by-step instructions for downloading, installing, and
              setting up your subscription.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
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
                      Streaming Device
                    </th>
                    <th
                      className="px-5 py-4 font-bold"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Available Setup Guide
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPATIBLE_DEVICE_ROWS.map((row) => (
                    <tr
                      key={row.device}
                      style={{ borderBottom: "1px solid var(--feature-card-border)" }}
                    >
                      <td
                        className="px-5 py-3.5 font-semibold"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {row.device}
                      </td>
                      <td className="px-5 py-3.5">
                        <a
                          href={row.anchor}
                          className="font-medium transition-colors hover:underline"
                          style={{ color: "var(--hero-accent)" }}
                        >
                          {row.guide}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p
              className="mt-4 text-xs leading-[1.7] sm:text-sm"
              style={{ color: "var(--hero-muted)" }}
            >
              Choose your device to find the correct installation method. App
              availability, login options, and service compatibility may vary
              depending on your device model and software version.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Best IPTV Players for Strong 8K IPTV Setup */}
      <section
        id="best-players"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Best IPTV Players for Strong 8K IPTV Setup
            </h2>
            <p
              className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
              style={{ color: "var(--hero-muted)" }}
            >
              To use your Strong 8K IPTV subscription, you may need a compatible
              IPTV player. These applications allow you to load a supported M3U
              playlist or Xtream Codes login and organize available live TV
              channels and on-demand content.
            </p>
            <p
              className="mt-2 text-sm font-semibold"
              style={{ color: "var(--hero-heading)" }}
            >
              Here are some popular IPTV player options for different devices:
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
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
                      IPTV Player
                    </th>
                    <th
                      className="px-5 py-4 font-bold"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Compatible Platforms
                    </th>
                    <th
                      className="px-5 py-4 font-bold"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Best For
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {IPTV_PLAYERS_ROWS.map((row) => (
                    <tr
                      key={row.player}
                      style={{ borderBottom: "1px solid var(--feature-card-border)" }}
                    >
                      <td
                        className="px-5 py-3.5 font-semibold"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {row.player}
                      </td>
                      <td
                        className="px-5 py-3.5"
                        style={{ color: "var(--hero-muted)" }}
                      >
                        {row.platforms}
                      </td>
                      <td
                        className="px-5 py-3.5 font-medium"
                        style={{ color: "var(--hero-accent)" }}
                      >
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-12">
            <h3
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--hero-heading)" }}
            >
              How to Choose the Right IPTV Player
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_TO_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.category}
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: "var(--feature-card-bg)",
                    borderColor: "var(--feature-card-border)",
                  }}
                >
                  <p
                    className="font-bold sm:text-base"
                    style={{ color: "var(--hero-heading)" }}
                  >
                    {item.category}:
                  </p>
                  <p
                    className="mt-2 text-sm leading-[1.65]"
                    style={{ color: "var(--hero-muted)" }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
