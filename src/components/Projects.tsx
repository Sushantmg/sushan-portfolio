"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, slugify, type Project } from "@/lib/data";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading, StaggerGroup, StaggerItem } from "./Reveal";
import { TiltCard } from "./TiltCard";

const accents: Record<string, string> = {
  "from-violet-500 to-fuchsia-500": "bg-acid",
  "from-cyan-400 to-blue-600": "bg-sky",
  "from-amber-400 to-orange-600": "bg-vermilion",
  "from-emerald-400 to-teal-600": "bg-acid",
  "from-rose-400 to-red-600": "bg-vermilion",
  "from-lime-400 to-green-600": "bg-sky",
  "from-orange-500 to-red-500": "bg-vermilion",
};

const caseHash = (slug: string) => `#case/${slug}`;

function readHash(): string | null {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#case\/([\w-]+)$/);
  return match ? match[1] : null;
}

function writeHash(slug: string | null, replace: boolean) {
  const url = `${window.location.pathname}${window.location.search}${
    slug ? caseHash(slug) : ""
  }`;
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState<"curated" | "az" | "new" | "old">(
    "curated",
  );

  const tagCounts = projects
    .flatMap((p) => p.tags)
    .reduce<Record<string, number>>((acc, t) => {
      acc[t] = (acc[t] ?? 0) + 1;
      return acc;
    }, {});
  const topTags = Object.entries(tagCounts).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );

  const filtered = tag
    ? projects.filter((p) => p.tags.includes(tag))
    : projects;
  const visible =
    sort === "az"
      ? [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      : sort === "new"
        ? [...filtered].sort(
            (a, b) => b.year - a.year || a.name.localeCompare(b.name),
          )
        : sort === "old"
          ? [...filtered].sort(
              (a, b) => a.year - b.year || a.name.localeCompare(b.name),
            )
          : filtered;

  useEffect(() => {
    const slug = readHash();
    if (!slug) return;
    const found = projects.find((p) => slugify(p.name) === slug);
    if (!found) return;
    const id = setTimeout(() => {
      setActive(found);
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const sync = () => {
      const slug = readHash();
      const found = slug
        ? (projects.find((p) => slugify(p.name) === slug) ?? null)
        : null;
      setActive(found);
      // A `#case/<slug>` fragment matches no element id, so the browser scrolls
      // to the top before the modal opens. Pull the viewport back to the
      // projects grid so closing the modal doesn't dump the reader at the top.
      if (found) {
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const open = (project: Project) => {
    setActive(project);
    writeHash(slugify(project.name), false);
  };

  const close = () => {
    setActive(null);
    writeHash(null, true);
  };

  const step = (dir: -1 | 1) => {
    if (!active) return;
    const i = projects.findIndex((p) => p.name === active.name);
    const next =
      projects[(i + dir + projects.length) % projects.length];
    setActive(next);
    writeHash(slugify(next.name), true);
  };

  const activeIndex = active
    ? projects.findIndex((p) => p.name === active.name)
    : -1;
  const prevProject =
    activeIndex >= 0
      ? projects[(activeIndex - 1 + projects.length) % projects.length]
      : undefined;
  const nextProject =
    activeIndex >= 0
      ? projects[(activeIndex + 1) % projects.length]
      : undefined;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative scroll-mt-20 border-t border-line bg-carbon-2 py-24 sm:py-32 lg:pl-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          watermark="作"
          sectionId="projects"
          title={
            <>
              Things I&apos;ve{" "}
              <em className="font-light italic text-acid">shipped.</em>
            </>
          }
          description="Production platforms and experiments across AI, e-commerce, and infrastructure."
        />

        <div className="mb-8 border border-line bg-carbon p-4 shadow-[4px_4px_0_0_rgba(199,245,66,0.18)]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="label text-muted">/ filter by tag</p>
            <div className="flex flex-wrap items-center gap-3">
              <p aria-live="polite" className="font-mono text-[0.68rem] text-muted">
                showing <span className="text-acid">{visible.length}</span> of{" "}
                {projects.length} builds{tag ? ` tagged “${tag}”` : ""}
              </p>
              <span aria-hidden className="hidden text-line sm:inline">
                /
              </span>
              <span
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Sort projects"
              >
                {(
                  [
                    ["curated", "curated"],
                    ["az", "a–z"],
                    ["new", "newest"],
                    ["old", "oldest"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSort(value)}
                    aria-pressed={sort === value}
                    className={`border px-2 py-1 font-mono text-[0.62rem] transition-all duration-200 ${
                      sort === value
                        ? "border-acid bg-acid font-bold text-carbon"
                        : "border-line text-muted hover:border-acid hover:text-acid"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by tag">
          <button
            onClick={() => setTag(null)}
            aria-pressed={tag === null}
            className={`border px-3 py-1.5 font-mono text-[0.68rem] transition-all duration-200 ${
              tag === null
                ? "border-acid bg-acid text-carbon shadow-[3px_3px_0_0_#ece9de]"
                : "border-line text-muted hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
            }`}
          >
            all · {projects.length}
          </button>
          {topTags.map(([t, count]) => (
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
              {t.toLowerCase()} · {count}
            </button>
          ))}
          </div>
        </div>

        <StaggerGroup
          key={`${tag ?? "all"}-${sort}`}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) => {
            const i = projects.findIndex((p) => p.name === project.name);
            return (
            <StaggerItem key={project.name}>
              <TiltCard intensity={6} className="h-full">
                <button
                  type="button"
                  data-cursor-label="view case"
                  onClick={() => open(project)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${e.clientX - rect.left}px`,
                    );
                    e.currentTarget.style.setProperty(
                      "--my",
                      `${e.clientY - rect.top}px`,
                    );
                  }}
                  className={`shine spotlight group relative flex h-full w-full cursor-pointer flex-col overflow-hidden border bg-carbon text-left transition-all duration-300 hover:-translate-y-1 hover:border-acid/60 hover:shadow-[6px_6px_0_0_#c7f542] ${
                    project.featured
                      ? "border-acid/60 bg-gradient-to-b from-acid/[0.07] to-transparent shadow-[4px_4px_0_0_rgba(199,245,66,0.45)]"
                      : "border-line"
                  }`}
                >
                  <span className="pointer-events-none absolute right-0 top-0 h-0 w-0 border-l-[16px] border-t-[16px] border-l-transparent border-t-vermilion/90 transition-colors duration-300 group-hover:border-t-vermilion" />
                  <div className={`h-1.5 ${accents[project.accent] ?? "bg-acid"} opacity-70 transition-opacity duration-300 group-hover:opacity-100`} />
                  <div className="flex h-full flex-col p-6">
                    <div className="flex items-start justify-between">
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted">
                          0{i + 1}
                        </span>
                        {"featured" in project && project.featured && (
                          <span className="kanji rotate-[-2deg] border border-vermilion/60 bg-vermilion/10 px-1.5 py-0.5 text-[0.6rem] text-vermilion">
                            注目 featured
                          </span>
                        )}
                        <span className="border border-line bg-carbon-2 px-1.5 py-0.5 font-mono text-[0.6rem] text-muted transition-colors duration-300 group-hover:border-acid/50 group-hover:text-acid">
                          {project.year}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acid" />
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-semibold text-ink transition-colors duration-300 group-hover:text-acid">
                      {project.name}
                    </h3>
                    <p className="label mt-1 text-muted">{project.tagline}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                      {project.tags.map((t) => (
                        <span
                          key={t}
                          className="border border-line bg-carbon-2 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted transition-all duration-300 group-hover:border-acid/40 group-hover:text-acid"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[0.65rem]">
                      <span className="text-transparent transition-colors duration-300 group-hover:text-acid">
                        詳細
                      </span>
                      <div className="flex items-center gap-3 text-muted">
                        {"liveUrl" in project && project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 transition-colors hover:text-acid"
                            aria-label={`Open ${project.name} live demo (opens in a new tab)`}
                            title="Opens in a new tab"
                          >
                            <ExternalLink className="h-3 w-3" />
                            live
                          </a>
                        )}
                        {("repoUrl" in project && project.repoUrl) || ("github" in project && project.github) ? (
                          <a
                            href={(project.repoUrl || project.github) as string}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 transition-colors hover:text-acid"
                            aria-label={`Open ${project.name} GitHub repository (opens in a new tab)`}
                            title="Opens in a new tab"
                          >
                            <GitHubIcon className="h-3 w-3" />
                            github
                          </a>
                        ) : null}
                        <span className="inline-flex items-center gap-1 border border-line px-2 py-1 transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:font-bold group-hover:text-carbon">
                          view case
                          <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </TiltCard>
            </StaggerItem>
            );
          })}
        </StaggerGroup>

        {visible.length === 0 && (
          <p className="font-mono text-sm text-muted">
            nothing tagged “{tag}” yet.
          </p>
        )}
      </div>

      <ProjectModal
        project={active}
        onClose={close}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        index={activeIndex >= 0 ? activeIndex : undefined}
        total={projects.length}
        prevLabel={prevProject?.name}
        nextLabel={nextProject?.name}
      />
    </section>
  );
}