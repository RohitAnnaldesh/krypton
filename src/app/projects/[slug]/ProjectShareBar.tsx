"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Link2,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useToast } from "@/components/context/ToastContext";

interface ProjectShareBarProps {
  projectName: string;
  projectUrl: string;
  prevSlug?: string;
  nextSlug?: string;
}

export function ProjectShareBar({
  projectName,
  projectUrl,
  prevSlug,
  nextSlug,
}: ProjectShareBarProps) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const shareText = `Check out how KRYPTON engineered ${projectName}: ${projectUrl}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const linkedinShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    projectUrl
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(projectUrl);
    } catch {
      // ignore if clipboard blocked
    }
    setCopied(true);
    toast.success("Case study link copied!", projectUrl);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-black/[0.08] bg-white px-2.5 py-1.5 shadow-xs">
      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copy case study link"
        title="Copy link"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#323745] transition-colors hover:bg-black/5 hover:text-[#0067F4]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {(prevSlug || nextSlug) && (
        <>
          <span className="mx-0.5 h-4 w-px bg-black/10" aria-hidden="true" />
          {prevSlug && (
            <Link
              href={`/projects/${prevSlug}`}
              aria-label="Previous case study"
              title="Previous case study"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#323745] transition-colors hover:bg-black/5 hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {nextSlug && (
            <Link
              href={`/projects/${nextSlug}`}
              aria-label="Next case study"
              title="Next case study"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#323745] transition-colors hover:bg-black/5 hover:text-[#111827]"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </>
      )}

      <span className="mx-0.5 h-4 w-px bg-black/10" aria-hidden="true" />

      <a
        href={whatsappShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${projectName} on WhatsApp`}
        title="Share on WhatsApp"
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#323745] transition-colors hover:bg-[#25D366]/15 hover:text-[#1ebe5d]"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      <a
        href={linkedinShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${projectName} on LinkedIn`}
        title="Share on LinkedIn"
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#323745] transition-colors hover:bg-[#0067F4]/10 hover:text-[#0067F4]"
      >
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
