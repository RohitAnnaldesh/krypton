import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { FEATURED_WORKS } from "@/data/krypton";
import { SITE_URL, createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, CaseStudyJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { BookCallTriggerButton } from "@/components/contact/ContactForm";
import { ProjectShareBar } from "./ProjectShareBar";

export function generateStaticParams() {
  return FEATURED_WORKS.map((work) => ({
    slug: work.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = FEATURED_WORKS.find((item) => item.slug === slug);

  if (!work) {
    return createPageMetadata({
      title: "Case Study Not Found",
      path: `/projects/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${work.name} Case Study (${work.category})`,
    description: work.summary,
    path: `/projects/${work.slug}`,
    keywords: [
      work.name,
      `${work.category} Case Study`,
      "KRYPTON Portfolio",
      ...work.servicesOffered,
    ],
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = FEATURED_WORKS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const work = FEATURED_WORKS[currentIndex];
  const prevWork =
    FEATURED_WORKS[
      (currentIndex - 1 + FEATURED_WORKS.length) % FEATURED_WORKS.length
    ];
  const nextWork = FEATURED_WORKS[(currentIndex + 1) % FEATURED_WORKS.length];
  const projectUrl = `${SITE_URL}/projects/${work.slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Check out how KRYPTON built ${work.name} (${work.category}): ${projectUrl}`
  )}`;

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Our Work", item: "/playground" },
          { name: work.name, item: `/projects/${work.slug}` },
        ]}
      />
      <CaseStudyJsonLd
        name={work.name}
        description={work.summary}
        slug={work.slug}
        category={work.category}
      />
      <Navbar />

      <main className="overflow-x-clip">
        {/* Top Editorial Split Hero */}
        <section className="bg-gradient-to-b from-[#f4f9ff] via-[#ffffff] to-[#ffffff] pb-14 pt-32 md:pt-36">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Intro Column */}
              <div className="min-w-0 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                  <Link
                    href="/playground"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-3.5 py-1.5 text-[#42597a] transition-colors hover:border-[#1665f5] hover:bg-[#eaf3ff] hover:text-[#071630]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Our Work</span>
                  </Link>
                  <span className="text-[#c7dcf7]">/</span>
                  <span className="rounded-full bg-[#eaf3ff] px-3.5 py-1.5 font-semibold text-[#1665f5]">
                    {work.name}
                  </span>
                  <span className="rounded-full border border-[#cfe3ff] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#42597a]">
                    {work.category}
                  </span>
                </div>

                <h1 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-[#071630] sm:text-[48px]">
                  How {work.name} Elevated{" "}
                  {work.category.charAt(0) + work.category.slice(1).toLowerCase()}
                </h1>

                <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#42597a]">
                  {work.summary}
                </p>

                {/* Share & Prev/Next Toolbar */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <ProjectShareBar
                    projectName={work.name}
                    projectUrl={projectUrl}
                    prevSlug={prevWork.slug}
                    nextSlug={nextWork.slug}
                  />
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#647b9c]">
                    <ExternalLink className="h-3.5 w-3.5 text-[#1665f5]" aria-hidden="true" />
                    {work.domain}
                  </span>
                </div>
              </div>

              {/* Right Live ShowcaseScreen Hero Frame */}
              <div className="min-w-0 lg:col-span-6">
                <div className="rounded-[34px] border border-[#d6e6fa] bg-white p-2.5 card-shadow">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#f4f9ff] ring-1 ring-[#d6e6fa]">
                    <ShowcaseScreen screenId={work.screenId} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three-Column Editorial Case Study Body */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="grid grid-cols-1 gap-10 border-t border-dashed border-[#c7dcf7] pt-12 lg:grid-cols-12">
            {/* Left Sidebar: ABOUT */}
            <aside className="space-y-8 lg:col-span-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#647b9c]">
                  About
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#071630]">
                  {work.name}
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#42597a]">
                  {work.about}
                </p>
              </div>

              <div className="border-t border-dashed border-[#c7dcf7] pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#647b9c]">
                  Sector
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-[#071630]">
                  {work.category}
                </p>
              </div>

              <div className="border-t border-dashed border-[#c7dcf7] pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#647b9c]">
                  Highlight
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#1665f5]">
                  {work.insetCaption}
                </p>
              </div>
            </aside>

            {/* Center Editorial Narrative */}
            <article className="space-y-10 lg:col-span-6">
              {/* Editorial Pull Quote */}
              <blockquote className="border-b border-[#d6e6fa] pb-8 font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#071630] sm:text-[30px]">
                &ldquo;{work.insetCaption} — engineered from the ground up by
                KRYPTON for speed, trust, and measurable conversion.&rdquo;
              </blockquote>

              {/* Challenge vs Solution Split */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-[28px] border border-red-200/80 bg-white p-6 card-shadow">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200/70">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    The Challenge
                  </span>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#42597a]">
                    {work.challenge}
                  </p>
                </div>

                <div className="rounded-[28px] border border-[#bae6fd] bg-[#f4f9ff]/65 p-6 card-shadow">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold text-[#1665f5] ring-1 ring-[#cfe3ff]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    The Solution
                  </span>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#42597a]">
                    {work.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#071630]">
                  Key Features Delivered
                </h2>
                <ul className="mt-4 space-y-3">
                  {work.keyFeatures.map((feature, idx) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3.5 rounded-[22px] border border-[#d6e6fa] bg-white px-5 py-4 card-shadow"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf3ff] font-mono text-xs font-bold text-[#1665f5]">
                        0{idx + 1}
                      </span>
                      <span className="pt-0.5 text-[14.5px] leading-relaxed text-[#42597a]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Impact Metrics & Results */}
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp
                    className="h-5 w-5 text-[#1665f5]"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#071630]">
                    Impact &amp; Results
                  </h2>
                </div>

                {/* 3 KPI Tiles */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {work.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[24px] border border-[#d6e6fa] bg-white p-5 text-center card-shadow"
                    >
                      <p className="font-display text-3xl font-bold tracking-[-0.03em] text-[#1665f5]">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#647b9c]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Outcome Bullet List */}
                <ul className="mt-5 space-y-2.5 rounded-[26px] border border-[#d6e6fa] bg-[#f4f9ff]/60 p-6 card-shadow">
                  {work.results.map((result) => (
                    <li
                      key={result}
                      className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#071630]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1665f5]"
                        aria-hidden="true"
                      />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Right Sidebar: SERVICES OFFERED & Actions */}
            <aside className="space-y-6 lg:col-span-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#647b9c]">
                  Services Offered
                </p>
                <div className="mt-3 flex flex-wrap gap-2 lg:flex-col">
                  {work.servicesOffered.map((service) => (
                    <span
                      key={service}
                      className="inline-flex w-fit items-center rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-4 py-2 text-[13.5px] font-medium text-[#071630]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-[#d6e6fa] bg-white p-5 card-shadow">
                <p className="font-display text-base font-semibold text-[#071630]">
                  Building something similar?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#42597a]">
                  Talk directly with our senior engineers and get a realistic
                  roadmap in 30 minutes.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <BookCallTriggerButton
                    source={`project-sidebar-${work.slug}`}
                    service={work.servicesOffered[0] ?? "Web Development"}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#071630] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0f2b5c]"
                  >
                    <span>Build My Brand</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                  </BookCallTriggerButton>

                  <a
                    href={whatsappShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-4 py-2.5 text-xs font-semibold text-[#071630] transition-colors hover:border-[#9ec5fe] hover:bg-[#e6f1ff]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
                    <span>Share on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Bottom Deep Midnight Navy Conversion Banner */}
          <div className="mt-16 rounded-[36px] bg-[#071630] navy-gradient-surface px-6 py-12 text-center text-white cta-shadow sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14c8ff]">
              Next Step
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Want outcomes like {work.name}?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#cfe3ff]/85">
              Share your vision with KRYPTON and go from blueprint to live
              digital flagship in weeks.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <BookCallTriggerButton
                source={`project-bottom-${work.slug}`}
                service={work.servicesOffered[0] ?? "Web Development"}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071630] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#eaf3ff]"
              >
                <span>Build My Brand</span>
                <ArrowRight className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
              </BookCallTriggerButton>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#38bdf8]/60 hover:bg-white/15"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#16a34a]">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>Share on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Next / Prev Case Study Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href={`/projects/${prevWork.slug}`}
              className="group flex items-center justify-between rounded-[24px] border border-[#d6e6fa] bg-white px-6 py-5 card-shadow transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1665f5]/50"
            >
              <div>
                <p className="text-xs font-medium text-[#647b9c]">
                  Previous Case Study
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#071630] group-hover:text-[#1665f5]">
                  {prevWork.name}
                </p>
              </div>
              <ArrowLeft
                className="h-5 w-5 text-[#647b9c] transition-transform group-hover:-translate-x-1 group-hover:text-[#1665f5]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={`/projects/${nextWork.slug}`}
              className="group flex items-center justify-between rounded-[24px] border border-[#d6e6fa] bg-white px-6 py-5 card-shadow transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1665f5]/50"
            >
              <div>
                <p className="text-xs font-medium text-[#647b9c]">
                  Next Case Study
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#071630] group-hover:text-[#1665f5]">
                  {nextWork.name}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-[#647b9c] transition-transform group-hover:translate-x-1 group-hover:text-[#1665f5]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
