"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Container, Section } from "@/components/ui/Layout";
import { Eyebrow } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { FormField, Input, Select, Textarea } from "@/components/ui/FormControls";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl, STUDIO_CONTACT } from "@/data/site";

/**
 * Final Conversion CTA & Direct Contact Hub (#contact)
 *
 * Designed so any visitor can either call +91 90306 53454 in one tap,
 * open WhatsApp, book a 30-min slot, or submit a concise project brief.
 */
export function ContactSection() {
  const { openBooking } = useBooking();

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [service, setService] = React.useState("Custom Website Development");
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(STUDIO_CONTACT.phoneDisplay).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please provide your name and phone number so we can get back to you.");
      return;
    }
    setError("");
    setSent(true);
  };

  const whatsappBriefUrl = buildWhatsAppUrl(
    `Hi KRYPTON! I'm ${name || "a prospective client"} (${phone}). I'm interested in ${service}.${message ? ` Project details: ${message}` : ""}`
  );

  return (
    <Section id="contact" surface="white" spacing="default" className="scroll-mt-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[20px] border border-border-strong bg-navy text-ink-inverse shadow-[var(--shadow-md)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 kr-hairline-grid-dark opacity-50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-85"
            />

            <div className="relative grid grid-cols-1 gap-10 p-7 sm:p-11 lg:grid-cols-12 lg:gap-12 lg:p-14">
              {/* LEFT: Immediate Call, WhatsApp & Discovery Booking */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <Eyebrow index="08" tone="dark" className="mb-5">
                    Start a Conversation
                  </Eyebrow>
                  <h2 className="type-section text-ink-inverse">
                    Ready to build a website your customers trust on sight?
                  </h2>
                  <p className="type-body-lg mt-5 max-w-[46ch] text-ink-inverse-secondary">
                    Skip the complicated sales process. Call us directly, send a
                    quick WhatsApp message, or book a focused 30-minute discovery
                    call.
                  </p>
                </div>

                {/* Direct Contact Cards */}
                <div className="mt-9 space-y-3.5">
                  {/* Direct Phone Block */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-white/15 bg-white/[0.04] p-5">
                    <div>
                      <p className="type-meta text-[10.5px] text-accent-blue">
                        DIRECT STUDIO PHONE
                      </p>
                      <a
                        href={STUDIO_CONTACT.phoneHref}
                        className="mt-1 block font-display text-[24px] font-medium tracking-[-0.02em] text-white transition-colors hover:text-accent-blue sm:text-[27px]"
                      >
                        {STUDIO_CONTACT.phoneDisplay}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={STUDIO_CONTACT.phoneHref}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        aria-label="Copy phone number"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ink-inverse-secondary transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Quick WhatsApp + Modal Scheduler Row */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      href={STUDIO_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-[10px] border border-white/12 bg-white/[0.03] px-5 py-4 transition-colors hover:border-accent-blue/50 hover:bg-white/[0.07]"
                    >
                      <span className="flex items-center gap-3">
                        <MessageCircle className="h-4 w-4 text-accent-blue" />
                        <span className="text-[14px] font-medium text-white">
                          Chat on WhatsApp
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-inverse-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>

                    <button
                      type="button"
                      onClick={() => openBooking()}
                      className="group flex items-center justify-between rounded-[10px] border border-white/12 bg-white/[0.03] px-5 py-4 text-left transition-colors hover:border-accent-blue/50 hover:bg-white/[0.07] cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-accent-blue" />
                        <span className="text-[14px] font-medium text-white">
                          Pick a Call Slot
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-inverse-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT: Clean Project Brief Form (Light Card Inside Dark Anchor) */}
              <div className="rounded-[12px] border border-border bg-canvas p-6 text-ink-primary sm:p-8 lg:col-span-6">
                {sent ? (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success text-white">
                      <Check className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-display text-[22px] font-medium text-ink-primary">
                      Thank you, {name}!
                    </h3>
                    <p className="mt-2 max-w-[38ch] text-[14px] leading-relaxed text-ink-secondary">
                      Your project brief for{" "}
                      <strong className="font-medium text-ink-primary">{service}</strong>{" "}
                      is ready. Send it straight to our WhatsApp for immediate
                      attention or call us directly.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappBriefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[14px] font-medium text-white transition-colors hover:bg-accent"
                      >
                        <MessageCircle className="h-4 w-4 text-accent-blue" />
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() => {
                          setSent(false);
                          setMessage("");
                        }}
                      >
                        Edit Brief
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="border-b border-border pb-4">
                      <h3 className="font-display text-[20px] font-medium text-ink-primary">
                        Tell Us About Your Project
                      </h3>
                      <p className="mt-1 text-[13px] text-ink-secondary">
                        Takes 30 seconds — we&apos;ll call you back with clear next steps.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField id="contact-name" label="Your Name" required>
                        <Input
                          id="contact-name"
                          placeholder="Full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </FormField>

                      <FormField id="contact-phone" label="Phone / WhatsApp" required>
                        <Input
                          id="contact-phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </FormField>
                    </div>

                    <FormField id="contact-service" label="Primary Need">
                      <Select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                      >
                        <option value="Custom Website Development">
                          Custom Website Development
                        </option>
                        <option value="Website Redesign & Speed Upgrade">
                          Website Redesign &amp; Speed Upgrade
                        </option>
                        <option value="E-Commerce Development">
                          E-Commerce Development
                        </option>
                        <option value="Custom Web Application">
                          Custom Web Application
                        </option>
                        <option value="AI Solutions & Business Automation">
                          AI Solutions &amp; Business Automation
                        </option>
                        <option value="SEO & Digital Growth">
                          SEO &amp; Digital Growth
                        </option>
                      </Select>
                    </FormField>

                    <FormField
                      id="contact-brief"
                      label="Project Goal (Optional)"
                      hint="Share your current website link, timeline, or idea."
                    >
                      <Textarea
                        id="contact-brief"
                        rows={3}
                        placeholder="e.g. We need a fast, modern company website that helps new customers understand our services and call us easily..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </FormField>

                    {error && (
                      <p role="alert" className="text-[12.5px] font-medium text-error">
                        {error}
                      </p>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Request a Callback
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
