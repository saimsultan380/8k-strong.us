import { FaqAccordionSection, type FaqItem } from "@/components/sections/faq-section";

const RESELLER_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "1. What is the Strong 8K reseller panel?",
    a: "The Strong 8K reseller panel is a credit-based dashboard for managing eligible customer subscriptions. It allows resellers to organise customer accounts, monitor credits, and manage available activation and renewal functions.",
  },
  {
    id: "faq-2",
    q: "2. What is the minimum credit purchase for a Strong8K reseller panel?",
    a: "The minimum opening purchase required to create a Strong8K reseller panel is 120 credits. You can also ask about the 240-credit and 360-credit packages.",
  },
  {
    id: "faq-3",
    q: "3. How much does the Strong 8K reseller panel cost?",
    a: "Reseller package prices are provided by contacting support. Ask for the current credit price, payment currency, wholesale terms, and any additional setup costs before purchasing.",
  },
  {
    id: "faq-4",
    q: "4. What is included in the Strong 8K 120-credit package?",
    a: "The Starter Pack includes 120 credits and access to the available reseller features and content catalogue. The exact number of customer accounts you can create depends on the credit deductions for each subscription duration and connection option.",
  },
  {
    id: "faq-5",
    q: "5. How many accounts can I create with 120 Strong 8K credits?",
    a: "The number of accounts depends on the credits required for each subscription type. Confirm the current credit deductions for different durations and simultaneous connections before calculating how many accounts your balance can support.",
  },
  {
    id: "faq-6",
    q: "6. How do I activate my Strong 8K reseller panel?",
    a: "Contact the Strong8K team with your selected credit quantity, preferred username, and active email address. After confirming the package price and reseller terms, complete payment through the verified instructions. Your activation information will be provided after payment confirmation.",
  },
  {
    id: "faq-7",
    q: "7. Can I use my own brand and domain with the Strong 8K panel?",
    a: "You can enquire about available white-label branding, personal domains, and branded panel URLs. Contact support to confirm the available options, configuration requirements, and additional costs.",
  },
  {
    id: "faq-8",
    q: "8. Can I manage customer renewals through the 8K panel?",
    a: "The panel provides available account management functions for eligible activations and renewals. Ask the team to demonstrate the current renewal tools and explain their credit deductions during onboarding.",
  },
  {
    id: "faq-9",
    q: "9. Do Strong 8K reseller credits expire?",
    a: "Credit usage and expiry conditions depend on the applicable reseller terms. Confirm the validity period, unused credit policy, and other conditions before purchasing a package.",
  },
  {
    id: "faq-10",
    q: "10. Can I create free trials through the Strong 8K reseller panel?",
    a: "Trial availability and reseller permissions should be confirmed during onboarding. Ask support whether trial accounts are available and whether they require credits or have separate conditions.",
  },
  {
    id: "faq-11",
    q: "11. What is the difference between an IPTV reseller panel and a regular subscription?",
    a: "A regular IPTV subscription is designed for personal viewing. An IPTV reseller panel is intended for managing customer subscriptions, credits, and eligible renewals through reseller tools.",
  },
  {
    id: "faq-12",
    q: "12. How can I calculate my Strong 8K reseller profit?",
    a: "First, calculate your cost per credit using the confirmed package price. Multiply that amount by the credits deducted for a customer subscription. Then subtract the subscription cost and other business expenses from your retail selling price to estimate your margin.",
  },
  {
    id: "faq-13",
    q: "13. Can I use a VPS or custom URL with my reseller panel?",
    a: "You can ask about VPS arrangements, personal domains, and custom panel or service URLs. The available configuration, compatibility, maintenance requirements, and additional costs must be confirmed with support.",
  },
  {
    id: "faq-14",
    q: "14. How do I get help with my Strong 8K reseller account?",
    a: "Contact Strong8K support for help with panel access, credit balances, activation, renewals, branding, and technical questions. For customer playback issues, provide the device, IPTV player, affected content, error message, and relevant account reference. Never share passwords or private playlist links in public messages.",
  },
];

export function ResellerFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      faqs={RESELLER_FAQS}
      defaultOpenId="faq-1"
      eyebrow="FAQ"
      description=""
      title="Frequently Asked Questions About the Strong 8K Reseller Panel"
    />
  );
}
