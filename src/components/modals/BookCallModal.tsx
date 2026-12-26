"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { Button } from "@/components/ui/Button";
import { FormField, Input, Select } from "@/components/ui/FormControls";
import { buildWhatsAppUrl, STUDIO_CONTACT } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CALL_DAYS = ["Today", "Tomorrow", "This Week"] as const;
const CALL_WINDOWS = ["Morning (10–1)", "Afternoon (2–5)", "Evening (6–9)"] as const;

export function BookCallModal() {
  const { isOpen, defaultTopic, closeBooking } = useBooking();
  const prefersReduced = useReducedMotion();

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [service, setService] = React.useState(defaultTopic);
  const [day, setDay] = React.useState<(typeof CALL_DAYS)[number]>("Today");
  const [windowSlot, setWindowSlot] =
    React.useState<(typeof CALL_WINDOWS)[number]>("Afternoon (2–5)");
  const [error, setError] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setService(defaultTopic);
  }, [defaultTopic]);

  React.useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  const handleCopyPhone = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(STUDIO_CONTACT.phoneDisplay).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number so we can call you back.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    closeBooking();
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Hi KRYPTON! I'm ${name || "a new client"} (${phone || "calling soon"}). I'd like a 30-min discovery call about ${service} (${day}, ${windowSlot}).`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-call-heading"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-navy/55 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-[6px] border border-border-strong bg-canvas shadow-[var(--shadow-md)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
              <div className="flex items-center gap-3">
                <KryptonLogo variant="mark" tone="dark" size="sm" />
                <div>
                  <h2
                    id="book-call-heading"
                    className="font-display text-[17px] font-medium text-ink-primary"
                  >
                    Book a 30-Min Discovery Call
                  </h2>
                  <p className="text-[12px] text-ink-muted">
                    No pressure · Direct senior conversation
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close booking dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-border bg-canvas text-ink-secondary transition-colors hover:border-ink-primary hover:text-ink-primary cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {/* Instant Direct-Call Strip (Fastest Path for New Customers) */}
              <div className="rounded-[4px] border border-navy bg-navy p-4 text-ink-inverse">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="type-meta text-[10.5px] text-accent-blue">
                      PREFER TO TALK RIGHT NOW?
                    </p>
                    <p className="mt-0.5 font-display text-[19px] font-medium tracking-[-0.01em] text-ink-inverse">
                      {STUDIO_CONTACT.phoneDisplay}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-[13px] font-medium text-white transition-colors hover:bg-accent-hover"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={STUDIO_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 text-[13px] font-medium text-ink-inverse transition-colors hover:border-white/40 hover:bg-white/[0.12]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ink-inverse-secondary transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Callback Scheduler Form */}
              {submitted ? (
                <div className="mt-6 rounded-[4px] border border-success-border bg-success-bg p-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[20px] font-medium text-ink-primary">
                    Callback Request Ready, {name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
                    Preferred slot:{" "}
                    <strong className="font-medium text-ink-primary">
                      {day} · {windowSlot}
                    </strong>{" "}
                    for <strong className="font-medium text-ink-primary">{service}</strong>.
                    Confirm instantly on WhatsApp or call us directly at{" "}
                    <a href={STUDIO_CONTACT.phoneHref} className="font-medium text-accent underline">
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                    .
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1C2236]"
                    >
                      <MessageCircle className="h-4 w-4 text-accent-blue" />
                      <span>Confirm on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Button variant="secondary" size="md" onClick={resetAndClose}>
                      Done
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-ink-muted">
                    <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>OR SCHEDULE A QUICK CALLBACK</span>
                  </div>

                  {/* Quick Day & Time Pill Pickers */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <p className="mb-1.5 text-[12px] font-medium text-ink-secondary">
                        Preferred Day
                      </p>
                      <div className="flex gap-1.5">
                        {CALL_DAYS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDay(d)}
                            className={cn(
                              "flex-1 rounded-[4px] border px-2 py-2 text-[12px] font-medium transition-colors cursor-pointer",
                              day === d
                                ? "border-navy bg-navy text-white"
                                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
                            )}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-1.5 text-[12px] font-medium text-ink-secondary">
                        Time Window
                      </p>
                      <div className="flex gap-1.5">
                        {CALL_WINDOWS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setWindowSlot(slot)}
                            className={cn(
                              "flex-1 rounded-[4px] border px-1.5 py-2 text-[11px] font-medium transition-colors cursor-pointer",
                              windowSlot === slot
                                ? "border-accent bg-accent-soft text-accent"
                                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
                            )}
                          >
                            {slot.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField id="modal-name" label="Your Name" required>
                      <Input
                        id="modal-name"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </FormField>

                    <FormField id="modal-phone" label="Phone / WhatsApp" required>
                      <Input
                        id="modal-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField id="modal-service" label="What are you looking to build?">
                    <Select
                      id="modal-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    >
                      <option value="Custom Website Development">
                        Custom Website Development
                      </option>
                      <option value="Website Redesign & Speed Upgrade">
                        Website Redesign &amp; Speed Upgrade
                      </option>
                      <option value="E-Commerce Storefront">E-Commerce Storefront</option>
                      <option value="Web Application / SaaS">Web Application / SaaS</option>
                      <option value="AI Solutions & Automation">
                        AI Solutions &amp; Automation
                      </option>
                      <option value="UI/UX Design & SEO Growth">
                        UI/UX Design &amp; SEO Growth
                      </option>
                    </Select>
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
                    rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    Request 30-Min Discovery Call
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
