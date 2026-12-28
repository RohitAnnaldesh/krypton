"use client";

import * as React from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { BUDGET_OPTIONS, KRYPTON_CONTACT } from "@/data/krypton";
import { useBooking } from "@/components/context/BookingContext";
import { useToast } from "@/components/context/ToastContext";

interface ContactFormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  budget: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: ContactFormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  budget: "",
  message: "",
  website: "",
};

/**
 * Reusable client trigger button to open the global KRYPTON Discovery Call modal
 * from Server Component pages (/contact, /brand, /services/[slug], /projects/[slug]).
 */
export function BookCallTriggerButton({
  children,
  className,
  source = "subpage",
  service,
}: {
  children: React.ReactNode;
  className?: string;
  source?: string;
  service?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={() => openBooking({ source, service })}
      className={className}
    >
      {children}
    </button>
  );
}

export function ContactForm() {
  const { toast } = useToast();
  const [form, setForm] = React.useState<ContactFormState>(INITIAL_STATE);
  const [errors, setErrors] = React.useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedPayload, setSubmittedPayload] = React.useState<ContactFormState | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = "Tell us a little about what you're building.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.website) return; // silent honeypot drop
    if (!validate()) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 420));
    setSubmitting(false);

    const snapshot = { ...form };
    setSubmittedPayload(snapshot);
    setForm(INITIAL_STATE);
    toast.success(
      "Message received by KRYPTON!",
      "A senior engineer will reply within 1 business day — or ping us directly on WhatsApp."
    );
  };

  const whatsappFollowupUrl = submittedPayload
    ? KRYPTON_CONTACT.getWhatsAppUrl(
        `Hi KRYPTON, I'm ${submittedPayload.name}${
          submittedPayload.company ? ` from ${submittedPayload.company}` : ""
        } (${submittedPayload.email}).${
          submittedPayload.budget ? ` Budget: ${submittedPayload.budget}.` : ""
        } Project note: ${submittedPayload.message}`
      )
    : KRYPTON_CONTACT.getWhatsAppUrl();

  const inputBase =
    "w-full rounded-full bg-[#f4f9ff] border border-[#cfe3ff] px-6 py-4 text-[15px] text-[#071630] placeholder:text-[#647b9c] transition-all focus:bg-white focus:border-[#1665f5] focus:outline-none";

  return (
    <div className="w-full rounded-[32px] border border-[#d6e6fa] bg-white p-6 card-shadow sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot field */}
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${errors.name ? "border-red-400 bg-red-50/40" : ""}`}
          />
          {errors.name && (
            <p className="mt-1.5 pl-4 text-xs font-medium text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="sr-only">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${errors.email ? "border-red-400 bg-red-50/40" : ""}`}
          />
          {errors.email && (
            <p className="mt-1.5 pl-4 text-xs font-medium text-red-500">{errors.email}</p>
          )}
        </div>

        {/* 2-col: Company name + Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className="sr-only">
              Company name
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              placeholder="Company name"
              value={form.company}
              onChange={handleChange}
              className={inputBase}
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="sr-only">
              Phone
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className={inputBase}
            />
          </div>
        </div>

        {/* Select a budget */}
        <div className="relative">
          <label htmlFor="contact-budget" className="sr-only">
            Select a budget
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className={`${inputBase} appearance-none pr-12 cursor-pointer ${
              form.budget ? "text-[#071630]" : "text-[#647b9c]"
            }`}
          >
            <option value="">Select a budget</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option} className="text-[#071630]">
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647b9c]"
            aria-hidden="true"
          />
        </div>

        {/* Message textarea */}
        <div>
          <label htmlFor="contact-message" className="sr-only">
            What can we help you with?
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="What can we help you with?"
            value={form.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            className={`w-full resize-y rounded-[28px] border border-[#cfe3ff] bg-[#f4f9ff] px-6 py-4 text-[15px] text-[#071630] placeholder:text-[#647b9c] transition-all focus:border-[#1665f5] focus:bg-white focus:outline-none ${
              errors.message ? "border-red-400 bg-red-50/40" : ""
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 pl-4 text-xs font-medium text-red-500">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#071630] px-6 py-4 text-[15px] font-medium text-white button-shadow transition-all hover:bg-[#0f2b5c] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {/* Instant Post-Submit Confirmation + Pre-filled WhatsApp Handoff */}
      {submittedPayload && (
        <div
          role="status"
          className="mt-5 rounded-[24px] border border-[#bae6fd] bg-[#f4f9ff] p-5 text-[#071630] animate-fade-in-up"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1665f5]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[15px] font-semibold text-[#071630]">
                Thanks, {submittedPayload.name}! Your brief is in.
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#42597a]">
                Want an even faster response? Send your pre-filled brief directly to our team on WhatsApp.
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappFollowupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#cfe3ff] bg-white px-4 py-2 text-xs font-semibold text-[#071630] transition-colors hover:border-[#9ec5fe] hover:bg-[#e6f1ff]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>
                <a
                  href={KRYPTON_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe3ff] bg-white px-4 py-2 text-xs font-semibold text-[#071630] transition-colors hover:border-[#1665f5] hover:text-[#1665f5]"
                >
                  <span>Call {KRYPTON_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Office Address & Hours with Ice-Blue Icon Wells */}
      <div className="mt-8 space-y-4 border-t border-[#eaf3ff] pt-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf3ff] text-[#1665f5] ring-1 ring-[#cfe3ff]/70">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-[#647b9c]">Address</p>
            <p className="mt-0.5 text-[15px] font-semibold text-[#071630]">
              {KRYPTON_CONTACT.address}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf3ff] text-[#1665f5] ring-1 ring-[#cfe3ff]/70">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-[#647b9c]">Office Hours</p>
            <p className="mt-0.5 text-[15px] font-semibold text-[#071630]">
              {KRYPTON_CONTACT.officeHours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
