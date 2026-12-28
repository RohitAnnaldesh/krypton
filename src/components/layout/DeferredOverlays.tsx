"use client";

import dynamic from "next/dynamic";
import { useBooking } from "@/components/context/BookingContext";

const BookCallModal = dynamic(
  () =>
    import("@/components/modals/BookCallModal").then(
      (mod) => mod.BookCallModal
    ),
  { ssr: false }
);

const CookieBanner = dynamic(
  () =>
    import("@/components/layout/CookieBanner").then((mod) => mod.CookieBanner),
  { ssr: false }
);

const VersionUndoToggle = dynamic(
  () => import("./VersionUndoToggle").then((m) => m.VersionUndoToggle),
  { ssr: false }
);

/**
 * Defers non-critical overlay bundles (`BookCallModal`, `CookieBanner`,
 * `VersionUndoToggle`) out of the initial route payload for lean mobile First Load JS.
 * `BookCallModal` is only mounted & fetched when `isOpen` becomes true.
 */
export function DeferredOverlays() {
  const { isOpen } = useBooking();

  return (
    <>
      {isOpen ? <BookCallModal /> : null}
      <CookieBanner />
      <VersionUndoToggle />
    </>
  );
}
