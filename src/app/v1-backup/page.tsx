import type { Metadata } from "next";
import "./v1-backup.css";
import { Footer } from "@/components/v1-backup/Footer";
import { Navbar } from "@/components/v1-backup/Navbar";
import { AchievementsSection } from "@/components/v1-backup/AchievementsSection";
import { BenefitsSection } from "@/components/v1-backup/BenefitsSection";
import { ComparisonSection } from "@/components/v1-backup/ComparisonSection";
import { FaqSection } from "@/components/v1-backup/FaqSection";
import { HeroSection } from "@/components/v1-backup/HeroSection";
import { JoinUsSection } from "@/components/v1-backup/JoinUsSection";
import { OurWorksSection } from "@/components/v1-backup/OurWorksSection";
import { ProblemsSection } from "@/components/v1-backup/ProblemsSection";
import { ServicesSection } from "@/components/v1-backup/ServicesSection";
import { StatementSection } from "@/components/v1-backup/StatementSection";
import { StepsSection } from "@/components/v1-backup/StepsSection";
import { WorkShowcaseMarquee } from "@/components/v1-backup/WorkShowcaseMarquee";
import {
  FaqPageJsonLd,
  OrganizationJsonLd,
  WebSiteJsonLd,
} from "@/components/seo/JsonLd";
import { FAQ_ITEMS } from "@/data/krypton";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Krypton v1 Backup (Codedale Replica)",
    path: "/v1-backup",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function V1BackupPage() {
  return (
    <div className="v1-backup-scope min-h-dvh bg-[#f5f5f5] text-[#111827]">
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FaqPageJsonLd items={FAQ_ITEMS} />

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
