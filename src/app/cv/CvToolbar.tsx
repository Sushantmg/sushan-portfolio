"use client";

import { Check, Copy, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/data";

export function CvToolbar() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="cv-toolbar mb-4 flex flex-wrap items-center justify-between gap-3">
      <Link
        href="/"
        className="inline-flex items-center gap-2 border border-[#d3d1c4] bg-[#fbfaf6] px-3 py-2 font-mono text-xs text-[#3d4136] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171a14] hover:text-[#171a14] hover:shadow-[3px_3px_0_0_#171a14] active:translate-y-0 active:shadow-none"
      >
        <span aria-hidden>←</span> back to site
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <span className="hidden font-mono text-[0.7rem] text-[#5d6154] sm:inline">
          want it on paper?
        </span>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {}
          }}
          aria-label={copied ? "Email copied" : "Copy email address"}
          className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none ${
            copied
              ? "border-[#171a14] bg-[#171a14] font-semibold text-[#c7f542] shadow-[3px_3px_0_0_#3d7418]"
              : "border-[#d3d1c4] bg-[#fbfaf6] text-[#3d4136] hover:border-[#171a14] hover:text-[#171a14] hover:shadow-[3px_3px_0_0_#171a14]"
          }`}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden />
          )}
          {copied ? "copied" : "copy email"}
        </button>
        <button
          onClick={() => window.print()}
          aria-label="Print résumé"
          title="Print / save as PDF"
          className="inline-flex items-center gap-2 border border-[#171a14] bg-[#171a14] px-4 py-2 font-mono text-xs font-semibold text-[#c7f542] shadow-[3px_3px_0_0_#3d7418] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#3d7418] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_0_#3d7418]"
        >
          <Printer className="h-3.5 w-3.5" /> save as pdf
        </button>
      </div>
    </div>
  );
}
