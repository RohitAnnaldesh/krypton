"use client";

import * as React from "react";

interface BookingContextValue {
  isOpen: boolean;
  defaultTopic: string;
  openBooking: (topic?: string) => void;
  closeBooking: () => void;
}

const BookingContext = React.createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [defaultTopic, setDefaultTopic] = React.useState("Custom Website Development");

  const openBooking = React.useCallback((topic?: string) => {
    if (topic) setDefaultTopic(topic);
    setIsOpen(true);
  }, []);

  const closeBooking = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = React.useMemo(
    () => ({ isOpen, defaultTopic, openBooking, closeBooking }),
    [isOpen, defaultTopic, openBooking, closeBooking]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
