import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ArrowKeyNav } from "@/components/ArrowKeyNav";
import { ReadingProgress } from "@/components/ReadingProgress";
import { SubpageHeader } from "@/components/SubpageHeader";
import {
  notesForProject,
  noteReadTime,
  noteSlug,
  projects,
  projectBySlug,
  projectSlug,
  slugify,
  type Project,
} from "@/lib/data";
import { siteUrl, RSS_ALTERNATE } from "@/lib/site";
import { CaseActions } from "./CaseActions";

const LANGUAGES = new Set(["TypeScript", "Python", "JavaScript"]);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: projectSlug(p.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Case not found" };

  const title = `${project.name} — ${project.tagline}`;
  const description = project.description;

  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/case/${slug}`, ...RSS_ALTERNATE },
    openGraph: {
      title: `${project.name} · Sushan Tamang`,
      description,
      url: `/case/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} · Sushan Tamang`,
      description,
    },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.name === project.name);
  const prevProject =
    projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const related = projects
    .filter((p) => p.name !== project.name)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => project.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  const url = siteUrl(`/case/${slug}`);
  const programmingLanguage = project.tags.filter((tag) => LANGUAGES.has(tag));
  const relatedNotes = notesForProject(project);

  const sameAs = [project.repoUrl, project.liveUrl].filter(
    (value): value is string => Boolean(value),
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#software`,
        name: project.name,
        headline: project.tagline,
        description: project.description,
        url,
        keywords: project.tags.join(", "),
        author: {
          "@type": "Person",
          name: "Sushan Tamang",
          url: siteUrl("/"),
        },
        dateCreated: `${project.year}-01-01`,
        ...(programmingLanguage.length > 0 ? { programmingLanguage } : {}),
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        name: `${project.name} — case study`,
        about: project.name,
        url,
        author: { "@type": "Person", name: "Sushan Tamang", url: siteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: siteUrl("/#projects"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <main className="grain relative min-h-screen">
      <ReadingProgress />
      <ArrowKeyNav
        leftHref={`/case/${projectSlug(prevProject.name)}`}
        rightHref={`/case/${projectSlug(nextProject.name)}`}
      />
      <div aria-hidden className="seigaiha fixed inset-0 z-0 opacity-[0.045]" />
      <div
        aria-hidden
        className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#c7f542_1px,transparent_1px),linear-gradient(to_bottom,#c7f542_1px,transparent_1px)] bg-[size:5rem_1rem] opacity-[0.03]"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SubpageHeader backHref="/#projects" backLabel="all projects" />

      <article className="page-in relative z-10 mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <span
          aria-hidden
          className="font-display pointer-events-none absolute right-2 top-6 -z-10 hidden select-none text-[9rem] font-bold leading-none text-ink/[0.05] sm:block"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <nav aria-label="Breadcrumb" className="label flex items-center gap-2 text-muted">
          <Link href="/" className="transition-colors hover:text-acid">
            home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/#projects" className="transition-colors hover:text-acid">
            projects
          </Link>
          <span aria-hidden>/</span>
          <span className="text-acid">{project.name}</span>
        </nav>

        <div className="mt-8 flex items-center gap-3">
          <span className="font-mono text-xs text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          {"featured" in project && project.featured && (
            <span className="kanji rotate-[-2deg] border border-vermilion/60 px-1.5 py-0.5 text-[0.6rem] text-vermilion">
              注目
            </span>
          )}
        </div>

        <h1 className="font-display mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          {project.name}
        </h1>
        <p className="label mt-3 text-muted">{project.tagline}</p>

        <p className="drop-cap mt-8 max-w-2xl text-lg leading-relaxed text-ink">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[0.65rem] text-muted">
          <span className="border border-line bg-carbon-2 px-2.5 py-1">
            case{" "}
            <span className="text-acid">
              {String(index + 1).padStart(2, "0")}
            </span>{" "}
            / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="border border-line bg-carbon-2 px-2.5 py-1">
            shipped <span className="text-acid">{project.year}</span>
          </span>
          <span className="border border-line bg-carbon-2 px-2.5 py-1">
            <span className="text-acid">{project.tags.length}</span> stack items
          </span>
          <span className="border border-line bg-carbon-2 px-2.5 py-1">
            <span className="text-acid">{project.highlights.length}</span>{" "}
            highlights
          </span>
        </div>

        <div className="mt-8">
          <CaseActions
            title={`${project.name} · case file`}
            text={project.tagline}
            url={url}
          />
        </div>

        <section className="mt-14">
          <div className="flex items-center gap-3">
            <span className="label text-acid">/ scope</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <p className="mt-3 font-mono text-sm leading-relaxed text-ink">
            <span className="text-acid">&gt;</span> {project.scope}
          </p>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-3">
            <span className="label text-acid">/ highlights</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="group flex items-start gap-3 px-2 py-1.5 text-sm leading-relaxed text-ink transition-all duration-200 hover:bg-carbon-2 hover:shadow-[inset_3px_0_0_0_#c7f542]"
              >
                <span className="mt-1.5 text-acid transition-transform duration-200 group-hover:translate-x-0.5">
                  ▸
                </span>
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-3">
            <span className="label text-acid">/ stack</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="border border-line bg-carbon-2 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {relatedNotes.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center gap-3">
              <span className="label text-acid">/ field notes</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-5 space-y-3">
              {relatedNotes.slice(0, 3).map((note) => (
                <li key={note.title}>
                  <Link
                    href={`/journal/${noteSlug(note.title)}`}
                    className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
                  >
                    <time
                      dateTime={note.date}
                      className="font-mono text-[0.65rem] text-acid"
                    >
                      {note.date}
                    </time>
                    <span className="font-display text-base font-semibold text-ink transition-colors group-hover:text-acid">
                      {note.title}
                    </span>
                    <span className="ml-auto font-mono text-[0.62rem] text-muted">
                      {noteReadTime(note)} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center gap-3">
              <span className="label text-acid">/ related work</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p.name}>
                  <Link
                    href={`/case/${slugify(p.name)}`}
                    data-cursor-label="open"
                    className="group flex h-full flex-col border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
                  >
                    <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                      {p.name}
                    </span>
                    <span className="mt-1 flex items-center gap-2">
                      <span className="border border-line bg-carbon px-1.5 py-0.5 font-mono text-[0.58rem] text-muted transition-colors group-hover:border-acid/50 group-hover:text-acid">
                        {p.year}
                      </span>
                      <span className="label truncate text-muted">
                        {p.tagline}
                      </span>
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-[0.62rem] text-muted transition-colors group-hover:text-acid">
                      open case <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {(project.liveUrl || (project as Project & { demoUrl?: string }).demoUrl) && (
            <a
              href={(project.liveUrl || (project as Project & { demoUrl?: string }).demoUrl) as string}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live demo (opens in a new tab)`}
              title="Opens in a new tab"
              className="hard-shadow-sm border border-line bg-carbon-2 px-4 py-2 font-mono text-xs text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid active:translate-y-0 active:shadow-none"
            >
              live demo
            </a>
          )}
          {(project.repoUrl || project.github || (project as Project & { repo?: string }).repo) && (
            <a
              href={(project.repoUrl || project.github || (project as Project & { repo?: string }).repo) as string}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} GitHub repository (opens in a new tab)`}
              title="Opens in a new tab"
              className="hard-shadow-sm border border-line bg-carbon-2 px-4 py-2 font-mono text-xs text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid active:translate-y-0 active:shadow-none"
            >
              github
            </a>
          )}
        </div>

        <nav
          aria-label="Case navigation"
          className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2"
        >
          <Link
            href={`/case/${projectSlug(prevProject.name)}`}
            aria-label={`Previous case: ${prevProject.name}`}
            className="group flex items-start gap-3 border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
          >
            <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-acid" />
            <span className="min-w-0">
              <span className="label block text-muted">
                prev case{" "}
                <span
                  aria-hidden
                  className="ml-1 border border-line px-1 font-mono text-[0.55rem] text-acid"
                >
                  ←
                </span>
              </span>
              <span className="font-display mt-1.5 block truncate text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                {prevProject.name}
              </span>
              <span className="label mt-1 block truncate text-muted">
                {prevProject.tagline}
              </span>
            </span>
          </Link>
          <Link
            href={`/case/${projectSlug(nextProject.name)}`}
            aria-label={`Next case: ${nextProject.name}`}
            className="group flex items-start justify-end gap-3 border border-line bg-carbon-2 p-4 text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542] sm:flex-row-reverse"
          >
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acid" />
            <span className="min-w-0">
              <span className="label block text-muted">
                next case{" "}
                <span
                  aria-hidden
                  className="ml-1 border border-line px-1 font-mono text-[0.55rem] text-acid"
                >
                  →
                </span>
              </span>
              <span className="font-display mt-1.5 block truncate text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                {nextProject.name}
              </span>
              <span className="label mt-1 block truncate text-muted">
                {nextProject.tagline}
              </span>
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
