import { FaqAccordionSection, type FaqItem } from "@/components/sections/faq-section";

const CONTACT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "How can I contact Strong 8K IPTV support?",
    a: "You can contact Strong 8K through the contact options available on this page. Select the relevant enquiry option and provide details about your subscription, device, installation question, or technical issue.",
  },
  {
    id: "faq-2",
    q: "Can I contact Strong 8K before purchasing a subscription?",
    a: "Yes. You can contact our team before purchasing if you have questions about subscription plans, pricing, supported devices, installation requirements, or free trial availability.",
  },
  {
    id: "faq-3",
    q: "Can I request a free Strong 8K IPTV trial?",
    a: "Yes, you can contact our team to ask about the available IPTV free trial. Trial access, duration, and eligibility should be confirmed before requesting or using it.",
  },
  {
    id: "faq-4",
    q: "What information should I provide when contacting support?",
    a: "Include the nature of your enquiry and any relevant details, such as your device model, IPTV player, order reference, or error message. This helps our team understand your question.",
  },
  {
    id: "faq-5",
    q: "Can Strong 8K help me choose an IPTV subscription plan?",
    a: "Yes. Contact us with your preferred subscription duration, viewing requirements, and device information. We can direct you to the available Strong 8K IPTV plans.",
  },
  {
    id: "faq-6",
    q: "How do I check if my device is compatible with Strong 8K IPTV?",
    a: "Share your device brand, model, and operating system with our team. We can help you check the relevant compatibility and installation information.",
  },
  {
    id: "faq-7",
    q: "Can you help me install Strong 8K IPTV on Firestick?",
    a: "Yes. You can follow our Strong 8K Firestick installation guide for the relevant setup instructions. If you experience problems, contact support with your Fire TV model and the application you're using.",
  },
  {
    id: "faq-8",
    q: "What should I do if my Strong 8K IPTV login details are not working?",
    a: "Check that your username, password, and server address are entered correctly. If you still cannot log in, contact support with your order reference, device, and IPTV player details. Do not send your password through a public message.",
  },
  {
    id: "faq-9",
    q: "Why is my Strong 8K IPTV buffering?",
    a: "Buffering can be caused by an unstable internet connection, Wi-Fi interference, device limitations, or temporary playback problems. Restart your router and IPTV player, then check whether the issue affects all channels or only selected content.",
  },
  {
    id: "faq-10",
    q: "Can I contact Strong 8K about missing channels or movies?",
    a: "Yes. Provide the exact name of the channel, movie, or TV show you cannot find. Our team can help you check the available content information.",
  },
  {
    id: "faq-11",
    q: "Can I contact Strong 8K about reseller panel access?",
    a: "Yes. If you're interested in becoming a Strong 8K reseller, contact us about the available 120, 240, and 360-credit packages, panel activation, and reseller requirements.",
  },
  {
    id: "faq-12",
    q: "Can I get help with Strong 8K subscription renewals?",
    a: "Yes. Contact support with your order reference and subscription details if you have questions about renewal, expiry, or your current account status.",
  },
  {
    id: "faq-13",
    q: "Where can I find Strong 8K IPTV installation guides?",
    a: "Visit our installation guide page for device-specific instructions covering compatible Firestick, Android, Smart TV, Apple, Windows, Mac, and other supported platforms.",
  },
  {
    id: "faq-14",
    q: "Can I contact Strong 8K about multiple connections?",
    a: "Yes. Contact our team to ask about available simultaneous connection options and the requirements for your preferred subscription. The number of supported connections depends on the selected package.",
  },
  {
    id: "faq-15",
    q: "How quickly will Strong 8K respond to my enquiry?",
    a: "Response times may vary depending on the type of enquiry and current support volume. Include all relevant details in your first message to help our team understand your request.",
  },
];

export function ContactFaqSection() {
  return (
    <FaqAccordionSection
      faqs={CONTACT_FAQS}
      defaultOpenId="faq-1"
      eyebrow="Help & FAQ"
      title={<>Frequently Asked Questions About Strong 8K IPTV Support</>}
      description="Find answers to common questions about contacting support, device compatibility, free trials, technical troubleshooting, and subscription assistance."
    />
  );
}
