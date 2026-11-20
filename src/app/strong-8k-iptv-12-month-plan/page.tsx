import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BlogFeaturedImage } from "@/components/blog/blog-featured-image";
import { HeroReveal } from "@/components/animation/hero-reveal";
import { FadeIn } from "@/components/animation/fade-in";
import { RevealParts } from "@/components/animation/reveal-parts";
import { createPageMetadata, enquiryWhatsApp } from "@/lib/site";
import { routes } from "@/lib/routes";
import { getBlogBySlug } from "@/data/blogs";

const post = getBlogBySlug("strong-8k-iptv-12-month-plan")!;

export const metadata: Metadata = createPageMetadata({
  title: post.metaTitle,
  description: post.description,
  path: post.path,
});

const cardStyle = {
  backgroundColor: "var(--feature-card-bg)",
  borderColor: "var(--feature-card-border)",
  boxShadow: "var(--feature-card-shadow)",
} as const;

const buttonClass =
  "inline-flex items-center justify-center rounded-xl bg-gradient-brand px-6 py-3.5 text-[13px] font-bold text-black transition-all hover:brightness-110 sm:text-[15px]";

const COMPARE_ROWS = [
  ["Subscription period", "One month", "Twelve months"],
  ["Renewal frequency", "More frequent", "Less frequent"],
  ["Initial payment", "Usually lower", "Usually higher"],
  ["Long-term planning", "Requires regular renewal planning", "Easier to plan for a year"],
  ["Best suited for", "Short-term users and first-time testers", "Regular IPTV viewers"],
  ["Commitment", "Shorter", "Longer"],
] as const;

const CONTENT_INTERESTS = [
  "Sports and live events",
  "International television",
  "News and current affairs",
  "Movies and entertainment",
  "General television programming",
] as const;

const DEVICES = [
  "Amazon Firestick",
  "Android TV",
  "Android TV boxes",
  "Compatible Smart TVs",
  "Android smartphones",
  "iPhones and iPads",
] as const;

const SUITABLE_IF = [
  "You regularly watch IPTV at home.",
  "You prefer longer subscription periods.",
  "You want to reduce the number of renewal arrangements.",
  "You have already tested the service.",
  "Your devices are compatible with the required IPTV player.",
  "You are comfortable with the subscription terms and upfront payment.",
] as const;

const PAYMENT_METHODS = [
  "Credit and debit cards",
  "Stripe invoice or payment link",
  "Apple Pay",
  "Google Pay",
  "Bank transfer",
  "PayPal",
  "Cryptocurrency and USDT",
  "Remitly",
] as const;

const CHECK_ROWS = [
  ["Total subscription price", "Helps you understand the full upfront cost"],
  ["Subscription duration", "Confirms the 12-month validity period"],
  ["Activation date", "Establishes when your subscription begins"],
  ["Supported devices", "Ensures compatibility with your equipment"],
  ["Simultaneous connections", "Confirms how many devices can stream at once"],
  ["Renewal conditions", "Helps you understand what happens after expiry"],
  ["Payment confirmation", "Provides a record of your transaction"],
  ["Customer support", "Gives you a contact point if you need assistance"],
] as const;

const WHY_POINTS = [
  {
    title: "Free trial option",
    body: "You can contact the team to request a trial before selecting a longer subscription.",
  },
  {
    title: "Multiple payment options",
    body: "Payment methods may include cards, Stripe, Apple Pay, Google Pay, PayPal, bank transfer, and other supported options.",
  },
  {
    title: "WhatsApp assistance",
    body: "You can contact the team to discuss subscription choices and payment instructions.",
  },
  {
    title: "Compatible device options",
    body: "You can explore using the subscription with a suitable IPTV player on supported devices.",
  },
  {
    title: "Longer subscription option",
    body: "If you prefer a yearly arrangement, ask the team about the available 12-month subscription.",
  },
] as const;

const FAQS = [
  {
    q: "1. What is the Strong 8K IPTV 12-month subscription?",
    a: "It is a yearly subscription option for users who prefer a longer IPTV subscription period instead of arranging access every month. Contact Strong8K to confirm its current price and terms.",
  },
  {
    q: "2. Is Strong 8K IPTV 1 year better than a monthly plan?",
    a: "A yearly plan may be more convenient for regular IPTV users because it involves fewer renewal arrangements. A monthly plan may be more suitable for beginners or people who need short-term access.",
  },
  {
    q: "3. How can I buy a Strong IPTV 8K 12 month subscription?",
    a: "Visit the official Strong8K website and contact the team through WhatsApp. Request a trial, confirm the yearly subscription price, select a payment method, and follow the activation instructions.",
  },
  {
    q: "4. Can I try Strong8K before buying a 12-month plan?",
    a: "Yes, Strong8K offers a free trial that you can request through its contact option. It is a good idea to test compatibility and explore the service before choosing a longer subscription.",
  },
  {
    q: "5. Does Strong 8K offer a 12-month IPTV subscription?",
    a: "You can contact Strong8K to ask about its current 12-month subscription availability, pricing, and conditions. Confirm the details before making payment.",
  },
  {
    q: "6. What devices can I use with a Strong 8K IPTV subscription?",
    a: "You may be able to use compatible IPTV players on devices such as Firestick, Android TV, Android TV boxes, supported Smart TVs, smartphones, and tablets. Application availability depends on the device.",
  },
  {
    q: "7. Can I pay for a Strong 8K 12-month plan using a card?",
    a: "Strong8K offers payment methods that may include credit and debit cards through supported payment options. Stripe invoices and payment links may also be available on request. Confirm the options for your location with the team.",
  },
  {
    q: "8. Does a Strong 8K 1-year subscription renew automatically?",
    a: "Do not assume automatic renewal is included. Ask the support team to confirm the renewal process, expiry date, and any applicable conditions before purchasing.",
  },
  {
    q: "9. Can I use my Strong IPTV 8K subscription on multiple devices?",
    a: "Device setup and simultaneous connections are different. The number of devices that can stream at the same time depends on your subscription allowance. Confirm the connection limit before purchasing.",
  },
  {
    q: "10. How do I get help after purchasing Strong8K?",
    a: "You can contact the Strong8K team through the WhatsApp or official email contact details provided on its website for assistance with subscription and setup questions.",
  },
] as const;

export default function Strong8kIptv12MonthPlanPage() {
  return (
    <main className="relative flex flex-col">
      <Header />
      <Breadcrumbs
        items={[
          { name: "Home", path: routes.home },
          { name: "Blogs", path: routes.blogs },
          { name: post.navLabel, path: post.path },
        ]}
      />

      <section className="relative isolate overflow-hidden pb-10 pt-32 sm:pt-36">
        <Container className="relative z-10 max-w-4xl">
          <HeroReveal delay={0.05}>
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
              style={{ borderColor: "var(--hero-pill-border)", backgroundColor: "transparent" }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--hero-accent)" }} />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--hero-accent)" }}>
                Annual Plan Guide
              </span>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.1}>
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[42px]" style={{ color: "var(--hero-heading)" }}>
              Is the Strong 8K IPTV 12-Month Subscription or Plan Worth It? Benefits, Value and Buying Tips
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.16}>
            <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px] md:text-base" style={{ color: "var(--hero-muted)" }}>
              <p>
                Choosing the right IPTV subscription is important if you want convenient access to live television and on-demand entertainment throughout the year. While monthly subscriptions offer flexibility, a longer plan can be a practical option for people who already know what they want from their streaming service.
              </p>
              <p>
                The Strong 8K IPTV 12 months option is worth considering if you want a longer subscription period without having to arrange a new subscription every month. It can suit regular IPTV viewers who prefer to plan their entertainment for the year and avoid frequent renewals.
              </p>
              <p>
                But is a Strong 8K IPTV 1-year subscription the right choice for you? What should you check before purchasing, and how can you get started?
              </p>
              <p>
                This guide explains the benefits of a 12-month plan, important buying considerations, device compatibility, payment options, and the steps to explore Strong8K before committing.
              </p>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.22}>
            <BlogFeaturedImage src={post.image} alt={post.imageAlt} />
          </HeroReveal>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Why Consider a Strong IPTV 8K Subscription for 12 Months?
            </h2>
          </FadeIn>
          <p className="mt-6 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            A 12-month subscription is designed for users who prefer long-term access rather than repeatedly purchasing shorter plans. Instead of making a new subscription decision every month, you can arrange your service for a longer period.
          </p>
          <p className="mt-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Here are some reasons why users consider a Strong IPTV 8K subscription for one year.
          </p>

          <div className="mt-8 space-y-4">
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>1. Convenience Throughout the Year</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>One of the main benefits of a longer subscription is convenience. Monthly renewals can become repetitive, especially when you use IPTV regularly.</p>
                <p>With a Strong 8K 12 month subscription, you can arrange your viewing service for a longer period, subject to the plan&apos;s terms. This means fewer renewal arrangements during the subscription period.</p>
                <p>It can be particularly convenient for people who watch live television, sports, entertainment, and on-demand content regularly.</p>
              </div>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>2. Less Frequent Renewal Management</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>A monthly plan requires you to check its expiry date and arrange payment more frequently.</p>
                <p>A Strong 8K 1 year subscription reduces the frequency of these renewal tasks. Once your annual subscription is activated, you can focus on using the service rather than arranging a new monthly payment.</p>
                <p>Always check the exact activation date and expiry date provided by the support team.</p>
              </div>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>3. A Practical Option for Regular IPTV Viewers</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>If you already use IPTV as part of your daily entertainment routine, a longer subscription may make more sense than repeatedly purchasing short-term access.</p>
                <p>For example, you might regularly use IPTV on your Firestick, Android TV, Smart TV, or Android device. A 12-month option can help you plan your entertainment expenses and subscription period in advance.</p>
              </div>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>4. Explore the Service Before Choosing a Longer Plan</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>A year-long subscription is a commitment, so it is sensible to understand the service before paying.</p>
                <p>Strong8K offers a free trial that interested users can request through its WhatsApp contact option. You can use this opportunity to explore the service, check compatibility, and discuss your requirements with the team.</p>
                <p>Testing the service first can help you make a more informed decision.</p>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Strong 8K IPTV 12 Months vs Monthly Subscription
            </h2>
          </FadeIn>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <RevealParts>
              <p>Should you choose a monthly subscription or a full-year plan?</p>
              <p>The right option depends on your viewing habits, budget, and how long you intend to use IPTV.</p>
            </RevealParts>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--feature-card-border)", backgroundColor: "rgba(212,168,75,0.08)" }}>
                  <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Comparison factor</th>
                  <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Monthly subscription</th>
                  <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>12-month subscription</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map(([factor, monthly, yearly]) => (
                  <tr key={factor} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <td className="px-5 py-4 font-semibold" style={{ color: "var(--hero-heading)" }}>{factor}</td>
                    <td className="px-5 py-4" style={{ color: "var(--hero-muted)" }}>{monthly}</td>
                    <td className="px-5 py-4" style={{ color: "var(--hero-muted)" }}>{yearly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>A monthly subscription may be suitable if you are trying IPTV for the first time or only need temporary access.</p>
            <p>However, if you have tested the service and are satisfied with its performance, a Strong 8K IPTV 12 month option may be more convenient.</p>
            <p>Before purchasing, compare the actual prices of the available plans. A 12-month subscription is not automatically cheaper unless its confirmed price provides a better overall value.</p>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              What Can You Expect from a Strong 8K IPTV Subscription?
            </h2>
          </FadeIn>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>When choosing an IPTV provider, the subscription duration is only one consideration. You should also understand what the service offers and whether it suits your entertainment requirements.</p>
            <p>Strong8K is an IPTV subscription service for users interested in accessing television and video content through compatible devices and IPTV players.</p>
            <p>Before subscribing, consider these important factors:</p>
          </div>

          <div className="mt-8 space-y-4">
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>Live TV and Entertainment</h3>
              <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>If you regularly watch television, check whether the available channel selection includes the categories you prefer.</p>
              <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>Think about your viewing interests, such as:</p>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                {CONTENT_INTERESTS.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>Channel availability can vary, so confirm the current content selection before purchasing.</p>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>Video-on-Demand Content</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>Video-on-demand (VOD) allows users to select available movies and television programmes rather than following a live broadcast schedule.</p>
                <p>If you frequently watch movies and series, ask about the current VOD library and available content categories.</p>
              </div>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>Streaming Quality</h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                <p>Streaming quality depends on several factors, including the content source, device, application, and internet connection.</p>
                <p>For a better experience, use a stable broadband connection and a compatible streaming device. If you want to watch high-resolution content, make sure your television and internet connection can support it.</p>
              </div>
            </article>
            <article className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
              <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>Device Compatibility</h3>
              <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>Before choosing a Strong IPTV 8K subscription, check whether your preferred device supports a compatible IPTV player.</p>
              <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>Common device categories include:</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {DEVICES.map((item) => (
                  <li key={item} className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "rgba(212,168,75,0.45)", color: "var(--hero-muted)" }}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>The IPTV player is generally a separate application. You need the appropriate subscription credentials to connect it to the service.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Is Strong 8K IPTV 1 Year Suitable for You?
            </h2>
          </FadeIn>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>A yearly subscription is not necessarily the best choice for every user. It depends on how frequently you watch IPTV and how confident you are about using the service.</p>
            <p>A Strong 8K IPTV 1 year plan may suit you if:</p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SUITABLE_IF.map((item) => (
              <li key={item} className="rounded-xl border px-4 py-3 text-sm leading-[1.7]" style={{ borderColor: "rgba(212,168,75,0.45)", color: "var(--hero-muted)" }}>{item}</li>
            ))}
          </ul>
          <div className="mt-8 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>On the other hand, a shorter subscription may be more appropriate if you are new to IPTV, have not tested the service, or only need temporary access.</p>
            <p>The best approach is to request a trial, check the service, and then decide whether the annual option matches your needs.</p>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              How to Buy a Strong IPTV 8K 12 Month Subscription
            </h2>
          </FadeIn>
          <p className="mt-6 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Strong8K uses a contact-based subscription process. You can discuss your requirements with the team through WhatsApp instead of relying on an automated website checkout.
          </p>
          <p className="mt-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>Here is how the process works.</p>

          <div className="mt-8 space-y-5">
            {[
              { n: "1", t: "Visit the Official Strong8K Website", b: ["Go to 8k-strong.us and use the available contact option to reach the team."] },
              { n: "2", t: "Request a Free Trial", b: ["Before choosing a longer subscription, ask about the available free trial.", "A trial gives you an opportunity to explore the service and check whether it works with your preferred device."] },
              { n: "3", t: "Ask About the 12-Month Plan", b: ["Tell the team that you are interested in a Strong IPTV 8K subscription 12 month option.", "Ask for the current price, subscription duration, activation details, and any applicable terms.", "You should also confirm whether the plan includes the features and connection allowance you require."] },
              { n: "4", t: "Select a Payment Method", b: ["Strong8K provides payment options that may include the methods listed below.", "Available methods can depend on your location. Confirm the available option with the support team before paying.", "If you prefer a Stripe invoice, you can request one by providing your name and email address. The invoice or payment link can then be sent to you."] },
              { n: "5", t: "Complete Payment and Share Confirmation", b: ["After selecting your payment method, complete the payment according to the instructions.", "Share the payment confirmation with the Strong8K team through WhatsApp so they can verify it."] },
              { n: "6", t: "Receive Your Subscription Details", b: ["After payment verification, the team will arrange subscription activation and provide the relevant login information.", "You can then enter your details into a compatible IPTV player and begin using the service."] },
            ].map((step) => (
              <article key={step.n} className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-black" style={{ background: "var(--grad-brand)" }}>{step.n}</span>
                  <h3 className="text-lg font-bold" style={{ color: "var(--hero-heading)" }}>{step.t}</h3>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>
                  {step.b.map((p) => <p key={p}>{p}</p>)}
                </div>
                {step.n === "4" ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {PAYMENT_METHODS.map((item) => (
                      <li key={item} className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "rgba(212,168,75,0.45)", color: "var(--hero-muted)" }}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Strong 8K 12 Month: What Should You Check Before Paying?
            </h2>
          </FadeIn>
          <p className="mt-6 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            Before purchasing a yearly subscription, take a few minutes to confirm the important details.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--feature-card-border)" }}>
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--feature-card-border)", backgroundColor: "rgba(212,168,75,0.08)" }}>
                  <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>What to check</th>
                  <th className="px-5 py-4 font-bold" style={{ color: "var(--hero-heading)" }}>Why it matters</th>
                </tr>
              </thead>
              <tbody>
                {CHECK_ROWS.map(([check, why]) => (
                  <tr key={check} style={{ borderBottom: "1px solid var(--feature-card-border)" }}>
                    <td className="px-5 py-4 font-semibold" style={{ color: "var(--hero-heading)" }}>{check}</td>
                    <td className="px-5 py-4" style={{ color: "var(--hero-muted)" }}>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>These checks are especially important for a longer subscription because you are paying for an extended period in advance.</p>
            <p>Do not assume that additional connections, automatic renewal, or specific device limits are included. Ask the team to confirm the exact terms of your selected plan.</p>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Why Choose Strong8K for Your IPTV Subscription?
            </h2>
          </FadeIn>
          <div className="mt-6 space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            <p>Choosing an IPTV service involves more than comparing subscription prices. You also need a straightforward way to ask questions, understand the payment process, and receive assistance when setting up your service.</p>
            <p>Strong8K offers a contact-based process that allows prospective customers to discuss their requirements before purchasing.</p>
            <p>Here are some reasons to consider the service:</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {WHY_POINTS.map((item) => (
              <article key={item.title} className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
                <h3 className="text-base font-bold" style={{ color: "var(--hero-heading)" }}>{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.75]" style={{ color: "var(--hero-muted)" }}>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
            The most important step is to test the service and confirm all subscription details before making your decision.
          </p>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-14 md:py-20" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq) => (
              <article key={faq.q} className="rounded-2xl border p-5 sm:p-6" style={cardStyle}>
                <h3 className="text-base font-bold sm:text-[17px]" style={{ color: "var(--hero-heading)" }}>{faq.q}</h3>
                <p className="mt-3 text-sm leading-[1.8]" style={{ color: "var(--hero-muted)" }}>{faq.a}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--hero-base)" }}>
        <Container className="relative z-10 max-w-4xl">
          <div className="rounded-2xl border px-6 py-10 text-center sm:px-10 sm:py-14" style={cardStyle}>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-[36px]" style={{ color: "var(--hero-heading)" }}>
              Get Started with a Strong 8K IPTV 1-Year Subscription
            </h2>
            <div className="mx-auto mt-6 max-w-2xl space-y-4 text-sm leading-[1.85] sm:text-[15px]" style={{ color: "var(--hero-muted)" }}>
              <p>If you regularly watch IPTV and prefer not to arrange a new subscription every month, a yearly plan may be worth considering.</p>
              <p>A Strong 8K IPTV 1 year option can provide a more convenient subscription arrangement for regular viewers. You can first explore the service through the available trial, check your device compatibility, and discuss the 12-month option with the support team.</p>
              <p>Rather than purchasing without checking the details, take the opportunity to ask about the current price, activation, payment options, and connection allowance.</p>
              <p>
                Visit{" "}
                <Link href={routes.home} className="font-semibold underline" style={{ color: "var(--hero-heading)" }}>Strong8K&apos;s official website</Link>{" "}
                and contact the team through WhatsApp to request your trial and ask about the Strong 8K IPTV 12-month subscription.
              </p>
              <p>Choose a plan that matches your viewing requirements and enjoy a more convenient way to organise your IPTV entertainment throughout the year.</p>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={routes.subscriptionPlans} className={buttonClass} style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}>View Plans</Link>
              <Link href={enquiryWhatsApp("free-trial")} target="_blank" rel="noopener noreferrer" className={buttonClass} style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}>Request Free Trial</Link>
              <Link href={enquiryWhatsApp("renewal")} target="_blank" rel="noopener noreferrer" className={buttonClass} style={{ boxShadow: "var(--hero-cta-primary-shadow)" }}>Ask About 12-Month Plan</Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
