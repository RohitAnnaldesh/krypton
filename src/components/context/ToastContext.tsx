"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "info" | "error";

export interface ToastItem {
  id: string;
  variant: ToastVariant;
  message: string;
  description?: string;
}

export interface ToastApi {
  success: (message: string, description?: string) => string;
  info: (message: string, description?: string) => string;
  error: (message: string, description?: string) => string;
}

export interface ToastContextValue {
  toast: ToastApi;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const AUTO_DISMISS_MS = 4200;

/**
 * Lightweight Sonner-style bottom-right toast stack with zero extra dependencies.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef<Map<string, number>>(new Map());

  const dismiss = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = React.useCallback(
    (variant: ToastVariant, message: string, description?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, variant, message, description }]);

      if (typeof window !== "undefined") {
        const timer = window.setTimeout(() => {
          dismiss(id);
        }, AUTO_DISMISS_MS);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss]
  );

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  const toast = React.useMemo<ToastApi>(
    () => ({
      success: (message, description) => push("success", message, description),
      info: (message, description) => push("info", message, description),
      error: (message, description) => push("error", message, description),
    }),
    [push]
  );

  const value = React.useMemo<ToastContextValue>(
    () => ({ toast, dismiss }),
    [toast, dismiss]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed top-20 right-4 z-[80] flex w-[calc(100vw-2rem)] max-w-[360px] flex-col gap-2.5"
      >
        <AnimatePresence initial={false}>
          {toasts.map((item) => (
            <m.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#cfe3ff] bg-white px-4 py-3.5 text-[#071630] shadow-[0_14px_36px_-10px_rgba(7,22,48,0.18)]"
              )}
            >
              <span className="mt-0.5 shrink-0">
                {item.variant === "success" && (
                  <CheckCircle2 className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
                )}
                {item.variant === "info" && (
                  <Info className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
                )}
                {item.variant === "error" && (
                  <AlertCircle className="h-4 w-4 text-[#ef4444]" aria-hidden="true" />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-semibold leading-snug text-[#071630]">
                  {item.message}
                </p>
                {item.description && (
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[#42597a]">
                    {item.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="cursor-pointer shrink-0 rounded-full p-1 text-[#42597a]/70 transition-colors hover:bg-[#eaf3ff] hover:text-[#071630]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
