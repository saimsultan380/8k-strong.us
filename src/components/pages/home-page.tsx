import { HeroSection } from "@/components/sections/hero-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { IptvSubscriptionExplainer } from "@/components/sections/iptv-subscription-explainer";
import { CompatibleDevicesSection } from "@/components/sections/compatible-devices-section";
import { EverythingIncludedSection } from "@/components/sections/everything-included";
import { HomepageDetails, HomepageResellerSection } from "@/components/sections/homepage-details";
import { HomepageFreeTrialSection } from "@/components/sections/homepage-free-trial-section";
import { HowToBuySection } from "@/components/sections/how-to-buy-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HomepageCtaSection } from "@/components/sections/homepage-cta-section";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export function HomePage() {
  return (
    <main className="relative flex flex-col">
      <Header />
      <HeroSection />
      <PricingSection />
      <IptvSubscriptionExplainer />
      <CompatibleDevicesSection />
      <EverythingIncludedSection />
      <HomepageDetails />
      <HomepageFreeTrialSection />
      <HomepageResellerSection />
      <HowToBuySection />
      <FaqSection />
      <HomepageCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
