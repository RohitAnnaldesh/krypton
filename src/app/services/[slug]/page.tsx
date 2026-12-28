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
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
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
        {/* Hero Stage with Soft Sky Wash, Dot Grid & Dual Side-by-Side CTAs */}
        <section className="relative bg-gradient-to-b from-[#f4f9ff] via-[#ffffff] to-[#ffffff] pb-14 pt-32 sm:pb-16 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] dot-grid-bg opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-[1100px] px-5 text-center">
            {/* Service Breadcrumb Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfe3ff] bg-white px-4 py-1.5 text-xs font-medium text-[#42597a] shadow-xs">
              <Link
                href="/#services"
                className="transition-colors hover:text-[#1665f5]"
              >
                Services
              </Link>
              <span className="text-[#c7dcf7]">/</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#071630]">
                <Globe className="h-3.5 w-3.5 text-[#1665f5]" aria-hidden="true" />
                {service.title}
              </span>
            </div>

            {/* Hero H1 with clean mobile box-decoration-clone highlight */}
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-[34px] font-bold leading-[1.25] tracking-[-0.035em] text-[#071630] sm:text-[48px] md:text-[54px] md:leading-[1.15]">
              {lead && <span>{lead} </span>}
              <span className="inline rounded-lg bg-[#eaf3ff] px-2.5 py-0.5 text-[#1665f5] box-decoration-clone">
                {accent}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-relaxed text-[#42597a] sm:text-[17.5px]">
              {service.heroSubcopy} You work directly with the senior KRYPTON
              engineers and designers building it.
            </p>

            {/* Dual Side-by-Side CTAs: Book a 30-min call (deep navy) + Chat on WhatsApp (green) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <BookCallTriggerButton
                source={`service-hero-${service.slug}`}
                service={service.title}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#071630] px-7 py-3.5 text-sm font-medium text-white button-shadow transition-all duration-200 hover:scale-[1.02] hover:bg-[#0f2b5c]"
              >
                <Sparkles className="h-4 w-4 text-[#14c8ff]" aria-hidden="true" />
                <span>Book a 30-min call</span>
              </BookCallTriggerButton>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-6 py-3 text-sm font-semibold text-[#071630] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec5fe] hover:bg-[#e6f1ff]"
              >
                <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#16a34a] ring-1 ring-[#d6e6fa]">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#16a34a] ring-2 ring-white"
                  />
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Live Interactive Preview Cards Stage */}
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
              {service.previewIds.map((screenId, idx) => (
                <div
                  key={screenId}
                  className={`group rounded-[30px] border border-[#d6e6fa] bg-white p-2 card-shadow transition-transform duration-300 hover:-translate-y-1.5 ${
                    idx === 0 ? "md:translate-y-2" : "md:-translate-y-1"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#f4f9ff] ring-1 ring-[#d6e6fa]">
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
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  What We Build in {service.title}
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {service.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="rounded-[30px] border border-[#d6e6fa] bg-white p-7 card-shadow transition-transform duration-200 hover:-translate-y-1"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf3ff] font-mono text-xs font-bold text-[#1665f5]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#071630]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#42597a]">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Deliverables Bar */}
              <div className="mt-8 rounded-[30px] border border-[#d6e6fa] bg-white p-7 card-shadow sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1665f5]">
                      Included Deliverables
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#071630]">
                      100% Production-Ready Ownership
                    </h3>
                  </div>

                  <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl border border-[#d6e6fa] bg-[#f4f9ff] px-4 py-3 text-[14px] font-medium text-[#071630]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1665f5]"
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
            <section className="bg-[#f4f9ff]/80 px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  How We Deliver
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  A calm, transparent 3-step workflow designed to take you from
                  brief to launch without agency drag.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="rounded-[30px] border border-[#d6e6fa] bg-white p-7 card-shadow"
                  >
                    <span className="inline-flex rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold text-[#1665f5]">
                      {step.stepNumber}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#071630]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#42597a]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Service-Specific FAQ */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10">
              <div className="mb-10 text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  {service.title} FAQs
                </h2>
                <p className="mx-auto mt-2.5 max-w-lg text-[15px] text-[#42597a]">
                  Quick answers on timelines, stack, and working directly with
                  KRYPTON.
                </p>
              </div>

              <ServiceFaqAccordion items={service.faqs} />
            </section>

            {/* Bottom Deep Midnight Navy CTA + Related Services */}
            <section className="px-6 py-16 sm:px-10">
              <div className="rounded-[36px] bg-[#071630] navy-gradient-surface px-6 py-12 text-center text-white cta-shadow sm:px-12 sm:py-16">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14c8ff]">
                  Start Your Build
                </p>
                <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to launch your {service.title.toLowerCase()} project?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#cfe3ff]/85">
                  Book a 30-minute discovery call or message us on WhatsApp at{" "}
                  <a
                    href={KRYPTON_CONTACT.phoneHref}
                    className="font-semibold text-white underline decoration-[#38bdf8]/50 underline-offset-4 hover:decoration-[#14c8ff]"
                  >
                    {KRYPTON_CONTACT.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <BookCallTriggerButton
                    source={`service-bottom-${service.slug}`}
                    service={service.title}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071630] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#eaf3ff]"
                  >
                    <span>Book a 30-min call</span>
                    <ArrowRight className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
                  </BookCallTriggerButton>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#38bdf8]/60 hover:bg-white/15"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#16a34a]">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Explore Other Services */}
              <div className="mt-10 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#647b9c]">
                  Explore Other Capabilities
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {otherServices.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/services/${other.slug}`}
                      className="rounded-full border border-[#cfe3ff] bg-white px-4 py-2 text-xs font-medium text-[#42597a] transition-colors hover:border-[#1665f5] hover:bg-[#f4f9ff] hover:text-[#1665f5]"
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
