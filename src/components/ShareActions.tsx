"use client";

import { Check, Link2, Printer, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Copy-link + native-share buttons shared by case files and journal entries.
 * Falls back to copying when the Web Share API is unavailable or rejected.
 */
export function ShareActions({
  title,
  text,
  url,
}: {
  title: string;
  text: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const share = async () => {
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, text, url });
        return;
      }
    } catch {}
    await copy();
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-live="polite"
        aria-label={copied ? "Link copied to clipboard" : "Copy link to clipboard"}
        title={copied ? "Copied" : "Copy link"}
        className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[0.68rem] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
          copied
            ? "border-acid bg-acid font-bold text-carbon shadow-[3px_3px_0_0_#ece9de]"
            : "border-line text-muted hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
        }`}
      >
        {copied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
        {copied ? "copied" : "copy link"}
      </button>
      <button
        type="button"
        onClick={share}
        aria-label="Share this page"
        title="Share"
        className="inline-flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[0.68rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542] active:translate-y-0 active:shadow-none"
      >
        <Share2 className="h-3 w-3" /> share
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        aria-label="Print this page"
        title="Print / save as PDF"
        className="inline-flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[0.68rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542] active:translate-y-0 active:shadow-none"
      >
        <Printer className="h-3 w-3" /> print
      </button>
    </>
  );
}
