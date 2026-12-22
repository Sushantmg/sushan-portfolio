import { ArrowUpRight } from "lucide-react";
import { certifications, profile, projects } from "@/lib/data";
import { CountUp } from "./CountUp";
import { Reveal, SectionHeading } from "./Reveal";

const stats = [
  { to: 10, pad: 0, suffix: "+", label: "marketplaces scraped" },
  { to: certifications.length, pad: 2, suffix: "", label: "certs & diplomas" },
  { to: projects.length, pad: 2, suffix: "", label: "production projects" },
  { to: 3, pad: 2, suffix: "", label: "LLM integrations" },
];

const focuses = [
  { title: "AI & LLM engineering", desc: "RAG pipelines, MCP tooling, and agents shipped in real products.", href: "#projects" },
  { title: "Scalable web platforms", desc: "Multi-service MERN & Next.js architectures with clean system design.", href: "#experience" },
  { title: "Security-first systems", desc: "JWT auth, sessions, and strict file-boundary models by default.", href: "#skills" },
  { title: "Fast, human UI", desc: "Interfaces that feel obvious — backed by performance discipline.", href: "#contact" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32 lg:pl-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <SectionHeading
          index="01"
          eyebrow="About"
          watermark="心"
          sectionId="about"
          title={
            <>
              Software that has{" "}
              <em className="font-light italic text-acid">a brain</em>
              — that&apos;s the whole point.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="drop-cap max-w-2xl text-lg leading-relaxed text-ink sm:text-2xl">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 border-l-2 border-acid pl-5">
                <p className="label text-muted">languages</p>
                <p className="mt-2 font-mono text-sm text-ink">
                  English / Nepali — fluent in both, friendly in all.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1">
            <div className="grid grid-cols-2 gap-3 lg:hidden">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.06}>
                  <div className="group border border-line bg-carbon-2 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]">
                    <p className="font-display text-4xl font-semibold text-acid transition-transform duration-300 group-hover:-translate-y-0.5">
                      <CountUp to={stat.to} pad={stat.pad} suffix={stat.suffix} />
                    </p>
                    <p className="label mt-2 text-muted">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="hidden flex-col gap-3 lg:flex">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.06}>
                  <div className="group flex items-center justify-between border border-line bg-carbon-2 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:shadow-[4px_4px_0_0_#c7f542]">
                    <p className="font-display text-5xl font-semibold text-acid">
                      <CountUp to={stat.to} pad={stat.pad} suffix={stat.suffix} />
                    </p>
                    <p className="label text-muted">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {focuses.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <a
                href={f.href}
                aria-label={`${f.title} — jump to section`}
                className="group relative block h-full overflow-hidden border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-carbon-2 hover:shadow-[inset_0_-2px_0_0_#c7f542]">
                <span
                  aria-hidden
                  className="font-display pointer-events-none absolute -bottom-3 right-3 text-6xl font-bold text-ink/[0.05] transition-colors duration-300 group-hover:text-acid/15"
                >
                  0{i + 1}
                </span>
                <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 -translate-x-1 -translate-y-1 text-acid opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                <p className="font-mono text-xs text-muted">0{i + 1}.</p>
                <h3 className="font-display mt-3 text-xl font-semibold text-ink transition-colors duration-300 group-hover:text-acid">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.desc}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}