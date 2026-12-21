"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * ← / → keyboard navigation between neighbouring articles (case files,
 * journal entries). Ignored while typing in a field or while any modal
 * dialog is open, so it never hijacks inputs or overlay shortcuts.
 */
export function ArrowKeyNav({
  leftHref,
  rightHref,
}: {
  leftHref?: string;
  rightHref?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const inField =
        !!t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable);
      if (inField) return;
      if (document.querySelector('[role="dialog"]')) return;
      const href = e.key === "ArrowLeft" ? leftHref : rightHref;
      if (!href) return;
      e.preventDefault();
      router.push(href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [leftHref, rightHref, router]);

  return null;
}
