"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { noteReadTime, noteSlug, notes } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function Journal() {
  const [tag, setTag] = useState<string | null>(null);

  const tags = Array.from(new Set(notes.flatMap((n) => n.tags)));
  const visible = tag ? notes.filter((n) => n.tags.includes(tag)) : notes;

  return (
    <section id="journal" aria-labelledby="journal-heading" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32 lg:pl-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <SectionHeading
          index="06"
          eyebrow="Journal"
          watermark="記"
          sectionId="journal"
          title={
            <>
              Field notes from the{" "}
              <em className="font-light italic text-acid">build log.</em>
            </>
          }
          description="Short entries written while shipping — what worked, what didn't, and why."
        />

        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter journal entries by tag"
        >
          <button
            onClick={() => setTag(null)}
            aria-pressed={tag === null}
            className={`border px-3 py-1.5 font-mono text-[0.68rem] transition-all duration-200 ${
              tag === null
                ? "border-acid bg-acid text-carbon shadow-[3px_3px_0_0_#ece9de]"
                : "border-line text-muted hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
            }`}
          >
            all · {notes.length}
          </button>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(tag === t ? null : t)}
              aria-pressed={tag === t}
              className={`border px-3 py-1.5 font-mono text-[0.68rem] transition-all duration-200 ${
                tag === t
                  ? "border-acid bg-acid text-carbon shadow-[3px_3px_0_0_#ece9de]"
                  : "border-line text-muted hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
              }`}
            >
              {t.toLowerCase()} ·{" "}
              {notes.filter((n) => n.tags.includes(t)).length}
            </button>
          ))}
        </div>

        <div className="border-t border-line">
          {visible.map((note, i) => (
            <Reveal key={note.title} delay={0.04 * i}>
              <article className="group relative grid gap-3 overflow-hidden border-b border-line py-8 transition-all duration-300 hover:bg-carbon/60 hover:shadow-[inset_3px_0_0_0_#c7f542] sm:grid-cols-12 sm:gap-6 sm:px-4">
                <span
                  aria-hidden
                  className="font-display pointer-events-none absolute -top-2 right-4 hidden text-6xl font-bold leading-none text-ink/[0.04] transition-colors duration-300 group-hover:text-acid/10 lg:block"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="font-mono text-xs text-acid sm:col-span-2 sm:pt-1.5">
                  <time dateTime={note.date}>{note.date.slice(0, 4)}</time>
                </div>
                <div className="sm:col-span-10">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-ink transition-colors duration-300 group-hover:text-acid sm:text-2xl">
                      <Link
                        href={`/journal/${noteSlug(note.title)}`}
                        data-cursor-label="read"
                        className="link-underline inline-flex items-start gap-2"
                      >
                        {note.title}
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acid"
                        />
                      </Link>
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-ink">
                    {note.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {!tag && i === 0 && (
                      <span className="kanji rotate-[-2deg] border border-vermilion/60 bg-vermilion/10 px-1.5 py-0.5 text-[0.6rem] text-vermilion">
                        最新 latest
                      </span>
                    )}
                    {note.tags.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTag(t)}
                        className="font-mono border border-line bg-carbon px-2.5 py-1 text-[0.68rem] uppercase tracking-wider text-muted transition-colors hover:border-acid hover:text-acid"
                      >
                        {t}
                      </button>
                    ))}
                    <span className="inline-flex items-center gap-1.5 border border-line bg-carbon px-2 py-1 font-mono text-[0.62rem] text-muted transition-colors duration-300 group-hover:border-acid/40 group-hover:text-acid">
                      <Clock className="h-3 w-3" aria-hidden />
                      {noteReadTime(note)} min read
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.7rem] text-muted">
            <span>
              <span className="text-acid">note:</span> more entries coming —
              this log is written between builds.
            </span>
            <Link
              href="/journal"
              className="group inline-flex items-center gap-1 text-acid underline decoration-acid/40 underline-offset-2 transition-all duration-200 hover:text-ink hover:decoration-acid"
            >
              all entries
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="/feed.xml"
              type="application/rss+xml"
              className="inline-flex items-center gap-1 text-acid underline decoration-acid/40 underline-offset-2 transition-all duration-200 hover:text-ink hover:decoration-acid"
            >
              rss
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
