import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PlaygroundCanvas } from "@/components/playground/PlaygroundCanvas";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work Playground",
  description:
    "Explore KRYPTON's interactive 3D spherical portfolio wall featuring 18 flagship web, mobile, AI, fintech, and brand systems crafted for startups and B2B teams.",
  path: "/playground",
  keywords: [
    "KRYPTON Portfolio",
    "Interactive 3D Portfolio",
    "Web Development Showcase",
    "AI & Fintech Products",
    "UI/UX Case Studies",
  ],
});

export default function PlaygroundPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Playground", item: "/playground" },
        ]}
      />
      <main
        aria-label="KRYPTON 3D Portfolio Playground"
        className="min-h-screen bg-[#f4f9ff] text-[#071630]"
      >
        <h1 className="sr-only">KRYPTON Interactive Portfolio Playground</h1>
        <PlaygroundCanvas />
      </main>
    </>
  );
}
