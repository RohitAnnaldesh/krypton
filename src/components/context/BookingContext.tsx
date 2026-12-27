"use client";

import * as React from "react";

export interface BookingPreset {
  /** Which UI touchpoint opened the modal (e.g. "navbar", "hero", "service-web") */
  source?: string;
  /** Optional pre-selected service/topic */
  service?: string;
}

export type CookieConsentState = "accepted" | "rejected" | null;

export interface BookingContextValue {
  /** Whether the Discovery Call modal is currently visible */
  isOpen: boolean;
  /** Active preset passed into openBooking() */
  preset: BookingPreset;
  /** Convenience topic string (defaults to "Web Development") */
  defaultTopic: string;
  /** Opens the booking modal with an optional preset object or legacy service string */
  openBooking: (preset?: BookingPreset | string) => void;
  /** Closes the booking modal */
  closeBooking: () => void;
  /** Whether the bottom-right cookie preferences card is currently open */
  cookieOpen: boolean;
  /** Directly set cookie card visibility */
  setCookieOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** Re-opens the cookie preferences card (wired to Footer "Cookie preferences") */
  openCookiePrefs: () => void;
}

const BookingContext = React.createContext<BookingContextValue | null>(null);

const DEFAULT_SERVICE = "Web Development";

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [preset, setPreset] = React.useState<BookingPreset>({
    service: DEFAULT_SERVICE,
  });
  const [cookieOpen, setCookieOpen] = React.useState(false);

  const openBooking = React.useCallback((input?: BookingPreset | string) => {
    if (typeof input === "string") {
      setPreset({ service: input });
    } else if (input) {
      setPreset((prev) => ({
        source: input.source,
        service: input.service ?? prev.service ?? DEFAULT_SERVICE,
      }));
    }
    setIsOpen(true);
  }, []);

  const closeBooking = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const openCookiePrefs = React.useCallback(() => {
    setCookieOpen(true);
  }, []);

  const defaultTopic = preset.service ?? DEFAULT_SERVICE;

  const value = React.useMemo<BookingContextValue>(
    () => ({
      isOpen,
      preset,
      defaultTopic,
      openBooking,
      closeBooking,
      cookieOpen,
      setCookieOpen,
      openCookiePrefs,
    }),
    [
      isOpen,
      preset,
      defaultTopic,
      openBooking,
      closeBooking,
      cookieOpen,
      openCookiePrefs,
    ]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = React.useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
