"use client";

import { useEffect, useState } from "react";

/**
 * "In this note" outline with scroll-spy: the paragraph currently
 * being read is highlighted acid so long entries feel navigable.
 * Paragraphs carry ids note-p-1…n (set in the journal article page).
 */
export function JournalToc({ items }: { items: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = items
      .map((_, i) => document.getElementById(`note-p-${i + 1}`))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = sections.indexOf(entry.target as HTMLElement);
          if (idx !== -1) setActive(idx);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="In this note"
      className="mt-10 border border-line bg-carbon-2 p-5 shadow-[4px_4px_0_0_rgba(199,245,66,0.18)]"
    >
      <p className="label text-acid">/ in this note</p>
      <ol className="mt-3 space-y-2">
        {items.map((label, i) => {
          const isActive = i === active;
          return (
            <li key={i}>
              <a
                href={`#note-p-${i + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={`group flex items-baseline gap-3 text-sm transition-all duration-200 ${
                  isActive ? "translate-x-1 text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`font-mono text-[0.65rem] transition-colors duration-200 ${
                    isActive ? "text-acid" : "text-muted group-hover:text-acid"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`truncate font-mono text-[0.78rem] transition-colors duration-200 ${
                    isActive ? "text-acid" : "group-hover:text-acid"
                  }`}
                >
                  {label}…
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
