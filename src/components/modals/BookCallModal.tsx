"use client";

import * as React from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import { useToast } from "@/components/context/ToastContext";
import { cn } from "@/lib/utils";

const KRYPTON_PHONE_DISPLAY = "+91 90306 53454";
const KRYPTON_PHONE_HREF = "tel:+919030653454";
const KRYPTON_WHATSAPP_BASE = "https://wa.me/919030653454";

const TIME_SLOTS = [
  "10:30 AM",
  "1:00 PM",
  "4:00 PM",
  "6:30 PM",
] as const;

const GOAL_OPTIONS = [
  "Web Development",
  "App Development",
  "AI Applications",
  "UI/UX & Brand Identity",
  "Rapid Prototype / MVP",
  "Digital Marketing & SEO",
] as const;

interface DayOption {
  id: string;
  weekday: string;
  dayNum: string;
  label: string;
}

function getUpcomingBusinessDays(): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  const weekdayFmt = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short" });

  while (days.length < 4) {
    const dow = cursor.getDay();
    if (dow !== 0) {
      const weekday = weekdayFmt.format(cursor).toUpperCase();
      const dayNum = String(cursor.getDate());
      const month = monthFmt.format(cursor);
      days.push({
        id: `${weekday}-${dayNum}`,
        weekday,
        dayNum,
        label: `${weekday} ${dayNum} ${month}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

/**
 * Clean, ultra-fast KRYPTON Discovery Call booking modal matching the
 * minimalist `rounded-[32px]` white surface aesthetic with 1-tap Call & WhatsApp channels.
 */
export function BookCallModal() {
  const { isOpen, preset, closeBooking } = useBooking();
  const { toast } = useToast();
  const prefersReduced = useReducedMotion();

  const upcomingDays = React.useMemo(() => getUpcomingBusinessDays(), []);

  const [selectedDay, setSelectedDay] = React.useState<DayOption>(
    upcomingDays[0]
  );
  const [selectedSlot, setSelectedSlot] =
    React.useState<(typeof TIME_SLOTS)[number]>("1:00 PM");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [goal, setGoal] = React.useState<string>(
    preset.service || GOAL_OPTIONS[0]
  );
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (preset.service) {
      setGoal(preset.service);
    }
  }, [preset.service]);

  React.useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  const handleClose = () => {
    setSubmitted(false);
    setError("");
    closeBooking();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email so we can confirm your call.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);
    toast.success(
      "Discovery call scheduled!",
      `${selectedDay.label} at ${selectedSlot} IST — we'll send your Google Meet link shortly.`
    );
  };

  const whatsappDirectHref = `${KRYPTON_WHATSAPP_BASE}?text=${encodeURIComponent(
    "Hi KRYPTON! I'd like to book a 30-min discovery call."
  )}`;

  const whatsappSummaryHref = `${KRYPTON_WHATSAPP_BASE}?text=${encodeURIComponent(
    `Hi KRYPTON! I'm ${name || "reaching out"} (${email}${phone ? `, ${phone}` : ""}). I booked a 30-min discovery call for ${selectedDay.label} at ${selectedSlot} IST regarding ${goal}.`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="krypton-book-modal-title"
        >
          {/* Backdrop */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[3px]"
          />

          {/* Modal Card */}
          <m.div
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[540px] overflow-y-auto rounded-[32px] border border-black/[0.06] bg-white p-5 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.28)] sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <KryptonLogo variant="glyph" size="md" />
                <div>
                  <h2
                    id="krypton-book-modal-title"
                    className="font-display text-[20px] font-semibold leading-tight tracking-tight text-[#151619]"
                  >
                    Free Discovery Call
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#50576b]">
                    30 minutes · Google Meet or direct call
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close booking modal"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f5] text-[#151619] transition-colors hover:bg-gray-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 1-Tap Instant Reach Strip (Call + Green WhatsApp) */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.05] bg-[#f5f5f5] p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="pulse-ring inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#50576b]">
                    Talk to KRYPTON now
                  </p>
                  <p className="font-display text-[15px] font-semibold text-[#151619]">
                    {KRYPTON_PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={KRYPTON_PHONE_HREF}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#151619] px-3.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#2a2c32]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#22c55e] px-3.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#16a34a]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-3xl border border-[#bbf7d0] bg-[#f0fdf4] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-sm">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[20px] font-semibold text-[#151619]">
                  You&apos;re on the calendar, {name}!
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#323745]">
                  Reserved{" "}
                  <span className="font-semibold text-[#151619]">
                    {selectedDay.label} · {selectedSlot} IST
                  </span>{" "}
                  for <span className="font-semibold text-[#151619]">{goal}</span>.
                  Want an immediate reply? Ping us directly on WhatsApp.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#22c55e] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#16a34a]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex h-11 cursor-pointer items-center rounded-full border border-black/10 bg-white px-5 text-[14px] font-medium text-[#151619] transition-colors hover:bg-[#f5f5f5]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                {/* Step 1 Inspired Discovery Call Day & Time Selector */}
                <div className="rounded-2xl border border-black/[0.06] bg-[#fafafa] p-3.5">
                  <div className="mb-2.5 flex items-center justify-between text-[12px] font-medium text-[#50576b]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0067F4]" aria-hidden="true" />
                      Pick a day &amp; slot (IST)
                    </span>
                    <span className="text-[#0067F4]">Only 2 slots open</span>
                  </div>

                  {/* Day Tiles */}
                  <div className="grid grid-cols-4 gap-2">
                    {upcomingDays.map((day) => {
                      const active = selectedDay.id === day.id;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={cn(
                            "flex cursor-pointer flex-col items-center rounded-xl border py-2 transition-all duration-200",
                            active
                              ? "border-[#0067F4] bg-[#0067F4] text-white shadow-sm"
                              : "border-black/[0.06] bg-white text-[#151619] hover:border-[#0067F4]/40"
                          )}
                        >
                          <span
                            className={cn(
                              "text-[10px] font-semibold tracking-wider",
                              active ? "text-white/80" : "text-[#50576b]"
                            )}
                          >
                            {day.weekday}
                          </span>
                          <span className="mt-0.5 font-display text-[17px] font-bold leading-none">
                            {day.dayNum}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Time Slots */}
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={cn(
                            "cursor-pointer rounded-full border px-2.5 py-1.5 text-[12px] font-medium transition-colors duration-150",
                            active
                              ? "border-[#151619] bg-[#151619] text-white"
                              : "border-black/[0.06] bg-white text-[#323745] hover:border-black/20"
                          )}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Inputs */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1 block text-[12px] font-medium text-[#323745]"
                    >
                      Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f5]/70 px-3.5 py-2.5 text-[14px] text-[#151619] placeholder:text-gray-400 transition-colors focus:border-[#0067F4] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="mb-1 block text-[12px] font-medium text-[#323745]"
                    >
                      Email *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f5]/70 px-3.5 py-2.5 text-[14px] text-[#151619] placeholder:text-gray-400 transition-colors focus:border-[#0067F4] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1 block text-[12px] font-medium text-[#323745]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f5]/70 px-3.5 py-2.5 text-[14px] text-[#151619] placeholder:text-gray-400 transition-colors focus:border-[#0067F4] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-goal"
                      className="mb-1 block text-[12px] font-medium text-[#323745]"
                    >
                      Project Goal
                    </label>
                    <select
                      id="booking-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f5]/70 px-3.5 py-2.5 text-[14px] text-[#151619] transition-colors focus:border-[#0067F4] focus:bg-white focus:outline-none"
                    >
                      {!GOAL_OPTIONS.includes(
                        goal as (typeof GOAL_OPTIONS)[number]
                      ) && <option value={goal}>{goal}</option>}
                      {GOAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[12.5px] font-medium text-[#ef4444]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="button-shadow group flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#151619] px-6 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-[#2a2c32]"
                >
                  <Sparkles className="h-4 w-4 text-[#0067F4]" aria-hidden="true" />
                  <span>Book your call</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
