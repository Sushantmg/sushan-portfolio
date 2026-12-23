import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SubpageHeader } from "@/components/SubpageHeader";
import { ArrowKeyNav } from "@/components/ArrowKeyNav";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ShareActions } from "@/components/ShareActions";
import {
  notes,
  noteBySlug,
  noteReadTime,
  noteSlug,
  projectsForNote,
  projectSlug,
  slugify,
} from "@/lib/data";
import { siteUrl, RSS_ALTERNATE } from "@/lib/site";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: noteSlug(n.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = noteBySlug(slug);
  if (!note) return { title: "Note not found" };

  return {
    title: note.title,
    description: note.excerpt,
    robots: { index: true, follow: true },
    alternates: { canonical: `/journal/${slug}`, ...RSS_ALTERNATE },
    openGraph: {
      title: `${note.title} · Sushan Tamang`,
      description: note.excerpt,
      url: `/journal/${slug}`,
      type: "article",
      publishedTime: `${note.date}T00:00:00.000Z`,
      tags: note.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${note.title} · Sushan Tamang`,
      description: note.excerpt,
    },
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = noteBySlug(slug);
  if (!note) notFound();

  const ordered = [...notes].sort((a, b) => (a.date < b.date ? 1 : -1));
  const position = ordered.findIndex((n) => n.title === note.title);
  // Chronological, so these must not wrap around: at the ends there is
  // simply nothing newer or nothing older.
  const newer = position > 0 ? ordered[position - 1] : undefined;
  const older =
    position < ordered.length - 1 ? ordered[position + 1] : undefined;

  const url = siteUrl(`/journal/${slug}`);
  const relatedProjects = projectsForNote(note);
  const wordCount = note.body
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  // Entry tags are disjoint across the log, so "related" here means
  // most-recent other entries rather than shared tags.
  const relatedNotes = [...notes]
    .filter((n) => n.title !== note.title)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: note.title,
        description: note.excerpt,
        datePublished: `${note.date}T00:00:00.000Z`,
        dateModified: `${note.date}T00:00:00.000Z`,
        url,
        keywords: note.tags.join(", "),
        wordCount: note.body.join(" ").trim().split(/\s+/).filter(Boolean).length,
        timeRequired: `PT${noteReadTime(note)}M`,
        isPartOf: { "@type": "Blog", "@id": siteUrl("/journal#blog") },
        author: {
          "@type": "Person",
          name: "Sushan Tamang",
          url: siteUrl("/"),
        },
        publisher: {
          "@type": "Person",
          name: "Sushan Tamang",
          url: siteUrl("/"),
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Journal",
            item: siteUrl("/journal"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: note.title,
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
        leftHref={newer ? `/journal/${slugify(newer.title)}` : undefined}
        rightHref={older ? `/journal/${slugify(older.title)}` : undefined}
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

      <SubpageHeader
        backHref="/journal"
        backLabel="all notes"
        containerClass="max-w-3xl"
      />

      <article className="page-in relative z-10 mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <nav aria-label="Breadcrumb" className="label flex items-center gap-2 text-muted">
          <Link href="/" className="transition-colors hover:text-acid">
            home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/journal" className="transition-colors hover:text-acid">
            journal
          </Link>
        </nav>

        <time
          dateTime={note.date}
          className="mt-8 block font-mono text-xs text-acid"
        >
          {note.date}
        </time>

        <h1 className="font-display mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
          {note.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {note.tags.map((t) => (
            <span
              key={t}
              className="border border-line bg-carbon-2 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-muted"
            >
              {t}
            </span>
          ))}
          <span className="font-mono text-[0.65rem] text-muted">
            {noteReadTime(note)} min read
          </span>
          <span aria-hidden className="text-line">
            /
          </span>
          <span className="font-mono text-[0.65rem] text-muted">
            <span className="text-acid">
              {wordCount >= 1000
                ? `~${(wordCount / 1000).toFixed(1)}k`
                : wordCount}
            </span>{" "}
            words
          </span>
        </div>

        <div className="mt-5">
          <ShareActions
            title={`${note.title} · Sushan Tamang`}
            text={note.excerpt}
            url={url}
          />
        </div>

        <p className="font-display mt-10 border border-line border-l-2 border-l-acid bg-carbon-2 p-5 text-xl font-light italic leading-snug text-muted shadow-[4px_4px_0_0_rgba(199,245,66,0.2)]">
          {note.excerpt}
        </p>

        {note.body.length > 2 && (
          <nav
            aria-label="In this note"
            className="mt-10 border border-line bg-carbon-2 p-5 shadow-[4px_4px_0_0_rgba(199,245,66,0.18)]"
          >
            <p className="label text-acid">/ in this note</p>
            <ol className="mt-3 space-y-2">
              {note.body.map((paragraph, i) => (
                <li key={i}>
                  <a
                    href={`#note-p-${i + 1}`}
                    className="group flex items-baseline gap-3 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[0.65rem] text-acid">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate font-mono text-[0.78rem] group-hover:text-acid">
                      {paragraph.trim().split(/\s+/).slice(0, 9).join(" ")}…
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-10 space-y-6">
          {note.body.map((paragraph, i) => (
            <p
              key={i}
              id={`note-p-${i + 1}`}
              className={`scroll-mt-28 text-[1.02rem] leading-[1.8] text-ink/90 ${
                i === 0 ? "drop-cap" : ""
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {(newer || older) && (
          <nav
            aria-label="Note navigation"
            className="mt-16 grid gap-4 border-t border-line pt-6 sm:grid-cols-2"
          >
            {newer ? (
              <Link
                href={`/journal/${slugify(newer.title)}`}
                className="group flex flex-col border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
              >
                <span className="label text-muted">
                  newer{" "}
                  <span
                    aria-hidden
                    className="ml-1 border border-line px-1 font-mono text-[0.55rem] text-acid"
                  >
                    ←
                  </span>
                </span>
                <span className="font-display mt-2 text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                  {newer.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {older && (
              <Link
                href={`/journal/${slugify(older.title)}`}
                className="group flex flex-col border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542] sm:text-right"
              >
                <span className="label text-muted">
                  older{" "}
                  <span
                    aria-hidden
                    className="ml-1 border border-line px-1 font-mono text-[0.55rem] text-acid"
                  >
                    →
                  </span>
                </span>
                <span className="font-display mt-2 text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                  {older.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {relatedNotes.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center gap-3">
              <span className="label text-acid">/ keep reading</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedNotes.map((rn) => (
                <li key={rn.title}>
                  <Link
                    href={`/journal/${slugify(rn.title)}`}
                    data-cursor-label="read next"
                    className="group flex h-full flex-col border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
                  >
                    <time
                      dateTime={rn.date}
                      className="font-mono text-[0.65rem] text-acid"
                    >
                      {rn.date}
                    </time>
                    <span className="font-display mt-2 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-acid">
                      {rn.title}
                    </span>
                    <span className="mt-3 font-mono text-[0.62rem] text-muted">
                      {noteReadTime(rn)} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedProjects.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center gap-3">
              <span className="label text-acid">/ related builds</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedProjects.slice(0, 4).map((project) => (
                <li key={project.name}>
                  <Link
                    href={`/case/${projectSlug(project.name)}`}
                    data-cursor-label="open"
                    className="group flex h-full flex-col border border-line bg-carbon-2 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]"
                  >
                    <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                      {project.name}
                    </span>
                    <span className="label mt-1 text-muted">
                      {project.tagline}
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

        <p className="mt-10 font-mono text-[0.7rem] text-muted">
          <span className="text-acid">note:</span> part of the build log —{" "}
          <Link
            href="/feed.xml"
            type="application/rss+xml"
            className="text-acid underline underline-offset-2 hover:text-ink"
          >
            subscribe via RSS
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
