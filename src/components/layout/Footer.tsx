"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import { useToast } from "@/components/context/ToastContext";

const COMPANY_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/playground" },
  { label: "Achievements", href: "/#achievements" },
  { label: "FAQs", href: "/#faq" },
  { label: "Brand", href: "/brand" },
  { label: "Contact", href: "/contact" },
] as const;

const SOCIAL_LINKS = [
  { label: "Email", href: "mailto:hello@krypton.studio", external: false },
  {
    label: "WhatsApp",
    href: "https://wa.me/919030653454?text=Hi%20KRYPTON%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/krypton.studio",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/krypton-studio",
    external: true,
  },
] as const;

/**
 * Watermarked 3-column KRYPTON footer with inline newsletter signup,
 * real KRYPTON contact channels, and cookie preferences trigger.
 */
export function Footer() {
  const { openCookiePrefs } = useBooking();
  const { toast } = useToast();

  const [email, setEmail] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore bot submissions filling the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setEmail("");
      return;
    }

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setEmail("");
    toast.success(
      "You're subscribed to KRYPTON notes!",
      "Occasional product & engineering insights — zero spam."
    );
  };

  return (
    <footer className="relative overflow-hidden bg-[#f5f5f5] px-4 pb-12 pt-16 text-[#50576b] sm:px-8">
      {/* Giant Faint Background KRYPTON Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 flex select-none items-center justify-center overflow-hidden opacity-[0.06]"
      >
        <KryptonLogo variant="watermark" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* 3-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 md:gap-8">
          {/* Col 1: Brand & Blurb */}
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label="KRYPTON — Home"
              className="inline-flex items-center"
            >
              <KryptonLogo variant="inline" size="md" />
            </Link>
            <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-[#50576b]">
              Design and engineering studio building web, mobile and AI products
              for startups and B2B teams.
            </p>
          </div>

          {/* Col 2 Split: Company + Socials */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h4 className="mb-4 text-[14px] font-semibold text-[#151619]">
                Company
              </h4>
              <ul className="space-y-2.5 text-[14px]">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors duration-200 hover:text-[#151619]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-[14px] font-semibold text-[#151619]">
                Socials
              </h4>
              <ul className="space-y-2.5 text-[14px]">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#151619]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#50576b]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#151619]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Newsletter */}
          <div className="md:col-span-4">
            <h4 className="mb-3 text-[14px] font-semibold text-[#151619]">
              Newsletter
            </h4>
            <p className="mb-5 text-[14px] leading-relaxed text-[#50576b]">
              Occasional notes on building and launching digital products. No
              spam.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex items-center rounded-full border border-black/[0.06] bg-white p-1.5 pl-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all focus-within:border-[#0067F4]/40 focus-within:ring-2 focus-within:ring-[#0067F4]/20"
            >
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />

              <span
                aria-hidden="true"
                className="mr-2 select-none text-[14px] font-medium text-gray-400"
              >
                @
              </span>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                aria-label="Email address"
                required
                className="w-full min-w-0 bg-transparent text-[14px] text-[#151619] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="inline-flex h-10 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0067F4] text-white transition-colors duration-200 hover:bg-[#0047A8]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal & Preferences Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-[13.5px] text-[#50576b] sm:flex-row">
          <p>©2026 KRYPTON All rights reserved</p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/legal/privacy-policy"
              className="transition-colors hover:text-[#151619]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-of-service"
              className="transition-colors hover:text-[#151619]"
            >
              Terms of Service
            </Link>
            <button
              type="button"
              onClick={openCookiePrefs}
              className="cursor-pointer transition-colors hover:text-[#151619]"
            >
              Cookie preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
