import { experience, projectsForCompany, slugify } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { SpotlightDiv } from "./SpotlightDiv";

const PROCESS_STEPS = [
  {
    kanji: "理解",
    title: "Discover",
    desc: "Read the problem first — constraints, data sources, and who is on the other side of the screen.",
  },
  {
    kanji: "設計",
    title: "Design",
    desc: "Sketch the architecture and the interface before writing code I get attached to.",
  },
  {
    kanji: "構築",
    title: "Build",
    desc: "Ship in tight loops — typed, checked, and lint-clean before it counts as done.",
  },
  {
    kanji: "出荷",
    title: "Ship",
    desc: "Deploy, watch it run in the real world, and iterate on whatever actually breaks.",
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative scroll-mt-20 border-t border-line bg-carbon-2 py-24 sm:py-32 lg:pl-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          watermark="行"
          sectionId="experience"
          title={
            <>
              Shipped work,{" "}
              <em className="font-light italic text-acid">not theory.</em>
            </>
          }
        />

        <div className="relative border-t border-line">
          {/* Timeline rail connecting the monogram tiles below. */}
          <span
            aria-hidden
            className="absolute bottom-0 left-[27px] top-0 hidden w-px bg-gradient-to-b from-acid/50 via-line to-transparent sm:block"
          />
          {experience.map((item, i) => {
            const cases = projectsForCompany(item.company);
            const monogram = item.company
              .split("—")[0]
              .trim()
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase();
            return (
            <Reveal key={item.company} delay={0.04 * i}>
              <SpotlightDiv className="group relative grid gap-2 border-b border-line py-8 transition-all duration-300 hover:bg-carbon/60 hover:shadow-[inset_3px_0_0_0_#c7f542] sm:grid-cols-12 sm:gap-6 sm:px-4">
                <div className="sm:col-span-1 sm:pt-0.5">
                  <span
                    aria-hidden
                    className="font-display grid h-11 w-11 place-items-center border border-line bg-carbon text-sm font-bold italic text-acid transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-carbon group-hover:shadow-[3px_3px_0_0_#ece9de]"
                  >
                    {monogram}
                  </span>
                  <span className="mt-2 block font-mono text-[0.62rem] text-muted">
                    0{i + 1}
                  </span>
                </div>
                <div className="sm:col-span-5 sm:pt-1.5">
                  <h3 className="font-display text-xl font-semibold text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-acid sm:text-2xl">
                    {item.company}
                  </h3>
                  <p className="label mt-1 text-muted">{item.role}</p>
                  {"current" in item && item.current && (
                    <span className="mt-2 inline-flex items-center gap-2 font-mono text-[0.62rem] text-acid">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                      </span>
                      current — 2026
                    </span>
                  )}
                </div>
                <div className="sm:col-span-6">
                  <ul className="space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-acid transition-colors duration-300 group-hover:bg-vermilion" />
                        <span className="transition-colors duration-300 group-hover:text-ink">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono border border-line bg-carbon px-2.5 py-1 text-[0.68rem] uppercase tracking-wider text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                    {cases.map((c) => (
                      <a
                        key={c.name}
                        href={`#case/${slugify(c.name)}`}
                        className="font-mono inline-flex items-center gap-1 border border-acid/40 px-2.5 py-1 text-[0.68rem] uppercase tracking-wider text-acid transition-colors duration-200 hover:bg-acid hover:text-carbon"
                      >
                        {c.name} case
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </SpotlightDiv>
            </Reveal>
            );
          })}
        </div>

        <div className="mt-16">
          <Reveal>
            <p className="label flex items-center gap-3 text-muted">
              / how i work
              <span aria-hidden className="h-px flex-1 bg-line" />
              <span aria-hidden className="kanji text-[0.7rem] text-vermilion">
                ◯
              </span>
            </p>
          </Reveal>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.07} className="h-full">
                <div className="group relative h-full overflow-hidden bg-carbon-2 p-6 transition-colors duration-300 hover:bg-carbon">
                  <span
                    aria-hidden
                    className="kanji pointer-events-none absolute -right-1 top-2 text-4xl text-ink/[0.06] transition-colors duration-300 group-hover:text-acid/15"
                  >
                    {step.kanji}
                  </span>
                  <p className="font-mono text-xs text-muted">
                    0{i + 1}
                    <span className="text-acid">.</span>
                  </p>
                  <h3 className="font-display mt-3 text-xl font-semibold text-ink transition-colors duration-300 group-hover:text-acid">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}