"use client";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";

const COMPATIBLE_DEVICES = [
  { device: "Amazon Fire TV Stick / Fire TV Cube", players: "TiviMate, IPTV Smarters Pro, XCIPTV" },
  { device: "Android TV / Android TV Boxes", players: "TiviMate, IPTV Smarters Pro, XCIPTV, OTT Navigator" },
  { device: "Android Phones & Tablets", players: "IPTV Smarters Pro, XCIPTV, Televizo" },
  { device: "Samsung Smart TVs", players: "Smart IPTV, IBO Player Pro, SmartOne IPTV" },
  { device: "LG Smart TVs", players: "Smart IPTV, IBO Player Pro, SmartOne IPTV" },
  { device: "Apple TV", players: "IPTVX, iPlayTV, Smarters Player Lite" },
  { device: "iPhone & iPad", players: "Smarters Player Lite, GSE Smart IPTV, IPTVX" },
  { device: "Windows PC & Laptops", players: "VLC Media Player, IPTV Smarters Pro, Kodi" },
  { device: "MacBook & macOS", players: "VLC Media Player, IPTVX, Kodi" },
  { device: "Google Chromecast with Google TV", players: "TiviMate, IPTV Smarters Pro, XCIPTV" },
  { device: "NVIDIA Shield TV", players: "TiviMate, IPTV Smarters Pro, OTT Navigator" },
  { device: "Infomir MAG STB Boxes", players: "Built-in MAG Portal / Stalker Middleware" },
  { device: "Roku Devices & Roku TVs", players: "Screen Mirroring or a compatible external streaming device" },
] as const;

export function CompatibleDevicesSection() {
  return (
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
            Compatible Devices & Recommended IPTV Players
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p
            className="mt-5 max-w-3xl text-sm leading-[1.8] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            Enjoy Strong 8K IPTV on a wide range of compatible devices. Whether you prefer a Smart TV, streaming stick, smartphone, tablet, or computer, you can use a supported IPTV player to access your subscription. Choose your device and install a compatible application to get started.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="mt-8">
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
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>
                      Compatible Device
                    </th>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>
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
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>
                        {item.device}
                      </td>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>
                        {item.players}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
