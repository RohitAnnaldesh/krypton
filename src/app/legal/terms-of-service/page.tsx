import type { Metadata } from "next";
import Link from "next/link";
import { KRYPTON_CONTACT } from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing use of KRYPTON Studio's website, brand assets, project engagements, intellectual property ownership, and deliverables.",
  path: "/legal/terms-of-service",
  keywords: ["KRYPTON Terms of Service", "Agency Terms", "IP Ownership"],
});

const TERMS_SECTIONS = [
  {
    heading: "1. Acceptance of Terms",
    body: [
      "By accessing or using the KRYPTON Studio website (krypton.studio) or engaging KRYPTON for design, software engineering, AI, or advisory services, you agree to be bound by these Terms of Service and all applicable laws.",
    ],
  },
  {
    heading: "2. Project Scopes, Proposals & Milestones",
    body: [
      "Every client engagement is governed by a written Statement of Work (SOW) or approved milestone proposal specifying exact deliverables, timelines, communication checkpoints, and transparent fees.",
      "Discovery calls and initial scoping estimates provided through our website or WhatsApp channel are non-binding until a mutual SOW is signed.",
    ],
  },
  {
    heading: "3. Intellectual Property Ownership",
    body: [
      "Upon full payment of agreed project milestones, clients receive 100% ownership of all custom source code, Figma design files, brand marks, and assets created specifically for their engagement—subject only to standard open-source licenses of underlying frameworks such as Next.js, React, and Tailwind CSS.",
      "All KRYPTON brand trademarks, website copy, and studio showcase materials remain the property of KRYPTON Studio unless explicitly licensed.",
    ],
  },
  {
    heading: "4. Confidentiality & Mutual NDA",
    body: [
      "We treat all founder ideas, product roadmaps, credentials, and commercial metrics shared during discovery or active sprints as strictly confidential. Mutual NDAs are happily executed upon request prior to sharing sensitive documentation.",
    ],
  },
  {
    heading: "5. Limitation of Liability & Governing Law",
    body: [
      "This website and its educational or showcase content are provided on an \"as-is\" basis without warranties of uninterrupted availability. For contracted engineering work, specific warranties and support windows are defined in the governing client agreement.",
      "These terms are governed by the laws of India, with jurisdiction in Hyderabad, Telangana.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Terms of Service", item: "/legal/terms-of-service" },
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
                Terms of Service
              </h1>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#42597a]">
                Clear, founder-friendly terms covering how we collaborate, how
                intellectual property transfers to you, and how this website is
                operated.
              </p>
            </div>
          </header>

          {/* Editorial Content */}
          <article className="px-6 py-12 sm:px-10 md:py-16">
            <div className="mx-auto max-w-3xl space-y-6">
              {TERMS_SECTIONS.map((section) => (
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
                  Need a custom MSA or NDA before kickoff?
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#42597a]">
                  Write to{" "}
                  <a
                    href={KRYPTON_CONTACT.emailHref}
                    className="font-semibold text-[#1665f5] hover:underline"
                  >
                    {KRYPTON_CONTACT.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={KRYPTON_CONTACT.phoneHref}
                    className="font-semibold text-[#071630] hover:text-[#1665f5]"
                  >
                    {KRYPTON_CONTACT.phoneDisplay}
                  </a>
                  . See also our{" "}
                  <Link
                    href="/legal/privacy-policy"
                    className="font-semibold text-[#071630] underline decoration-[#c7dcf7] underline-offset-4 hover:text-[#1665f5]"
                  >
                    Privacy Policy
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
