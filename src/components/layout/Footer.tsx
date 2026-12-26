import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { Container } from "@/components/ui/Layout";
import { FooterLinkGroup, FooterMetaBar } from "@/components/ui/FooterPrimitives";
import { STUDIO_CONTACT } from "@/data/site";

/**
 * KRYPTON Architectural Studio Footer
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas text-ink-primary">
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <KryptonLogo variant="full" tone="dark" size="md" showCoordinate />
            <p className="type-body-sm mt-4 max-w-[34ch] text-ink-secondary">
              Digital technology and web development studio crafting fast,
              high-converting websites, web applications, and AI-powered business
              systems.
            </p>
            <p className="type-meta mt-4 text-accent">
              {STUDIO_CONTACT.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <FooterLinkGroup
              tone="light"
              heading="Navigation"
              links={[
                { label: "Home", href: "#top" },
                { label: "Services", href: "#services" },
                { label: "Process", href: "#process" },
                { label: "Selected Work", href: "#work" },
                { label: "Compare", href: "#compare" },
                { label: "FAQs", href: "#faq" },
              ]}
            />
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <FooterLinkGroup
              tone="light"
              heading="Capabilities"
              links={[
                { label: "Custom Website Development", href: "#services" },
                { label: "UI/UX Design Systems", href: "#services" },
                { label: "E-Commerce Development", href: "#services" },
                { label: "Web Applications", href: "#services" },
                { label: "AI Solutions & Automation", href: "#services" },
                { label: "SEO & Digital Growth", href: "#services" },
              ]}
            />
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h4 className="type-eyebrow mb-4 text-ink-muted">Direct Connect</h4>
            <div className="space-y-3">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="group flex items-center gap-2.5 text-[15px] font-medium text-ink-primary transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={STUDIO_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[14px] text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <MessageCircle className="h-4 w-4 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="pt-2">
                <Link
                  href="/design-system"
                  className="inline-flex items-center gap-1.5 type-meta text-[11.5px] text-ink-muted transition-colors hover:text-accent"
                >
                  <span>Inspect Design System Specimen</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Restrained Oversized Editorial Wordmark Signature */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-border py-6 text-center"
        >
          <p className="font-display text-[clamp(3.25rem,13vw,9.5rem)] font-semibold leading-[0.9] tracking-[0.06em] text-ink-primary/[0.06]">
            KRYPTON
          </p>
        </div>

        {/* Bottom Meta Bar */}
        <FooterMetaBar
          tone="light"
          left={
            <span>
              © {new Date().getFullYear()} KRYPTON Digital Technology Studio. All
              rights reserved.
            </span>
          }
          right={
            <>
              <span className="type-meta text-ink-muted">
                ELEMENT 36 · KR
              </span>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="text-ink-secondary transition-colors hover:text-accent"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </>
          }
        />
      </Container>
    </footer>
  );
}
