import type { Metadata } from "next";
import {
  certifications,
  education,
  experience,
  languages,
  latestNoteDate,
  profile,
  projects,
  skillGroups,
} from "@/lib/data";

const updatedIso = `${latestNoteDate()}T00:00:00.000Z`;
const updatedLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(updatedIso));
import { siteUrl, RSS_ALTERNATE, SOCIAL_IMAGE } from "@/lib/site";
import { CvToolbar } from "./CvToolbar";

const DESCRIPTION = `${profile.name} — ${profile.role} based in ${profile.location}. Experience, projects, skills, education, and certifications in a print-ready résumé.`;

export const metadata: Metadata = {
  title: "CV",
  description: DESCRIPTION,
  alternates: {
    canonical: "/cv",
    ...RSS_ALTERNATE,
  },
  openGraph: {
    title: `CV — ${profile.name}`,
    description: DESCRIPTION,
    url: "/cv",
    type: "profile",
    siteName: profile.name,
    locale: "en_US",
    images: SOCIAL_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: `CV — ${profile.name}`,
    description: DESCRIPTION,
    images: SOCIAL_IMAGE.map((i) => i.url),
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      description: profile.summary,
      url: siteUrl("/cv"),
      image: siteUrl("/images/drone.jpg"),
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pokhara",
        addressCountry: "NP",
      },
      sameAs: [profile.github, profile.linkedin],
      knowsLanguage: languages,
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.title,
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
    },
    {
      "@type": "ProfilePage",
      name: `CV — ${profile.name}`,
      url: siteUrl("/cv"),
      description: DESCRIPTION,
      mainEntity: { "@type": "Person", name: profile.name },
    },
  ],
};

const INK = "#171a14";

function Block({
  kanji,
  title,
  children,
}: {
  kanji: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="cv-block mt-7 break-inside-avoid">
      <div className="mb-3 flex items-center gap-3 border-b border-[#dedcd0] pb-2">
        <span className="kanji border border-[#b8332a]/50 px-1.5 py-0.5 text-[0.62rem] text-[#b8332a]">
          {kanji}
        </span>
        <h2 className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.22em] text-[#3d4136]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function CvPage() {
  const contact = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: profile.location },
    { label: "github.com/Sushantmg", href: profile.github },
    { label: "linkedin.com/in/sushan-tamang-9406712b1", href: profile.linkedin },
  ];

  return (
    // The CV is a light document. `text-[#171a14]` is set here so headings
    // inherit the document's ink colour instead of the dark-theme body
    // colour, which was rendering them invisible against the cream sheet.
    <main className="cv-main min-h-screen bg-[#eceadf] px-4 py-6 text-[#171a14] sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-[860px]">
        <CvToolbar />

        <article className="cv-sheet border border-[#dedcd0] bg-[#fbfaf6] p-6 shadow-[10px_10px_0_0_rgba(23,26,20,0.14)] sm:p-11">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-[2.6rem]">
                {profile.name}
              </h1>
              <p className="mt-1 font-mono text-sm font-medium uppercase tracking-[0.18em] text-[#3d7418]">
                {profile.role}
              </p>
            </div>
            <span className="hanko grid h-12 w-12 rotate-[-6deg] place-items-center border-2 border-[#b8332a] text-lg text-[#b8332a]">
              履
            </span>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.72rem] text-[#5d6154]">
            {contact.map((item) => (
              <li key={item.label} className="after:ml-5 after:text-[#c9c7ba] last:after:content-['']">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "me noopener noreferrer" : undefined}
                    className="underline decoration-[#c9c7ba] underline-offset-2 transition-colors hover:text-[#3d7418]"
                  >
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            ))}
          </ul>

          <Block kanji="要" title="Profile">
            <p className="text-[0.92rem] leading-relaxed text-[#31352b]">
              {profile.summary}
            </p>
          </Block>

          <Block kanji="行" title="Experience">
            <ol className="space-y-5">
              {experience.map((item, i) => (
                <li key={item.company} className="grid gap-2 sm:grid-cols-12">
                  <div className="font-mono text-[0.68rem] text-[#5d6154] sm:col-span-3">
                    <span className="text-[#b8332a]">0{i + 1}</span>
                    {"current" in item && item.current && (
                      <span className="ml-2 border border-[#3d7418]/40 px-1 py-0.5 text-[0.6rem] uppercase tracking-wider text-[#3d7418]">
                        current
                      </span>
                    )}
                  </div>
                  <div className="sm:col-span-9">
                    <p className="font-display text-[1.02rem] font-semibold leading-tight">
                      {item.company}
                    </p>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#5d6154]">
                      {item.role}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2 text-[0.85rem] leading-relaxed text-[#31352b]"
                        >
                          <span className="mt-[0.55rem] h-1 w-1 shrink-0 bg-[#3d7418]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#dedcd0] bg-[#f2f0e7] px-1.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-[#5d6154]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block kanji="作" title={`Selected work — ${projects.length} projects`}>
            {projects.find((p) => p.featured) && (
              <div className="mb-3 border border-[#3d7418]/40 bg-[#f2f7e8] p-3">
                <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#3d7418]">
                  Featured build — {projects.find((p) => p.featured)!.year}
                </p>
                <p className="font-display mt-1 text-[1.05rem] font-semibold leading-tight">
                  {projects.find((p) => p.featured)!.name}
                  <span className="ml-2 font-sans text-[0.82rem] font-normal text-[#5d6154]">
                    — {projects.find((p) => p.featured)!.tagline}
                  </span>
                </p>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#31352b]">
                  {projects.find((p) => p.featured)!.description}
                </p>
              </div>
            )}
            <ul className="divide-y divide-[#eae8dd]">
              {projects.map((p) => (
                <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2">
                  <span className="font-display text-[0.95rem] font-semibold">
                    {p.name}
                    <span className="ml-2 font-mono text-[0.62rem] font-normal text-[#b8332a]">
                      {p.year}
                    </span>
                    <span className="ml-2 font-sans text-[0.8rem] font-normal text-[#5d6154]">
                      — {p.tagline}
                    </span>
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-wider text-[#5d6154]">
                    {p.tags.join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <div className="grid gap-6 sm:grid-cols-2">
            <Block kanji="技" title="Skills">
              <dl className="space-y-2">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <dt className="font-mono text-[0.64rem] font-bold uppercase tracking-[0.16em] text-[#3d7418]">
                      {group.label}
                    </dt>
                    <dd className="text-[0.85rem] leading-relaxed text-[#31352b]">
                      {group.skills.join(", ")}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[0.64rem] font-bold uppercase tracking-[0.16em] text-[#3d7418]">
                    Languages
                  </dt>
                  <dd className="text-[0.85rem] leading-relaxed text-[#31352b]">
                    {languages.join(", ")}
                  </dd>
                </div>
              </dl>
            </Block>

            <div>
              <Block kanji="学" title="Education">
                <ul className="space-y-2">
                  {education.map((e) => (
                    <li key={e.degree} className="text-[0.85rem] leading-relaxed text-[#31352b]">
                      <span className="font-semibold">{e.degree}</span>
                      <span className="block font-mono text-[0.68rem] text-[#5d6154]">
                        {e.school} · {e.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block kanji="証" title={`Certifications — ${certifications.length}`}>
                <ul className="space-y-1.5">
                  {certifications.map((c) => (
                    <li
                      key={c.title}
                      className="text-[0.8rem] leading-snug text-[#31352b]"
                    >
                      <span className="font-medium">{c.title}</span>
                      <span className="block font-mono text-[0.62rem] uppercase tracking-wider text-[#5d6154]">
                        {c.issuer}
                        {c.verify ? (
                          <>
                            {" · "}
                            <a
                              href={c.verify}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-[#c9c7ba] underline-offset-2 transition-colors hover:text-[#3d7418]"
                            >
                              verify
                            </a>
                          </>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </Block>
            </div>
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#dedcd0] pt-3 font-mono text-[0.62rem] text-[#5d6154]">
            <span>Project case files &amp; full write-ups available in the portfolio</span>
            <span className="hidden sm:inline">
              updated <time dateTime={updatedIso}>{updatedLabel}</time>
            </span>
            <span style={{ color: INK }}>
              {profile.name} · {profile.role}
            </span>
          </footer>
        </article>
      </div>
    </main>
  );
}