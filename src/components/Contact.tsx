import { ArrowUpRight, Clock, FileText, Mail, MapPin, Phone } from "lucide-react";
import { LiveClock } from "./LiveClock";
import { profile } from "@/lib/data";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { PrintCv } from "./PrintCv";
import { Reveal, SectionHeading } from "./Reveal";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const FAQS = [
  {
    q: "Are you open to work?",
    a: "Yes — internships, freelance projects, and collaborations. Sushan usually replies within 24 hours, and the contact form above is the fastest way to reach him.",
  },
  {
    q: "What kind of software do you build?",
    a: "Production-grade AI applications (RAG pipelines, MCP agents, LLM integrations), scalable MERN and Next.js platforms, and real-time web systems — from Pokhara, Nepal.",
  },
  {
    q: "Which stack do you reach for?",
    a: "TypeScript end to end: React and Next.js on the frontend, Node.js/Express and Python/FastAPI services behind them, with MongoDB (including Atlas Vector Search), PostgreSQL, Prisma, Supabase, Docker, and AWS underneath.",
  },
  {
    q: "Where can I read about your projects in depth?",
    a: "Every project has a full case file — scope, highlights, and stack — linked from the projects section, and the journal documents how the systems were built and what broke along the way.",
  },
  {
    q: "Where is the résumé?",
    a: "The CV page is print-ready: open it in the browser and save it as a PDF with one click.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-20 border-t border-line bg-carbon-2 py-24 sm:py-32 lg:pl-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="08"
              eyebrow="Contact"
              watermark="縁"
              sectionId="contact"
              title={
                <>
                  Got a build in mind?{" "}
                  <em className="font-light italic text-acid">Let&apos;s talk.</em>
                </>
              }
              description="Open to internships, freelance, and collaborations. I usually reply within 24 hours."
            />

            <Reveal>
              <div className="mb-8 flex max-w-md items-center gap-3 border border-acid/40 bg-carbon p-4 shadow-[4px_4px_0_0_rgba(199,245,66,0.25)]">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-acid" />
                </span>
                <p className="font-mono text-xs leading-relaxed text-muted">
                  <span className="text-acid">available now</span> — internships,
                  freelance &amp; collabs. usually replies within 24h.
                </p>
                <span className="kanji ml-auto hidden shrink-0 text-vermilion sm:block">
                  連絡
                </span>
              </div>
            </Reveal>

            <Reveal>
              <span className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display group inline-block text-2xl font-semibold text-ink underline decoration-acid decoration-2 underline-offset-8 transition-all duration-300 hover:text-acid hover:decoration-vermilion sm:text-2xl"
                >
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
                <PrintCv />
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 space-y-2 font-mono text-sm text-muted">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-acid" /> {profile.phone}
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-acid" /> Pokhara, Nayagaun-15,
                  Kaski, Nepal
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-acid" aria-hidden />
                  <span>
                    <LiveClock timeZone="Asia/Kathmandu" />{" "}
                    <span className="text-muted">· pokhara now (npt)</span>
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="shikiji-frame hard-shadow flex h-full flex-col justify-between border border-line bg-carbon">
              <div className="border-b border-line p-5">
                <p className="label text-muted">
                  / quick message
                </p>
              </div>
              <ContactForm />
              <div className="p-5">
                <p className="label mb-4 text-muted">
                  / links & socials
                </p>
                <div className="grid gap-px bg-line sm:grid-cols-2">
                  {[
                    { label: "GitHub", icon: GitHubIcon, href: profile.github, external: true },
                    { label: "LinkedIn", icon: LinkedInIcon, href: profile.linkedin, external: true },
                    { label: "Source", icon: GitHubIcon, href: "https://github.com/Sushantmg/sushan-portfolio", external: true },
                    { label: "Email", icon: Mail, href: `mailto:${profile.email}` },
                    { label: "Call", icon: Phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
                    { label: "Résumé", icon: FileText, href: "/cv" },
                  ].map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={
                        isExternal
                          ? link.label === "GitHub" || link.label === "LinkedIn"
                            ? "me noopener noreferrer"
                            : "noopener noreferrer"
                          : undefined
                      }
                      aria-label={isExternal ? `${link.label} (opens in a new tab)` : undefined}
                      title={isExternal ? "Opens in a new tab" : undefined}
                      className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-carbon p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-carbon-2 hover:shadow-[inset_0_-2px_0_0_#c7f542]"
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-acid/0 transition-colors duration-300 group-hover:bg-acid/40" />
                      {isExternal && (
                        <ArrowUpRight
                          aria-hidden
                          className="absolute right-3 top-3 h-3.5 w-3.5 text-acid opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      )}
                      <link.icon className="h-6 w-6 text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-acid" />
                      <span className="label text-muted transition-colors duration-300 group-hover:text-ink">
                        {link.label}
                      </span>
                    </a>
                  );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div id="faq" className="mt-20 scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="kanji label border border-acid/40 bg-carbon px-2 py-1 text-acid shadow-[2px_2px_0_0_rgba(199,245,66,0.35)]">
                七
              </span>
              <span className="label text-muted">/ faq</span>
              <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-line via-acid/40 to-transparent" />
              <span aria-hidden className="kanji text-[0.7rem] text-vermilion">
                質疑
              </span>
            </div>
            <h3 className="font-display mt-6 text-3xl font-semibold text-ink sm:text-4xl">
              Common{" "}
              <em className="font-light italic text-acid">questions.</em>
            </h3>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 border-t border-line">
              {FAQS.map((faq, i) => (
                <details
                  key={faq.q}
                  open={i === 0}
                  className="faq-item group border-b border-line"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="faq-q font-display text-lg font-medium text-ink transition-colors duration-300 group-hover:text-acid">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden
                      className="faq-icon grid h-8 w-8 shrink-0 place-items-center border border-line font-mono text-base text-acid group-hover:border-acid"
                    >
                      +
                    </span>
                  </summary>
                  <div className="faq-body">
                    <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}