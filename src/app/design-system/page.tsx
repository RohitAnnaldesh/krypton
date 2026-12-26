import type { Metadata } from "next";
import { DesignSystemSpecimen } from "@/components/design-system/DesignSystemSpecimen";

export const metadata: Metadata = {
  title: "Design System Specimen",
  description:
    "KRYPTON Phase 2 Brand Identity, Creative Direction & Reusable UI Design System.",
};

export default function DesignSystemPage() {
  return <DesignSystemSpecimen />;
}
