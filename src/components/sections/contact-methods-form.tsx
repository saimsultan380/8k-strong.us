"use client";

import { FormEvent, useEffect, useState } from "react";
import { MessageCircle, Mail, AlertTriangle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animation/fade-in";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { siteConfig, whatsappUrl, whatsappUrlWithText } from "@/lib/site";

const PREPARATION_TABLE = [
  {
    type: "Subscription Questions",
    info: "Preferred subscription duration and the information you need about available plans",
  },
  {
    type: "Installation Help",
    info: "Device brand, model, operating system, and IPTV player",
  },
  {
    type: "Login Problems",
    info: "Order reference, application name, and the error message displayed",
  },
  {
    type: "Buffering Issues",
    info: "Device, IPTV player, internet connection type, and when the problem occurs",
  },
  {
    type: "Missing Content",
    info: "Exact channel, movie, or TV show name",
  },
  {
    type: "Free Trial Request",
    info: "Device model and preferred IPTV player",
  },
  {
    type: "Reseller Enquiry",
    info: "Preferred credit package and your reseller requirements",
  },
] as const;

const ENQUIRY_TYPES = [
  "Subscription Questions",
  "Installation Help",
  "Login Problems",
  "Buffering Issues",
  "Missing Content",
  "Free Trial Request",
  "Reseller Enquiry",
  "Renewal",
  "Refund",
];

const DEVICES = [
  "Amazon Firestick & Fire TV",
  "Android TV & Google TV",
  "Android Phone / Tablet",
  "Android TV Box",
  "Samsung Smart TV",
  "LG Smart TV",
  "Other Smart TV",
  "iPhone & iPad",
  "Apple TV",
  "Windows Computer",
  "Mac & MacBook",
  "Roku Device",
  "MAG Box",
  "Other Device",
];

const inputClass =
  "w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--hero-accent)]";
const inputStyle = {
  borderColor: "var(--feature-card-border)",
  color: "var(--hero-heading)",
} as const;

export function ContactMethodsForm() {
  const [submitted, setSubmitted] = useState(false);
  const [replyError, setReplyError] = useState(false);
  const [planNote, setPlanNote] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get("plan");
    const connections = params.get("connections");
    if (plan || connections) {
      setPlanNote(
        [plan ? `Plan: ${plan}` : "", connections ? `Connections: ${connections}` : ""]
          .filter(Boolean)
          .join(", "),
      );
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const whatsapp = String(data.get("whatsapp") || "").trim();
    const device = String(data.get("device") || "").trim();
    const enquiry = String(data.get("enquiry") || "").trim();
    const orderRef = String(data.get("orderRef") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!email && !whatsapp) {
      setReplyError(true);
      return;
    }
    setReplyError(false);

    const text = [
      "Strong 8K IPTV USA Contact Form",
      `Name: ${name}`,
      `Email: ${email || "Not provided"}`,
      `WhatsApp: ${whatsapp || "Not provided"}`,
      `Device: ${device}`,
      `Inquiry: ${enquiry}`,
      orderRef ? `Order Ref: ${orderRef}` : "",
      planNote ? `Selected Plan: ${planNote}` : "",
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappUrlWithText(text), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  };

  return (
    <section
      id="contact-form"
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "var(--hero-base)" }}
    >
      <Container className="relative z-10">
        {/* What Information Should You Include When Contacting Strong 8K? */}
        <FadeIn delay={0.05}>
          <span
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--hero-accent)" }}
          >
            Preparation Checklist
          </span>
          <h2
            className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[42px]"
            style={{ color: "var(--hero-heading)" }}
          >
            What Information Should You Include When Contacting Strong 8K?
          </h2>
          <div
            className="mt-4 max-w-3xl space-y-3 text-sm leading-[1.8] sm:text-[15px]"
            style={{ color: "var(--hero-muted)" }}
          >
            <p>
              Providing the right details helps our team understand your question and guide you more effectively.
            </p>
            <p>
              Before sending your enquiry, prepare the information relevant to your issue.
            </p>
          </div>
        </FadeIn>

        {/* Preparation Table */}
        <ScrollReveal direction="up" delay={0.1} once className="mt-8">
          <div
            className="overflow-hidden rounded-2xl border"
            style={{
              borderColor: "var(--feature-card-border)",
              backgroundColor: "var(--feature-card-bg)",
              boxShadow: "var(--feature-card-shadow)",
            }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      borderColor: "var(--feature-card-border)",
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                    }}
                  >
                    <th
                      className="px-6 py-4 font-bold uppercase tracking-wider text-xs sm:text-sm"
                      style={{ color: "var(--hero-accent)", width: "30%" }}
                    >
                      Enquiry Type
                    </th>
                    <th
                      className="px-6 py-4 font-bold uppercase tracking-wider text-xs sm:text-sm"
                      style={{ color: "var(--hero-heading)" }}
                    >
                      Useful Information to Provide
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--feature-card-border)" }}>
                  {PREPARATION_TABLE.map((row) => (
                    <tr
                      key={row.type}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td
                        className="px-6 py-4 font-semibold text-xs sm:text-sm"
                        style={{ color: "var(--hero-heading)" }}
                      >
                        {row.type}
                      </td>
                      <td
                        className="px-6 py-4 text-xs sm:text-sm leading-relaxed"
                        style={{ color: "var(--hero-muted)" }}
                      >
                        {row.info}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* Security / Privacy Warning */}
        <FadeIn delay={0.15}>
          <div
            className="mt-6 flex items-start gap-3 rounded-xl border p-4 text-xs leading-[1.7] sm:text-sm"
            style={{
              borderColor: "rgba(245, 158, 11, 0.3)",
              backgroundColor: "rgba(245, 158, 11, 0.05)",
              color: "var(--hero-muted)",
            }}
          >
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
            <p>
              For account-related issues, provide your order reference where necessary. Never share your password, payment card number, security code, or private playlist URL through public messages.
            </p>
          </div>
        </FadeIn>

        {/* Contact Methods Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          <ScrollReveal direction="up" delay={0.05} once>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col rounded-2xl border p-6 transition-colors hover:border-[var(--hero-accent)]"
              style={{
                borderColor: "var(--feature-card-border)",
                backgroundColor: "var(--feature-card-bg)",
                boxShadow: "var(--feature-card-shadow)",
              }}
            >
              <MessageCircle
                className="h-6 w-6"
                style={{ color: "var(--hero-accent)" }}
                strokeWidth={1.75}
              />
              <p className="mt-4 text-lg font-bold" style={{ color: "var(--hero-heading)" }}>
                Direct WhatsApp Support
              </p>
              <p className="mt-2 text-sm leading-[1.7]" style={{ color: "var(--hero-muted)" }}>
                WhatsApp: {siteConfig.phone}. Customer support is available 24/7 for fast responses.
              </p>
            </a>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1} once>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex h-full flex-col rounded-2xl border p-6 transition-colors hover:border-[var(--hero-accent)]"
              style={{
                borderColor: "var(--feature-card-border)",
                backgroundColor: "var(--feature-card-bg)",
                boxShadow: "var(--feature-card-shadow)",
              }}
            >
              <Mail
                className="h-6 w-6"
                style={{ color: "var(--hero-accent)" }}
                strokeWidth={1.75}
              />
              <p className="mt-4 text-lg font-bold" style={{ color: "var(--hero-heading)" }}>
                Email Support
              </p>
              <p className="mt-2 text-sm leading-[1.7]" style={{ color: "var(--hero-muted)" }}>
                Email: {siteConfig.email}. Leave out your account password and sensitive payment data.
              </p>
            </a>
          </ScrollReveal>
        </div>

        {/* Interactive Form */}
        <div className="mt-12 rounded-3xl border p-8 md:p-12"
          style={{
            borderColor: "var(--feature-card-border)",
            backgroundColor: "var(--feature-card-bg)",
            boxShadow: "var(--feature-card-shadow)",
          }}
        >
          <FadeIn delay={0.1}>
            <h3
              className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
              style={{ color: "var(--hero-heading)" }}
            >
              Send Your Message to Strong 8K Support
            </h3>
            <p className="mt-3 text-sm leading-[1.75]" style={{ color: "var(--hero-muted)" }}>
              Include the information relevant to your inquiry. Leave out your account password.
            </p>
          </FadeIn>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  Your Name
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className={inputClass}
                  style={inputStyle}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  Email Address
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClass}
                  style={inputStyle}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  WhatsApp / Phone Number
                </span>
                <input
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 716 494 3064"
                  className={inputClass}
                  style={inputStyle}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  Order Reference (If Applicable)
                </span>
                <input
                  name="orderRef"
                  type="text"
                  placeholder="e.g. STR-8K-12345"
                  className={inputClass}
                  style={inputStyle}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  Device & IPTV Player
                </span>
                <select
                  name="device"
                  required
                  defaultValue=""
                  className={inputClass}
                  style={inputStyle}
                >
                  <option value="" disabled>
                    Select your device
                  </option>
                  {DEVICES.map((device) => (
                    <option key={device} value={device} style={{ color: "#000" }}>
                      {device}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                  Enquiry Type
                </span>
                <select
                  name="enquiry"
                  required
                  defaultValue=""
                  className={inputClass}
                  style={inputStyle}
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} style={{ color: "#000" }}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-5 block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--hero-muted)" }}>
                Message & Problem Details
              </span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Describe your question or issue in detail. If technical, include the error message and when it happens."
                className={`${inputClass} resize-y`}
                style={inputStyle}
              />
            </label>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-110 sm:text-[15px]"
                style={{
                  background: "var(--hero-cta-primary-bg)",
                  boxShadow: "var(--hero-cta-primary-shadow)",
                  color: "var(--hero-cta-primary-fg)",
                }}
              >
                <MessageCircle className="h-4 w-4" />
                Open My Enquiry in WhatsApp
              </button>
              {submitted ? (
                <p className="text-sm font-medium" style={{ color: "var(--hero-accent)" }}>
                  Your enquiry is ready in WhatsApp. Send it there to reach our support team.
                </p>
              ) : null}
              {replyError ? (
                <p className="text-sm font-medium" style={{ color: "#ef4444" }}>
                  Please provide an email address or WhatsApp number so we can reply.
                </p>
              ) : null}
            </div>
            {planNote ? (
              <p className="mt-4 text-sm" style={{ color: "var(--hero-heading)" }}>
                This inquiry includes selected details: {planNote}.
              </p>
            ) : null}
            <p className="mt-4 text-xs leading-[1.7]" style={{ color: "var(--hero-muted)" }}>
              This form prepares your message and opens WhatsApp directly. Review the details there before sending them to support.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
