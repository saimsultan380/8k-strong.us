"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { enquiryWhatsApp, whatsappUrlWithText } from "@/lib/site";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { motion } from "framer-motion";

const cardStyle = {
  backgroundColor: "var(--feature-card-bg)",
  borderColor: "var(--feature-card-border)",
  boxShadow: "var(--feature-card-shadow)",
} as const;

function PriceGlowDivider() {
  return (
    <div className="relative my-6 h-[2px] w-full" aria-hidden>
      <div
        className="absolute inset-x-[10%] top-1/2 h-3 -translate-y-1/2 blur-md"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245, 230, 163, 0.55) 0%, rgba(212, 168, 75, 0.25) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(184, 134, 11, 0.15) 12%, #b8860b 28%, #e8c547 42%, #fff8e0 50%, #e8c547 58%, #b8860b 72%, rgba(184, 134, 11, 0.15) 88%, transparent 100%)",
          boxShadow:
            "0 0 10px rgba(232, 197, 71, 0.45), 0 0 22px rgba(212, 168, 75, 0.25)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 h-[3px] w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, #ffffff 0%, #fff4c4 35%, transparent 70%)",
          boxShadow: "0 0 12px 2px rgba(255, 248, 224, 0.7)",
        }}
      />
    </div>
  );
}

const RESELLER_PACKS = [
  {
    name: "Starter Pack: 120 Credits",
    badge: "120 Credits",
    description:
      "A practical starting option for anyone who wants to become a Strong 8K reseller and test the reseller process.",
    features: [
      "120 reseller credits",
      "Access to the available reseller panel",
      "Customer subscription management",
      "Credit balance management",
      "Available account activation and renewal tools",
      "Access to the available content catalogue",
      "Support for reseller setup and account questions",
    ],
    idealFor: [
      "New IPTV resellers",
      "Freelancers and individuals",
      "Small online businesses",
      "First-time entrepreneurs",
      "People testing the reseller market",
    ],
    cta: "Get the 120-Credit Starter Pack",
    whatsappMsg: "I would like to get the Strong 8K 120-Credit Starter Pack.",
    highlight: false,
  },
  {
    name: "Growth Pack: 240 Credits",
    badge: "240 Credits",
    description:
      "More credits for resellers who already have customers and want additional room to manage their subscription business.",
    features: [
      "240 reseller credits",
      "Access to the same available reseller features",
      "Customer account management",
      "Credit tracking and usage",
      "Eligible subscription activations",
      "Renewal management",
      "Reseller setup assistance",
    ],
    idealFor: [
      "Growing IPTV businesses",
      "Digital agencies",
      "Online entrepreneurs",
      "Existing IPTV sellers",
      "Freelance service providers",
      "Resellers expanding their customer base",
    ],
    cta: "Get the 240-Credit Growth Pack",
    whatsappMsg: "I would like to get the Strong 8K 240-Credit Growth Pack.",
    highlight: true,
  },
  {
    name: "Pro Pack: 360 Credits",
    badge: "360 Credits",
    description:
      "A higher-credit option for established resellers managing more customer subscriptions and planning further expansion.",
    features: [
      "360 reseller credits",
      "Access to the available reseller dashboard",
      "Customer subscription management",
      "Credit balance monitoring",
      "Eligible account creation and renewals",
      "Access to the available content catalogue",
      "Reseller support and setup guidance",
    ],
    idealFor: [
      "High-volume resellers",
      "Established IPTV businesses",
      "IPTV distributors",
      "Agencies with larger client bases",
      "Larger online businesses",
      "Resellers planning further expansion",
    ],
    cta: "Get the 360-Credit Pro Pack",
    whatsappMsg: "I would like to get the Strong 8K 360-Credit Pro Pack.",
    highlight: false,
  },
] as const;

const PANEL_FEATURES = [
  {
    feature: "Customer Management",
    benefit:
      "Keep customer accounts organised and manage subscription information through your reseller dashboard.",
  },
  {
    feature: "Credit Management",
    benefit:
      "Monitor your available Strong 8K credits and understand how they are used for eligible subscriptions.",
  },
  {
    feature: "Subscription Activation",
    benefit:
      "Create eligible customer accounts using the account management options available in your panel.",
  },
  {
    feature: "Renewals & Expiry",
    benefit:
      "Keep track of subscription durations and manage eligible renewals as accounts approach expiry.",
  },
  {
    feature: "Centralised Dashboard",
    benefit: "Access your available reseller management tools from one place.",
  },
  {
    feature: "White-Label Options",
    benefit:
      "Ask about available branding arrangements, personal domains, and branded panel URLs.",
  },
  {
    feature: "Reseller Support",
    benefit:
      "Get assistance with panel access, credit questions, activation, and account-related issues.",
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Choose Your Credit Package",
    description:
      "Select the credit quantity you want to purchase. The minimum opening purchase required to create a reseller panel is 120 credits.",
  },
  {
    step: "02",
    title: "Contact Our Team",
    description:
      "Share your preferred credit package and explain the types of customer subscriptions you intend to offer. You can also mention any branding, domain, or technical requirements.",
  },
  {
    step: "03",
    title: "Confirm Your Reseller Terms",
    description:
      "Review the current credit price, payment currency, credit deductions, usage conditions, and other wholesale terms before purchasing.",
  },
  {
    step: "04",
    title: "Provide Your Account Details",
    description:
      "Supply an email address you control and your preferred username for reseller panel activation. Check the spelling carefully before submitting your details.",
  },
  {
    step: "05",
    title: "Complete Your Payment",
    description:
      "Follow the verified payment instructions provided by our team. Your panel access will be arranged after payment confirmation.",
  },
  {
    step: "06",
    title: "Receive Your Panel Access",
    description:
      "Receive your activation information and use your reseller credentials to access the dashboard.",
  },
  {
    step: "07",
    title: "Check Your Credit Balance",
    description:
      "Confirm that your opening credit balance is correct and understand the credit deductions for the account types you plan to sell.",
  },
] as const;

const PREPARATION_INFO = [
  { label: "Credit Quantity", detail: "Choose at least 120 initial credits." },
  {
    label: "Account Types",
    detail:
      "Explain the subscription durations and connection options you intend to offer.",
  },
  {
    label: "Email Address",
    detail: "Provide an active email address that you control.",
  },
  {
    label: "Preferred Username",
    detail: "Choose the username you want associated with your panel.",
  },
  {
    label: "Branding Requirements",
    detail:
      "Mention whether you want to discuss a personal domain or white-label branding.",
  },
  {
    label: "Technical Requirements",
    detail:
      "Share any VPS, custom URL, or other configuration requirements.",
  },
] as const;

const REQUEST_ACTIVATION_STEPS = [
  "Choose your credit package.",
  "Contact Strong8K support.",
  "Submit your email address and preferred username.",
  "Confirm the package price and reseller conditions.",
  "Complete the payment through the verified instructions.",
  "Receive your panel activation information.",
] as const;

const WHITE_LABEL_BLOCKS = [
  {
    title: "Use Your Own Domain for a Branded Panel",
    paragraphs: [
      "If you own a domain, share it with our team along with your preferred hostname or subdomain. We can discuss the available branding elements, configuration requirements, and any additional setup costs.",
      "If you want both your reseller panel and customer playback address branded, confirm each requirement separately.",
    ],
  },
  {
    title: "Discuss VPS Configuration",
    paragraphs: [
      "If you already have a VPS or want to use one for your reseller setup, explain your intended configuration. Ask about compatibility, HTTPS requirements, maintenance responsibilities, and any additional costs before proceeding.",
    ],
  },
  {
    title: "Confirm the Correct Service URL for VPN Users",
    paragraphs: [
      "Some customers may use VPN connections while accessing their IPTV service. Share the customer's device, IPTV player, and intended VPN arrangement so support can check the appropriate service address and account requirements.",
      "Confirm whether any separate VPN subscription or configuration charges apply.",
    ],
  },
] as const;

const CATALOGUE_ITEMS = [
  {
    title: "40,000+ Live TV Channels",
    body: "A wide selection of available channels across different categories and regions.",
  },
  {
    title: "140,000+ Movies and TV Shows",
    body: "On-demand entertainment, including available movies and series.",
  },
  {
    title: "International Content",
    body: "Channels and entertainment in multiple languages.",
  },
  {
    title: "HD, Full HD and UHD Sources",
    body: "Picture quality options where supported by the content source and device.",
  },
  {
    title: "Movie and Series Requests",
    body: "Customers can enquire about titles they want to watch.",
  },
  {
    title: "Live Event Inquiries",
    body: "Customers can ask about upcoming sports and other live events.",
  },
  {
    title: "EPG and Catch-Up",
    body: "Limited electronic programme guide and catch-up availability on supported content.",
  },
  {
    title: "Device and Player Assistance",
    body: "Help with supported Fire OS and Android devices, applications, and setup.",
  },
] as const;

const COMPARISON_ROWS = [
  { regular: "Intended for personal viewing", reseller: "Intended for reseller operations" },
  { regular: "Primarily manages your own account", reseller: "Helps manage multiple customer accounts" },
  { regular: "Personal subscription access", reseller: "Reseller-focused dashboard access" },
  { regular: "No reseller credit balance", reseller: "Credit-based reseller system" },
  { regular: "Individual subscription renewal", reseller: "Tools for managing eligible customer renewals" },
  { regular: "Not designed for customer management", reseller: "Organises reseller account activities" },
] as const;

const CREDIT_STEPS = [
  { step: "01. Add Credits", action: "Purchase a reseller credit package, starting from the minimum 120-credit requirement." },
  { step: "02. Create Customer Accounts", action: "Use available credits for eligible customer subscription activations through the panel." },
  { step: "03. Manage Renewals", action: "Use credits for eligible renewals as customers approach their subscription expiry dates." },
  { step: "04. Monitor Your Balance", action: "Check your remaining credits and account activity through the available dashboard tools." },
] as const;

const WHY_CREDITS_POINTS = [
  "Organised credit balance management",
  "Easier tracking of subscription usage",
  "Centralised customer account management",
  "Credit-based activation and eligible renewals",
  "More structured reseller operations",
] as const;

const CALCULATION_FORMULAS = [
  { name: "Cost Per Credit", formula: "Total package price ÷ Total credits purchased = Cost per credit" },
  { name: "Customer Subscription Cost", formula: "Credits deducted for one subscription × Cost per credit = Subscription cost" },
  { name: "Estimated Gross Margin", formula: "Customer selling price − Subscription cost = Estimated gross margin" },
  { name: "Estimated Net Profit", formula: "Customer selling price − Subscription cost − Other business expenses = Estimated net profit" },
] as const;

const CALCULATION_EXAMPLE_ROWS = [
  { detail: "Credit package price", value: "$60" },
  { detail: "Credits purchased", value: "120" },
  { detail: "Cost per credit", value: "$0.50" },
  { detail: "Credits used for one account", value: "10" },
  { detail: "Subscription cost", value: "$5" },
  { detail: "Customer selling price", value: "$12" },
  { detail: "Estimated gross margin", value: "$7" },
] as const;

const WHAT_TO_INCLUDE = [
  "Current reseller credit package price",
  "Credits deducted for each subscription",
  "Subscription duration",
  "Number of simultaneous connections",
  "Payment processing fees",
  "Any player licences you provide",
  "Domain or VPS expenses",
  "Customer support and operating costs",
] as const;

const BUSINESS_PRACTICES = [
  {
    practice: "Find Your Target Customers",
    help: "Focus on an audience that understands your offer and the service you are authorised to provide.",
  },
  {
    practice: "Build Customer Trust",
    help: "Explain subscription terms, available content, pricing, and limitations clearly before payment.",
  },
  {
    practice: "Offer Helpful Support",
    help: "Assist customers with compatible devices, supported players, login details, and common setup issues.",
  },
  {
    practice: "Encourage Renewals",
    help: "Track subscription expiry dates and contact customers at appropriate times.",
  },
  {
    practice: "Keep Accurate Records",
    help: "Organise customer details, subscription durations, payments, and credit usage.",
  },
  {
    practice: "Reinvest as You Grow",
    help: "Consider a larger credit package when your customer volume and business requirements justify it.",
  },
] as const;

const TARGET_AUDIENCE = [
  {
    type: "New IPTV Resellers",
    help: "Start with the minimum credit package and learn the available reseller workflow.",
  },
  {
    type: "Existing IPTV Sellers",
    help: "Organise customer accounts and subscription activity through a central dashboard.",
  },
  {
    type: "Small Businesses",
    help: "Manage customer records and eligible renewals in a more structured way.",
  },
  {
    type: "Digital Entrepreneurs",
    help: "Explore an IPTV-focused business model with credit-based subscription management.",
  },
  {
    type: "Freelancers and Online Sellers",
    help: "Manage reseller activities alongside other online services.",
  },
  {
    type: "Established IPTV Businesses",
    help: "Discuss higher credit quantities and available branding or technical arrangements.",
  },
] as const;

export function ResellerRest() {
  return (
    <>
      {/* Your IPTV Business, Managed From One Strong 8K Panel */}
      <section
        id="overview"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Your IPTV Business, Managed From One Strong 8K Panel
            </h2>
          </FadeIn>
          <div className="mt-6 max-w-4xl space-y-4 text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>
              Running an IPTV reseller business becomes easier when customer accounts, subscriptions, and credits are organised in one place.
            </p>
            <p>
              With the Strong 8K reseller panel, you can manage customer subscriptions, monitor your available credits, and handle eligible account activations and renewals through a central dashboard. The panel gives you a structured way to organise your reseller operations without tracking every customer manually.
            </p>
            <p>
              Whether you are a new Strong8K reseller or an experienced IPTV seller, you can contact our team to discuss panel access, credit requirements, account management features, and available reseller arrangements.
            </p>
            <p className="rounded-xl border p-4 text-xs font-semibold sm:text-sm" style={{ borderColor: "rgba(212, 168, 75, 0.45)", color: "var(--hero-heading)", backgroundColor: "rgba(212, 168, 75, 0.05)" }}>
              Important: Only resell IPTV services and content that you are legally authorised to distribute. Confirm applicable distribution rights and reseller terms before offering content to customers.
            </p>
          </div>
        </Container>
      </section>

      {/* Choose a Strong 8K Reseller Package That Fits Your Business */}
      <section
        id="reseller-packages"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <div className="mb-10 max-w-4xl md:mb-14">
            <FadeIn delay={0.05}>
              <h2
                className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
                style={{ color: "var(--hero-heading)" }}
              >
                Choose a Strong 8K Reseller Package That Fits Your Business
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="mt-4 space-y-3 text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                <p>
                  Choose a Strong 8K reseller package according to your customer volume and business requirements. Whether you are testing the market or managing an established customer base, you can start with the available credit options and discuss the right package with our team.
                </p>
                <p>
                  All listed packages provide access to the same available content catalogue and reseller features. The main difference is the number of credits included.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {RESELLER_PACKS.map((pack, i) => (
              <ScrollReveal
                key={pack.name}
                direction="up"
                delay={0.06 * i}
                once
                className="h-full"
              >
                <article
                  className="relative flex h-full flex-col rounded-2xl border p-6 sm:p-7 md:p-8"
                  style={{
                    backgroundColor: "var(--feature-card-bg)",
                    borderColor: pack.highlight
                      ? "rgba(212, 168, 75, 0.85)"
                      : "var(--feature-card-border)",
                    boxShadow: pack.highlight
                      ? "var(--feature-card-shadow), 0 0 0 1px rgba(212, 168, 75, 0.35), 0 0 28px rgba(212, 168, 75, 0.18)"
                      : "var(--feature-card-shadow)",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold" style={{ color: "var(--hero-heading)" }}>
                      {pack.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-[1.65] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                    {pack.description}
                  </p>

                  <PriceGlowDivider />

                  <p className="text-[13px] font-semibold" style={{ color: "var(--hero-heading)" }}>
                    Includes:
                  </p>
                  <ul className="mt-3 space-y-2">
                    {pack.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs leading-[1.55] sm:text-[13px]">
                        <span className="shrink-0 font-bold" style={{ color: "var(--hero-accent)" }}>✓</span>
                        <span style={{ color: "rgba(255, 255, 255, 0.85)" }}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-[13px] font-semibold" style={{ color: "var(--hero-heading)" }}>
                    Ideal for:
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {pack.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-[1.55] sm:text-[13px]" style={{ color: "var(--hero-muted)" }}>
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8 pt-2">
                    <Link
                      href={whatsappUrlWithText(pack.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-brand px-4 py-3.5 text-center text-[13px] font-bold text-black transition-all duration-200 hover:brightness-110"
                      style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
                    >
                      {pack.cta}
                    </Link>
                  </motion.div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <FadeIn delay={0.2} className="mt-10 text-center">
            <p className="text-sm sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Need a different credit quantity? Contact our team to discuss available reseller options, wholesale terms, and current pricing.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Strong 8K IPTV Reseller Panel Features */}
      <section
        id="panel-features"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              Strong 8K IPTV Reseller Panel Features
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              The Strong 8K IPTV reseller panel brings important reseller activities together. You can use the available dashboard tools to organise customers, manage credits, and keep track of subscription activity.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Feature</th>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>How It Helps Your Business</th>
                  </tr>
                </thead>
                <tbody>
                  {PANEL_FEATURES.map((item) => (
                    <tr key={item.feature} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>{item.feature}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>{item.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* How Does the Strong 8K Reseller Panel Work? */}
      <section
        id="how-it-works"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2
              className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
              style={{ color: "var(--hero-heading)" }}
            >
              How Does the Strong 8K Reseller Panel Work?
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Getting started with the Strong 8K reseller panel involves choosing your credit package, confirming the reseller terms, and receiving your panel access after payment confirmation. Here is how the process works:
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((step, index) => (
              <ScrollReveal key={step.step} direction="up" delay={0.04 * index} once className="h-full">
                <div className="flex h-full flex-col rounded-2xl border p-6" style={cardStyle}>
                  <span className="inline-block w-fit rounded-lg px-2.5 py-1 text-xs font-bold text-black" style={{ background: "var(--grad-brand)" }}>
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold" style={{ color: "var(--hero-heading)" }}>
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7]" style={{ color: "var(--hero-muted)" }}>
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <FadeIn delay={0.2} className="mt-10 text-center sm:text-left">
            <Link
              href={enquiryWhatsApp("reseller-pricing")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-brand px-7 py-4 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              Activate Your Strong 8K Reseller Panel
            </Link>
          </FadeIn>
        </Container>
      </section>

      {/* Activate Your Strong8K Reseller Panel With Your Email and Username */}
      <section
        id="activation"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <div className="rounded-2xl border p-7 sm:p-10 lg:p-12" style={cardStyle}>
            <FadeIn delay={0.05}>
              <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl" style={{ color: "var(--hero-heading)" }}>
                Activate Your Strong8K Reseller Panel With Your Email and Username
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-[1.75] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
                Ready to start your reseller journey? You can request Strong8K reseller panel activation by contacting our team with your preferred credit quantity and account details.
              </p>
            </FadeIn>

            <div className="mt-8">
              <h3 className="text-lg font-bold sm:text-xl" style={{ color: "var(--hero-heading)" }}>
                To make the activation process easier, prepare the following information:
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {PREPARATION_INFO.map((item) => (
                  <li key={item.label} className="rounded-xl border p-4 text-xs leading-[1.65] sm:text-sm" style={{ borderColor: "rgba(212, 168, 75, 0.45)", backgroundColor: "rgba(255, 255, 255, 0.02)" }}>
                    <strong style={{ color: "var(--hero-heading)" }}>{item.label}:</strong>{" "}
                    <span style={{ color: "var(--hero-muted)" }}>{item.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                Our team will confirm the available options, current price, payment instructions, and activation details.
              </p>
            </div>

            <div className="mt-8 border-t pt-8" style={{ borderColor: "var(--feature-card-border)" }}>
              <h3 className="text-lg font-bold sm:text-xl" style={{ color: "var(--hero-heading)" }}>
                How to request activation:
              </h3>
              <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {REQUEST_ACTIVATION_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-center gap-3 text-xs sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-black" style={{ background: "var(--grad-brand)" }}>
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <FadeIn delay={0.16} className="mt-8">
              <Link
                href={enquiryWhatsApp("reseller-pricing")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-brand px-7 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110"
                style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
              >
                Request Reseller Panel Activation
              </Link>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Add Your Own Branding With Strong 8K White-Label Options */}
      <section
        id="white-label"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Add Your Own Branding With Strong 8K White-Label Options
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Want to operate your reseller business under your own brand? Ask about the available white-label arrangements for the Strong 8K panel. Depending on the configuration available, you can discuss personal domains, branded panel URLs, VPS arrangements, and customer-facing service addresses.
            </p>
          </FadeIn>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {WHITE_LABEL_BLOCKS.map((item) => (
              <article key={item.title} className="rounded-2xl border p-6 sm:p-7" style={cardStyle}>
                <h3 className="text-lg font-bold" style={{ color: "var(--hero-heading)" }}>
                  {item.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-[1.75]" style={{ color: "var(--hero-muted)" }}>
                  {item.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <FadeIn delay={0.18} className="mt-8 text-center sm:text-left">
            <Link
              href={enquiryWhatsApp("reseller-pricing")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-brand px-6 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110"
              style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
            >
              Ask About White-Label Reseller Options
            </Link>
          </FadeIn>
        </Container>
      </section>

      {/* Offer Your Customers the Available Strong 8K Content */}
      <section
        id="content-catalogue"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Offer Your Customers the Available Strong 8K Content
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              As a Strong 8K IPTV reseller, you can offer customers access to the service&apos;s available entertainment catalogue, subject to the applicable subscription terms and content availability.
            </p>
            <p className="mt-2 text-sm font-semibold" style={{ color: "var(--hero-heading)" }}>
              The published service catalogue includes:
            </p>
          </FadeIn>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATALOGUE_ITEMS.map((item) => (
              <div key={item.title} className="rounded-2xl border p-5" style={cardStyle}>
                <h3 className="text-base font-bold" style={{ color: "var(--hero-heading)" }}>
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.65] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <FadeIn delay={0.16} className="mt-8">
            <p className="text-xs leading-[1.7] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
              Before promising a particular channel, local station, language, movie, or live event, confirm its current availability. Streaming quality and playback features can also vary by device, location, programme, and internet connection.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Strong 8K Reseller Panel vs Regular IPTV Subscription */}
      <section
        id="comparison"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Strong 8K Reseller Panel vs Regular IPTV Subscription
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              A regular IPTV subscription is intended for personal entertainment, while a reseller panel is designed for managing customer subscriptions.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Regular IPTV Subscription</th>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Strong 8K Reseller Panel</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>{row.regular}</td>
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-accent)" }}>{row.reseller}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-[1.7] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
              If you want to watch IPTV personally, a regular subscription may be sufficient. If you want to manage customer subscriptions as a business, ask about Strong 8K reseller access.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Simple and Flexible Strong 8K Credit System */}
      <section
        id="credit-system"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Simple and Flexible Strong 8K Credit System
            </h2>
            <div className="mt-4 max-w-3xl space-y-3 text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              <p>
                The Strong 8K credit system allows resellers to manage eligible customer subscriptions using the credits available in their panel.
              </p>
              <p>
                You purchase a credit package and use the balance according to the applicable subscription structure. The number of customer accounts you can create depends on the credit deductions for each subscription duration and connection allowance.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <h3 className="mb-4 text-lg font-bold tracking-tight sm:text-xl" style={{ color: "var(--hero-heading)" }}>
              How Strong 8K Credits Work
            </h3>
            <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>Step</th>
                    <th className="px-5 py-3.5 font-bold" style={{ color: "var(--hero-heading)" }}>What You Need to Do</th>
                  </tr>
                </thead>
                <tbody>
                  {CREDIT_STEPS.map((row) => (
                    <tr key={row.step} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>{row.step}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-8">
            <h3 className="text-lg font-bold sm:text-xl" style={{ color: "var(--hero-heading)" }}>
              Why Use a Credit-Based System?
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {WHY_CREDITS_POINTS.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 text-xs sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                  <span className="font-bold" style={{ color: "var(--hero-accent)" }}>✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border p-4 text-xs leading-[1.7] sm:text-sm" style={{ borderColor: "var(--feature-card-border)", color: "var(--hero-muted)", backgroundColor: "rgba(255, 255, 255, 0.02)" }}>
              <strong style={{ color: "var(--hero-heading)" }}>Important:</strong> Confirm the exact credit deduction for each subscription duration and connection allowance before making a sale. Credit usage, expiry conditions, and wholesale terms should be checked with support before purchasing.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Calculate Your Strong 8K Reseller Costs, Selling Prices and Profit Margin */}
      <section
        id="profit-calculator"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Calculate Your Strong 8K Reseller Costs, Selling Prices and Profit Margin
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Before choosing a reseller package, understand how much each customer subscription may cost you. A simple calculation can help you set retail prices, estimate expenses, and review your potential margin. The actual cost depends on the current credit price and the number of credits deducted for each subscription type.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-8">
            <h3 className="text-xl font-bold" style={{ color: "var(--hero-heading)" }}>
              How to Calculate Your IPTV Reseller Costs
            </h3>
            <p className="mt-2 text-sm" style={{ color: "var(--hero-muted)" }}>
              Use these basic formulas:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CALCULATION_FORMULAS.map((item) => (
                <div key={item.name} className="rounded-xl border p-4" style={{ borderColor: "var(--feature-card-border)", backgroundColor: "var(--feature-card-bg)" }}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--hero-accent)" }}>{item.name}</p>
                  <p className="mt-1.5 font-mono text-xs leading-[1.65] sm:text-sm" style={{ color: "var(--hero-heading)" }}>{item.formula}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.14} className="mt-10">
            <h3 className="text-xl font-bold" style={{ color: "var(--hero-heading)" }}>
              Example of a Reseller Cost Calculation
            </h3>
            <p className="mt-2 text-sm" style={{ color: "var(--hero-muted)" }}>
              The following is an illustrative example only. It does not represent Strong8K&apos;s current credit price or actual subscription deductions.
            </p>
            <div className="mt-4 max-w-lg overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-3 font-bold" style={{ color: "var(--hero-heading)" }}>Calculation Detail</th>
                    <th className="px-5 py-3 font-bold" style={{ color: "var(--hero-heading)" }}>Example</th>
                  </tr>
                </thead>
                <tbody>
                  {CALCULATION_EXAMPLE_ROWS.map((row) => (
                    <tr key={row.detail} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-2.5" style={{ color: "var(--hero-muted)" }}>{row.detail}</td>
                      <td className="px-5 py-2.5 font-semibold" style={{ color: "var(--hero-heading)" }}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs" style={{ color: "var(--hero-muted)" }}>
              Your actual figures will depend on the confirmed package price, credit deductions, and other expenses.
            </p>
          </FadeIn>

          <FadeIn delay={0.18} className="mt-10">
            <h3 className="text-lg font-bold sm:text-xl" style={{ color: "var(--hero-heading)" }}>
              What Should You Include in Your Calculation?
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {WHAT_TO_INCLUDE.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs leading-[1.55] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
                  <span className="font-bold" style={{ color: "var(--hero-accent)" }}>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 text-xs leading-[1.7] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
              <p>
                A larger package may have a different cost per credit. Always use the latest confirmed quote when calculating your customer prices.
              </p>
              <p>
                <strong style={{ color: "var(--hero-heading)" }}>Remember:</strong> A reseller panel provides management tools, not guaranteed customers or earnings. Your actual results depend on your pricing, expenses, customer demand, and business operations.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href={enquiryWhatsApp("reseller-pricing")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-brand px-6 py-3.5 text-[14px] font-bold text-black transition-all duration-200 hover:brightness-110"
                style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}
              >
                Contact Us for Current Credit Prices
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* How to Grow Your Strong 8K Reseller Business */}
      <section
        id="grow-business"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              How to Grow Your Strong 8K Reseller Business
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              Building a successful reseller business takes more than purchasing credits. You also need a clear offer, organised customer records, reliable communication, and a good understanding of your customers&apos; requirements. Here are a few practical ways to manage and grow your business.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Business Practice</th>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>How It Helps</th>
                  </tr>
                </thead>
                <tbody>
                  {BUSINESS_PRACTICES.map((row) => (
                    <tr key={row.practice} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>{row.practice}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>{row.help}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-10 rounded-2xl border p-6 sm:p-8" style={cardStyle}>
            <h3 className="text-xl font-bold" style={{ color: "var(--hero-heading)" }}>
              How to Become the Best Strong 8K Reseller
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-[1.75]" style={{ color: "var(--hero-muted)" }}>
              <p>
                A well-organised reseller focuses on customer experience as much as sales. Keep your pricing transparent, respond to questions, explain device compatibility, and avoid promising channels or features that have not been confirmed.
              </p>
              <p>
                As your business grows, review your credit usage and operating costs regularly. This will help you decide whether your current package still matches your requirements.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Who Is the Strong 8K IPTV Reseller Panel For? */}
      <section
        id="who-is-it-for"
        className="relative isolate overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "var(--hero-base)" }}
      >
        <Container className="relative z-10">
          <FadeIn delay={0.05}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Who Is the Strong 8K IPTV Reseller Panel For?
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-[1.8] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              The Strong 8K IPTV reseller panel may suit different types of businesses and individuals interested in managing authorised IPTV subscriptions.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-8">
            <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Reseller Type</th>
                    <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>How the Panel Can Help</th>
                  </tr>
                </thead>
                <tbody>
                  {TARGET_AUDIENCE.map((row) => (
                    <tr key={row.type} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                      <td className="px-5 py-3.5 font-semibold" style={{ color: "var(--hero-heading)" }}>{row.type}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--hero-muted)" }}>{row.help}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-[1.7] sm:text-sm" style={{ color: "var(--hero-muted)" }}>
              Whether you are an individual Strong 8K seller or managing a larger business, contact our team to check which reseller option is suitable for your requirements.
            </p>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
