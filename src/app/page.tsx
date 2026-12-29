import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JoinUsSection } from "@/components/sections/JoinUsSection";
import { OurWorksSection } from "@/components/sections/OurWorksSection";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { WorkShowcaseMarquee } from "@/components/sections/WorkShowcaseMarquee";
import {
  FaqPageJsonLd,
  HowToJsonLd,
  OrganizationJsonLd,
  WebSiteJsonLd,
} from "@/components/seo/JsonLd";
import { FAQ_ITEMS } from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Enabling Businesses with Tech",
    path: "/",
  }),
  title: {
    absolute: "KRYPTON — Enabling Businesses with Tech",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white text-[#071630]">
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FaqPageJsonLd items={FAQ_ITEMS} />
      <HowToJsonLd />

      <Navbar />

      <main>
        <HeroSection />
        <WorkShowcaseMarquee />
        <StatementSection />
        <ProblemsSection />
        <BenefitsSection />
        <StepsSection />
        <ServicesSection />
        <OurWorksSection />
        <ComparisonSection />
        <AchievementsSection />
        <FaqSection />
        <JoinUsSection />
      </main>

      <Footer />
    </div>
  );
}
