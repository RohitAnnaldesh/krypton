import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  KRYPTON_CONTACT,
  PROCESS_STEPS,
  SERVICES_DATA,
} from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";
import {
  BreadcrumbJsonLd,
  FaqPageJsonLd,
  ServiceJsonLd,
} from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { BookCallTriggerButton } from "@/components/contact/ContactForm";
import { ServiceFaqAccordion } from "./ServiceFaqAccordion";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      path: `/services/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${service.title} Services`,
    description: `${service.heroSubcopy} ${service.shortDesc}`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      `KRYPTON ${service.title}`,
      `${service.title} Agency Hyderabad`,
      "Custom Software Development",
      "Next.js Studio",
    ],
  });
}

function splitHeadline(headline: string): { lead: string; accent: string } {
  const words = headline.trim().split(/\s+/);
  if (words.length <= 3) {
    return { lead: "", accent: headline };
  }
  const splitPoint = Math.max(words.length - 3, 2);
  return {
    lead: words.slice(0, splitPoint).join(" "),
    accent: words.slice(splitPoint).join(" "),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const { lead, accent } = splitHeadline(service.heroHeadline);
  const whatsappUrl = KRYPTON_CONTACT.getWhatsAppUrl(
    `Hi KRYPTON, I'm interested in ${service.title}. Could we discuss scope and timelines?`
  );
  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#111827]">
      <ServiceJsonLd
        name={service.title}
        description={service.heroSubcopy}
        slug={service.slug}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/#services" },
          { name: service.title, item: `/services/${service.slug}` },
        ]}
      />
      <FaqPageJsonLd items={service.faqs} />

      <Navbar />

      <main className="overflow-x-clip">
        {/* Hero Stage with Dot Grid & Dual Side-by-Side CTAs */}
        <section className="relative pb-14 pt-32 sm:pb-16 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] dot-grid-bg opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-[1100px] px-5 text-center">
            {/* Service Breadcrumb Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-xs font-medium text-[#50576b] shadow-xs">
              <Link
                href="/#services"
                className="transition-colors hover:text-[#111827]"
              >
                Services
              </Link>
              <span className="text-black/25">/</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#111827]">
                <Globe className="h-3.5 w-3.5 text-[#0067F4]" aria-hidden="true" />
                {service.title}
              </span>
            </div>

            {/* Hero H1 with blue marker accent matching subpage_services_web-development.png */}
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-[34px] font-bold leading-[1.25] tracking-[-0.035em] text-[#111827] sm:text-[48px] md:text-[54px] md:leading-[1.15]">
              {lead && <span>{lead} </span>}
              <span className="inline rounded-lg bg-[#dbeafe] px-2 py-0.5 text-[#111827] box-decoration-clone">
                {accent}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-relaxed text-[#50576b] sm:text-[17.5px]">
              {service.heroSubcopy} You work directly with the senior KRYPTON
              engineers and designers building it.
            </p>

            {/* Dual Side-by-Side CTAs: Book a 30-min call (dark pill) + Chat on WhatsApp (green pill) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <BookCallTriggerButton
                source={`service-hero-${service.slug}`}
                service={service.title}
                className="rainbow-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white button-shadow transition-transform duration-200 hover:scale-[1.02]"
              >
                <Sparkles className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">Book a 30-min call</span>
              </BookCallTriggerButton>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#1ebe5d]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Live Interactive Preview Cards Stage */}
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
              {service.previewIds.map((screenId, idx) => (
                <div
                  key={screenId}
                  className={`group rounded-[30px] bg-white p-2 card-shadow transition-transform duration-300 hover:-translate-y-1.5 ${
                    idx === 0 ? "md:translate-y-2" : "md:-translate-y-1"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#f6f7f9] ring-1 ring-black/[0.04]">
                    <ShowcaseScreen screenId={screenId} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashed Blueprint Architectural Sections */}
        <div className="px-5">
          <div className="mx-auto max-w-[1100px] dashed-x-custom">
            {/* Capabilities & Deliverables */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  What We Build in {service.title}
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {service.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="rounded-[30px] bg-white p-7 card-shadow transition-transform duration-200 hover:-translate-y-1"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf2ff] font-mono text-xs font-bold text-[#0067F4]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#111827]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#50576b]">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Deliverables Bar */}
              <div className="mt-8 rounded-[30px] border border-black/[0.06] bg-white p-7 card-shadow sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0067F4]">
                      Included Deliverables
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#111827]">
                      100% Production-Ready Ownership
                    </h3>
                  </div>

                  <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl bg-[#f5f5f5] px-4 py-3 text-[14px] font-medium text-[#111827]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0067F4]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 3-Step Execution Summary */}
            <section className="bg-[#f0f0f0]/65 px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  How We Deliver
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  A calm, transparent 3-step workflow designed to take you from
                  brief to launch without agency drag.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="rounded-[30px] bg-white p-7 card-shadow"
                  >
                    <span className="inline-flex rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-semibold text-[#0067F4]">
                      {step.stepNumber}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#111827]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#50576b]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Service-Specific FAQ */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10">
              <div className="mb-10 text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  {service.title} FAQs
                </h2>
                <p className="mx-auto mt-2.5 max-w-lg text-[15px] text-[#50576b]">
                  Quick answers on timelines, stack, and working directly with
                  KRYPTON.
                </p>
              </div>

              <ServiceFaqAccordion items={service.faqs} />
            </section>

            {/* Bottom Dark CTA + Related Services */}
            <section className="px-6 py-16 sm:px-10">
              <div className="rounded-[36px] bg-[#161616] px-6 py-12 text-center text-white cta-shadow sm:px-12 sm:py-16">
                <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to launch your {service.title.toLowerCase()} project?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/70">
                  Book a 30-minute discovery call or message us on WhatsApp at{" "}
                  <a
                    href={KRYPTON_CONTACT.phoneHref}
                    className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {KRYPTON_CONTACT.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <BookCallTriggerButton
                    source={`service-bottom-${service.slug}`}
                    service={service.title}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#111827] transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <span>Book a 30-min call</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </BookCallTriggerButton>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Explore Other Services */}
              <div className="mt-10 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6b7280]">
                  Explore Other Capabilities
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {otherServices.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/services/${other.slug}`}
                      className="rounded-full border border-black/[0.08] bg-white px-4 py-2 text-xs font-medium text-[#323745] transition-colors hover:border-[#0067F4] hover:text-[#0067F4]"
                    >
                      {other.title}
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
