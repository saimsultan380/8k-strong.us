import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ContactHero } from "@/components/sections/contact-hero";
import { ContactHelpTopics } from "@/components/sections/contact-help-topics";
import {
  ContactFreeTrialSection,
  ContactDevicesGuidesSection,
  ContactTechHelpSection,
  ContactInfoPreparationSection,
  ContactPricingSection,
  ContactResellerSection,
  ContactProcessWhySection,
  ContactFeedbackSection,
} from "@/components/sections/contact-details";
import { ContactMethodsForm } from "@/components/sections/contact-methods-form";
import { ContactFaqSection } from "@/components/sections/contact-faq-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { pageDescriptions, pageKeywords, pageTitles, createPageMetadata } from "@/lib/site";
import { routes } from "@/lib/routes";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { pageBreadcrumbs } from "@/lib/breadcrumbs";

export const metadata: Metadata = createPageMetadata({
  title: pageTitles.contactUs,
  description: pageDescriptions.contactUs,
  path: routes.contactUs,
  keywords: [...pageKeywords.contactUs],
});

export default function ContactUsPage() {
  return (
    <main className="relative flex flex-col">
      <Header />
      <Breadcrumbs items={pageBreadcrumbs.contactUs} />
      {/* 1 & 2. Hero Section */}
      <ContactHero />

      {/* 3. How Can Strong 8K IPTV Help You? (8 categories) */}
      <ContactHelpTopics />

      {/* 4. Request Your Strong 8K IPTV Free Trial Before Subscribing */}
      <ContactFreeTrialSection />

      {/* 5. Strong 8K IPTV Compatible Devices & Installation Guides (13-device table) */}
      <ContactDevicesGuidesSection />

      {/* 6. Strong 8K IPTV Technical Help Centre (Troubleshooting Table) */}
      <ContactTechHelpSection />

      {/* 7. What Information Should You Include When Contacting Strong 8K? (Preparation Table + Privacy Note) */}
      <ContactInfoPreparationSection />

      {/* Contact Channels (WhatsApp/Email) & Interactive Form */}
      <ContactMethodsForm />

      {/* 8. Contact Strong 8K for Subscription Plans & Pricing Information */}
      <ContactPricingSection />

      {/* 9. Strong 8K IPTV Reseller Panel & Business Enquiries */}
      <ContactResellerSection />

      {/* 10. What Happens After You Contact Strong 8K? & Why Contact Strong 8K IPTV Support? */}
      <ContactProcessWhySection />

      {/* 11. Frequently Asked Questions About Strong 8K IPTV Support (15 FAQs) */}
      <ContactFaqSection />

      {/* 12. Have Feedback or Suggestions for Strong 8K? */}
      <ContactFeedbackSection />

      {/* 13. Have a Question? Let's Get You the Right Strong 8K Support! (Closing CTA) */}
      <ContactCtaSection />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
