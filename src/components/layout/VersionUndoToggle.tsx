"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Undo2, X, Terminal, Check, ShieldCheck } from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";

export function VersionUndoToggle() {
  const pathname = usePathname();
  const { cookieOpen } = useBooking();
  const [isDismissed, setIsDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Check if dismissed previously in session
    const dismissed = sessionStorage.getItem("krypton_v1_undo_dismissed");
    if (dismissed === "true") {
      setIsDismissed(true);
    }
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDismissed(true);
    sessionStorage.setItem("krypton_v1_undo_dismissed", "true");
  };

  const handleCopyCommand = () => {
    navigator.clipboard.writeText("./scripts/undo-redesign.sh");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Do not show on /playground or if dismissed on normal pages
  if (pathname === "/playground") {
    return null;
  }

  // When viewing the v1 backup page
  if (pathname === "/v1-backup") {
    return (
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-24px)] max-w-[560px] flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 bg-[#071630]/95 text-white backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-3 py-2 text-[11.5px] font-medium animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-center gap-1.5 text-[#60A5FA] whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Saved Backup (v1)</span>
        </div>
        <span className="hidden sm:inline text-white/30">·</span>
        <Link
          href="/"
          className="text-white hover:text-[#60A5FA] transition-colors underline underline-offset-4 whitespace-nowrap"
        >
          Return to Redesign
        </Link>
        <span className="hidden sm:inline text-white/30">·</span>
        <button
          onClick={handleCopyCommand}
          className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-full transition-all text-[11px] font-mono whitespace-nowrap"
          title="Copy 1-click git undo script command"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Terminal className="w-3 h-3 text-[#60A5FA]" />
              <span>Copy Undo Cmd</span>
            </>
          )}
        </button>
      </div>
    );
  }

  // When on redesigned pages (if dismissed or while cookie banner is open, hide pill)
  if (isDismissed || cookieOpen) {
    return null;
  }

  return (
    <div className="fixed bottom-3 left-3 z-40 rounded-full bg-white/90 backdrop-blur-md border border-[#C7DCF7] shadow-sm px-2.5 py-1 text-[11px] font-medium text-[#071630] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 hover:shadow-md transition-all">
      <Link
        href="/v1-backup"
        className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
      >
        <Undo2 className="w-3.5 h-3.5 text-blue-600" />
        <span>Undo to v1</span>
      </Link>
      <span className="text-slate-300">|</span>
      <button
        onClick={handleDismiss}
        className="text-slate-400 hover:text-slate-700 transition-colors p-0.5 rounded-full hover:bg-slate-100"
        title="Dismiss undo prompt"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
