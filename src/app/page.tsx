import { BookingProvider } from "@/components/context/BookingContext";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingCallDock } from "@/components/layout/FloatingCallDock";
import { Footer } from "@/components/layout/Footer";
import { BookCallModal } from "@/components/modals/BookCallModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { ChallengesSection } from "@/components/sections/ChallengesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { ComparisonAndStandardsSection } from "@/components/sections/ComparisonAndStandardsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <BookingProvider>
      <div className="min-h-dvh bg-canvas text-ink-primary">
        <Navbar />

        <main>
          <HeroSection />
          <ChallengesSection />
          <ServicesSection />
          <ProcessSection />
          <ShowcaseSection />
          <ComparisonAndStandardsSection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingCallDock />
        <BookCallModal />
      </div>
    </BookingProvider>
  );
}
