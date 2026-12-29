import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { KRYPTON_CONTACT } from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, ContactPageJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppQr } from "@/components/visuals/WhatsAppQr";
import {
  BookCallTriggerButton,
  ContactForm,
} from "@/components/contact/ContactForm";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — Let's Collaborate",
  description:
    "Reach KRYPTON Studio in Hyderabad via phone (+91 90306 53454), WhatsApp, email (hello@krypton.studio), or send your project brief for web, mobile, and AI development.",
  path: "/contact",
  keywords: [
    "Contact KRYPTON",
    "Web Development Hyderabad",
    "Hire Next.js Developers",
    "WhatsApp KRYPTON Studio",
    "Book Discovery Call",
  ],
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function ContactPage() {
  const whatsappUrl = KRYPTON_CONTACT.getWhatsAppUrl();

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" },
        ]}
      />
      <ContactPageJsonLd />
      <Navbar />

      <main className="relative overflow-x-clip bg-gradient-to-b from-[#f4f9ff] via-[#ffffff] to-[#ffffff] pb-20 pt-32 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] dot-grid-bg opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-14">
            {/* Left Column: Instant Human Channels */}
            <div className="min-w-0">
              <BookCallTriggerButton
                source="contact-book-a-call"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1665f5] transition-colors hover:border-[#1665f5] hover:bg-[#1665f5] hover:text-white"
              >
                <span>Book a call</span>
              </BookCallTriggerButton>

              <h1 className="mt-4 font-display text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071630] sm:text-[48px]">
                Let&apos;s Collaborate
              </h1>

              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#42597a]">
                Reach out and let&apos;s explore how we can bring your ideas to
                life. Whether you&apos;re ready to begin or just have questions.
              </p>

              {/* Phone + WhatsApp Pill + Scannable QR Card */}
              <div className="mt-10 sm:mt-12">
                <a
                  href={KRYPTON_CONTACT.phoneHref}
                  className="inline-block font-display text-[22px] font-bold tracking-[-0.02em] text-[#071630] transition-colors hover:text-[#1665f5] sm:text-[26px]"
                >
                  {KRYPTON_CONTACT.phoneDisplay}
                </a>

                <div className="mt-3.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-5 py-2.5 text-sm font-semibold text-[#071630] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec5fe] hover:bg-[#e6f1ff]"
                  >
                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#16a34a] ring-1 ring-[#d6e6fa]">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span
                        aria-hidden="true"
                        className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#16a34a] ring-2 ring-white"
                      />
                    </span>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {/* White Scannable QR Card */}
                <div className="mt-5 inline-flex max-w-full items-center gap-4 rounded-[20px] border border-[#d6e6fa] bg-white p-4 shadow-[0_10px_28px_-10px_rgba(7,22,48,0.12)] sm:max-w-[335px]">
                  <div className="shrink-0 overflow-hidden rounded-xl border border-[#eaf3ff] bg-white p-1">
                    <WhatsAppQr url={whatsappUrl} size={104} />
                  </div>
                  <p className="text-[13.5px] leading-snug text-[#42597a]">
                    Scan with your phone to start a WhatsApp chat.
                  </p>
                </div>
              </div>

              {/* Direct Clickable Email */}
              <div className="mt-9">
                <a
                  href={KRYPTON_CONTACT.emailHref}
                  className="inline-block break-all font-display text-[24px] font-bold tracking-[-0.025em] text-[#1665f5] transition-colors hover:text-[#0f4fd1] sm:text-[31px]"
                >
                  {KRYPTON_CONTACT.email}
                </a>
                <p className="mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-[#42597a]">
                  Reach out to us via email, give us a call or message us on
                  WhatsApp, we are happy to assist you!
                </p>
              </div>

              {/* Social Links */}
              <div className="mt-8 flex flex-col gap-2.5">
                <a
                  href={KRYPTON_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 text-[14.5px] font-semibold text-[#071630] transition-colors hover:text-[#1665f5]"
                >
                  <ArrowUpRight className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={KRYPTON_CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 text-[14.5px] font-semibold text-[#071630] transition-colors hover:text-[#1665f5]"
                >
                  <ArrowUpRight className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Column: Structured Inquiry Form & Office Info */}
            <div className="min-w-0">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
