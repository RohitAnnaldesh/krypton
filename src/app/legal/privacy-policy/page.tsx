import type { Metadata } from "next";
import Link from "next/link";
import { KRYPTON_CONTACT } from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How KRYPTON Studio collects, uses, and protects your contact details, project briefs, and cookie preferences.",
  path: "/legal/privacy-policy",
  keywords: ["KRYPTON Privacy Policy", "Data Protection", "Cookie Policy"],
});

const POLICY_SECTIONS = [
  {
    heading: "1. Information We Collect",
    body: [
      "When you submit a contact form, book a discovery call, subscribe to our newsletter, or message us via WhatsApp or email, we collect the information you voluntarily provide—such as your name, email address, phone number, company name, estimated budget, and project details.",
      "We also store minimal, privacy-respecting preference flags (such as your cookie consent decision in local browser storage) so we do not repeatedly prompt you across pages.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    body: [
      "We use your details solely to respond to project enquiries, prepare technical proposals, schedule discovery calls, deliver contracted design and engineering work, and send occasional studio updates if you opted into our newsletter.",
      "We never sell, rent, or trade your personal information or confidential project briefs to third-party brokers or advertisers.",
    ],
  },
  {
    heading: "3. Cookies & Analytics Preferences",
    body: [
      "You remain in full control of optional cookies. You can accept or reject non-essential cookies via our consent banner on your first visit, and update your choice at any time using the \"Cookie preferences\" control in the footer.",
    ],
  },
  {
    heading: "4. Data Security & Retention",
    body: [
      "All communications and client repositories managed by KRYPTON follow strict access-control hygiene and encrypted transport (HTTPS/TLS). We retain enquiry details only as long as reasonably needed to support active conversations, legal accounting obligations, or ongoing client partnerships.",
    ],
  },
  {
    heading: "5. Your Rights & Contact",
    body: [
      "You may request access to, correction of, or deletion of any personal information we hold about you at any time. Reach us directly at hello@krypton.studio or call +91 90306 53454, and we will fulfill verified requests promptly.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Privacy Policy", item: "/legal/privacy-policy" },
        ]}
      />
      <Navbar />

      <main className="bg-gradient-to-b from-[#f4f9ff]/70 via-[#ffffff] to-[#ffffff] px-5 pb-20 pt-32 md:pt-36">
        <div className="mx-auto max-w-[1100px] dashed-x-custom">
          {/* Header */}
          <header className="dashed-y-custom px-6 py-12 sm:px-10 md:py-16">
            <div className="mx-auto max-w-3xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#1665f5]">
                Legal · Last updated December 2026
              </p>
              <h1 className="mt-3 font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#071630] sm:text-[46px]">
                Privacy Policy
              </h1>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#42597a]">
                KRYPTON Studio (&ldquo;KRYPTON&rdquo;, &ldquo;we&rdquo;, or
                &ldquo;our&rdquo;) respects your privacy and handles every
                founder brief and enquiry with strict confidentiality.
              </p>
            </div>
          </header>

          {/* Editorial Content */}
          <article className="px-6 py-12 sm:px-10 md:py-16">
            <div className="mx-auto max-w-3xl space-y-6">
              {POLICY_SECTIONS.map((section) => (
                <section
                  key={section.heading}
                  className="rounded-[28px] border border-[#d6e6fa] bg-white p-7 card-shadow sm:p-8"
                >
                  <h2 className="font-display text-xl font-semibold tracking-tight text-[#071630]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#42597a]">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Studio Contact Box */}
              <div className="rounded-[28px] border border-[#cfe3ff] bg-[#f4f9ff] p-7 sm:p-8">
                <p className="font-display text-base font-semibold text-[#071630]">
                  Questions regarding privacy?
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#42597a]">
                  Email{" "}
                  <a
                    href={KRYPTON_CONTACT.emailHref}
                    className="font-semibold text-[#1665f5] hover:underline"
                  >
                    {KRYPTON_CONTACT.email}
                  </a>{" "}
                  or reach our office at {KRYPTON_CONTACT.address}. You can also
                  review our{" "}
                  <Link
                    href="/legal/terms-of-service"
                    className="font-semibold text-[#071630] underline decoration-[#c7dcf7] underline-offset-4 hover:text-[#1665f5]"
                  >
                    Terms of Service
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
