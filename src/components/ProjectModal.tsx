"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  Share2,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { useEffect, useRef, useState } from "react";
import { slugify, type Project } from "@/lib/data";
import { useFocusTrap } from "@/lib/useFocusTrap";

const accents: Record<string, string> = {
  "from-violet-500 to-fuchsia-500": "bg-acid",
  "from-cyan-400 to-blue-600": "bg-sky",
  "from-amber-400 to-orange-600": "bg-vermilion",
  "from-emerald-400 to-teal-600": "bg-acid",
  "from-rose-400 to-red-600": "bg-vermilion",
  "from-lime-400 to-green-600": "bg-sky",
  "from-orange-500 to-red-500": "bg-vermilion",
};

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  index,
  total,
  prevLabel,
  nextLabel,
}: {
  project: Project | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  index?: number;
  total?: number;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Horizontal swipe on non-interactive areas steps through projects —
  // the touch equivalent of the ←/→ keys. Vertical scrolls and taps on
  // links/buttons are untouched (guarded by the closest() check).
  const onTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) onNext?.();
      else onPrev?.();
    }
  };
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useFocusTrap(project !== null, panelRef);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0 });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const inField =
        !!el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable);
      if (inField) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onPrev, onNext]);

  // Share the canonical case page rather than the in-page fragment, so links
  // that leave the site still land somewhere real.
  const caseUrl = () =>
    `${window.location.origin}/case/${slugify(project?.name ?? "")}`;

  const copyLink = async () => {
    const slug = slugify(project?.name ?? "");
    try {
      await navigator.clipboard.writeText(caseUrl());
      setCopiedSlug(slug);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(
        () => setCopiedSlug((cur) => (cur === slug ? null : cur)),
        1600,
      );
    } catch {}
  };

  const shareLink = async () => {
    const title = `${project?.name ?? ""} · case file`;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({
          title,
          text: project?.tagline ?? "",
          url: caseUrl(),
        });
        return;
      }
    } catch {}
    await copyLink();
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-carbon/90 p-4 backdrop-blur-sm sm:items-center sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-full w-full max-w-2xl overflow-hidden border border-acid/30 bg-carbon-2 shadow-[8px_8px_0_0_#c7f542]"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} case file`}
          >
            <div className={`h-1.5 ${accents[project.accent] ?? "bg-acid"}`} />
            <div className="flex items-start justify-between border-b border-line px-6 py-5">
              <div>
                <div className="flex items-center gap-2">
                  {"featured" in project && project.featured ? (
                    <span className="kanji rotate-[-2deg] border border-vermilion/60 px-1.5 py-0.5 text-[0.6rem] text-vermilion">
                      注目
                    </span>
                  ) : (
                    <span className="label text-muted">/ case</span>
                  )}
                  {typeof index === "number" && total ? (
                    <span className="font-mono text-[0.65rem] text-muted">
                      <span className="text-acid">
                        {String(index + 1).padStart(2, "0")}
                      </span>{" "}
                      / {String(total).padStart(2, "0")}
                    </span>
                  ) : null}
                </div>
                <h3 className="font-display mt-2 text-balance text-3xl font-semibold text-ink">
                  {project.name}
                </h3>
                <p className="label mt-1 text-muted">{project.tagline}</p>
              </div>
              <div className="flex items-center gap-2">
                {onPrev && (
                  <button
                    onClick={onPrev}
                    aria-label={
                      prevLabel
                        ? `Previous project: ${prevLabel}`
                        : "Previous project"
                    }
                    title={prevLabel ? `prev: ${prevLabel}` : undefined}
                    className="grid h-9 w-9 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}
                {onNext && (
                  <button
                    onClick={onNext}
                    aria-label={
                      nextLabel ? `Next project: ${nextLabel}` : "Next project"
                    }
                    title={nextLabel ? `next: ${nextLabel}` : undefined}
                    className="grid h-9 w-9 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close project details"
                  className="grid h-9 w-9 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div ref={scrollRef} className="max-h-[60vh] overflow-y-auto px-6 py-5">
              <p className="text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="label text-acid">/ scope</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <p className="mt-3 border border-line bg-carbon px-3.5 py-3 font-mono text-xs leading-relaxed text-ink shadow-[3px_3px_0_0_rgba(199,245,66,0.25)]">
                <span className="text-acid">&gt;</span> {project.scope}
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="label text-acid">/ highlights</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="group flex items-start gap-2.5 px-2 py-1 text-sm text-ink transition-all duration-200 hover:bg-carbon hover:shadow-[inset_3px_0_0_0_#c7f542]"
                  >
                    <span className="mt-1 text-acid transition-transform duration-200 group-hover:translate-x-0.5">
                      ▸
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2">
                <span className="label text-acid">/ stack</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-line bg-carbon px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-3 font-mono text-[0.65rem] text-muted">
              <span>
                {slugify(project.name)} · case file
              </span>
              <span className="flex flex-wrap items-center gap-3">
                {"liveUrl" in project && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live demo (opens in a new tab)`}
                    title="Opens in a new tab"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-acid"
                  >
                    <ExternalLink className="h-3 w-3" />
                    live
                  </a>
                )}
                {(("repoUrl" in project && project.repoUrl) || ("github" in project && project.github)) && (
                  <a
                    href={(project.repoUrl || project.github) as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} GitHub repository (opens in a new tab)`}
                    title="Opens in a new tab"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-acid"
                  >
                    <GitHubIcon className="h-3 w-3" />
                    github
                  </a>
                )}
                <a
                  href={`/case/${slugify(project.name)}`}
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-acid"
                >
                  <ExternalLink className="h-3 w-3" />
                  full page
                </a>
                <button
                  onClick={copyLink}
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-acid"
                >
                  <Link2 className="h-3 w-3" />
                  {copiedSlug === slugify(project.name) ? "copied" : "copy link"}
                </button>
                <button
                  onClick={shareLink}
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-acid"
                >
                  <Share2 className="h-3 w-3" />
                  share
                </button>
                <span className="text-acid">
                  {onPrev || onNext ? "← → navigate · " : ""}esc close
                  <span className="sm:hidden"> · swipe ← →</span>
                </span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}