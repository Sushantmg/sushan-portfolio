"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projectsUsingSkill, skillGroups, slugify } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";
import { SkillIcon } from "./SkillIcon";

const TOTAL_SKILLS = skillGroups.reduce((n, g) => n + g.skills.length, 0);

function trackSpotlight(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function highlightMatch(text: string, q: string) {
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-acid px-px text-carbon">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function Skills() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Pressing "/" anywhere (outside a field, with no overlay open) jumps
  // straight to the skills search — same convention as the chat input.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const inField =
        !!t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable);
      if (inField) return;
      if (document.querySelector("[data-chat-panel]")) return;
      if (document.querySelector('[role="dialog"]')) return;
      e.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = query.trim().toLowerCase();
  const groups = skillGroups
    .map((group) => ({
      ...group,
      // Matching the group label ("frontend", "devops"…) shows the
      // whole group instead of nothing — it reads as a category jump.
      skills: q
        ? group.label.toLowerCase().includes(q)
          ? group.skills
          : group.skills.filter((s) => s.toLowerCase().includes(q))
        : group.skills,
    }))
    .filter((group) => group.skills.length > 0);
  const matchCount = groups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32 lg:pl-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          watermark="道"
          sectionId="skills"
          title={
            <>
              The toolkit I{" "}
              <em className="font-light italic text-acid">actually use.</em>
            </>
          }
          description="Languages, frameworks, and infrastructure — everything I reach for when a build starts."
        />

        <div className="mb-8 border border-line bg-carbon p-4 shadow-[4px_4px_0_0_rgba(199,245,66,0.18)]">
          <div className="flex items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-acid" aria-hidden />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search the toolkit — try “react” or “rag”…"
              aria-label="Search skills"
              aria-keyshortcuts="/"
              className="w-full bg-transparent font-mono text-sm text-ink caret-acid placeholder:text-muted focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear skills search"
                className="grid h-7 w-7 shrink-0 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden
                className="hidden shrink-0 border border-line bg-carbon-2 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted sm:block"
              >
                /
              </kbd>
            )}
          </div>
          <p aria-live="polite" className="mt-2 font-mono text-[0.68rem] text-muted">
            showing <span className="text-acid">{matchCount}</span> of{" "}
            {TOTAL_SKILLS} skills
            {q ? ` matching “${query.trim()}”` : ""}
          </p>
        </div>

        {groups.length === 0 ? (
          <div className="border border-dashed border-line bg-carbon p-8 text-center">
            <p className="font-mono text-sm text-muted">
              no skills match{" "}
              <span className="text-ink">“{query.trim()}”</span> — try a shorter
              fragment, like “pipe” for pipelines.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 border border-acid bg-acid px-4 py-2 font-mono text-xs font-bold text-carbon shadow-[3px_3px_0_0_#ece9de] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
            >
              clear search
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, i) => {
              const proof = Array.from(
                new Map(
                  group.skills
                    .flatMap((skill) => projectsUsingSkill(skill))
                    .map((p) => [p.name, p]),
                ).values(),
              );
              return (
                <Reveal key={group.label} delay={0.05 * i}>
                  <div
                    onMouseMove={trackSpotlight}
                    className="spotlight group relative flex h-full flex-col overflow-hidden border border-line bg-carbon-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-acid to-sky transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <div className="flex items-baseline justify-between">
                      <h3 className="label text-acid">
                        <button
                          type="button"
                          onClick={() => setQuery(group.label)}
                          aria-label={`Filter to ${group.label} skills`}
                          title={`Filter to ${group.label}`}
                          className="cursor-pointer transition-colors hover:text-ink"
                        >
                          {group.label}
                        </button>
                        <span className="ml-2 text-muted">
                          · {group.skills.length}
                        </span>
                      </h3>
                      <span className="border border-line bg-carbon px-1.5 py-0.5 font-mono text-[0.62rem] text-muted transition-all duration-300 group-hover:border-acid group-hover:text-acid">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setQuery(skill)}
                          aria-label={`Filter skills by ${skill}`}
                          title={`Filter by ${skill}`}
                          className="flex cursor-pointer items-center gap-1.5 border border-line bg-carbon px-2.5 py-1.5 text-sm text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
                        >
                          <SkillIcon skill={skill} className="h-4 w-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-acid" />
                          {highlightMatch(skill, q)}
                        </button>
                      ))}
                    </div>
                    {proof.length > 0 && (
                      <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                        <span>in the wild</span>
                        {proof.map((p) => (
                          <a
                            key={p.name}
                            href={`#case/${slugify(p.name)}`}
                            className="inline-flex items-center gap-0.5 text-acid transition-colors hover:text-ink"
                          >
                            {p.name}
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
