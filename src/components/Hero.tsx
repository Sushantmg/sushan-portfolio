"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy, Download, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { certifications, profile, projects, roles } from "@/lib/data";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Kamon } from "./Kamon";
import { DayProgress } from "./DayProgress";
import { LiveClock } from "./LiveClock";
import { Magnetic } from "./Magnetic";
import { SkillIcon } from "./SkillIcon";
import { TiltCard } from "./TiltCard";

const TERMINAL_COMMANDS = [
  {
    cmd: "whoami",
    response:
      "sushan — full-stack & AI dev. RAG, MCP, MERN, Next.js. Open to work.",
  },
  {
    cmd: "skills --top",
    response:
      "TypeScript · React · Next.js · RAG · MCP · LangChain · Node.js · Docker · AWS",
  },
  {
    cmd: "ls ./projects",
    response: `${projects.length} builds: ${projects.map((p) => `${p.name}’${String(p.year).slice(2)}`).join(" · ")}`,
  },
  {
    cmd: "contact --me",
    response: `open to work — ${profile.email} · pokhara, nepal`,
  },
];

function TerminalCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [runId, setRunId] = useState(0);
  const [copied, setCopied] = useState(false);
  const [typedCmd, setTypedCmd] = useState("");
  const [typedResp, setTypedResp] = useState("");
  const active = TERMINAL_COMMANDS[activeIdx];
  const cmdDone = typedCmd === active.cmd;

  useEffect(() => {
    // No synchronous reset here (the lint rule forbids setState in the
    // effect body): the first timer ticks overwrite the previous command.
    let i = 0;
    const cmdTimer = setInterval(() => {
      i += 1;
      setTypedCmd(active.cmd.slice(0, i));
      if (i >= active.cmd.length) clearInterval(cmdTimer);
    }, 55);
    let j = 0;
    let respTimer: ReturnType<typeof setInterval> | undefined;
    const respDelay = setTimeout(() => {
      setTypedResp("");
      respTimer = setInterval(() => {
        j += 1;
        setTypedResp(active.response.slice(0, j));
        if (j >= active.response.length && respTimer)
          clearInterval(respTimer);
      }, 13);
    }, active.cmd.length * 55 + 180);
    return () => {
      clearInterval(cmdTimer);
      clearTimeout(respDelay);
      if (respTimer) clearInterval(respTimer);
    };
    // runId lets re-clicking the active command replay the typing.
  }, [activeIdx, active.cmd, active.response, runId]);

  return (
    <div
      className="hard-shadow border border-line bg-carbon-2 text-left"
      aria-label={`Terminal demo — try: ${TERMINAL_COMMANDS.map((c) => c.cmd).join(", ")}`}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-vermilion" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f4c95d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-acid" />
        </div>
        <span className="label text-muted">sushan@dev: ~/portfolio</span>
        <span className="label flex items-center gap-1.5 text-muted">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-acid" />
          zsh
        </span>
      </div>
      <div
        aria-hidden
        className="min-h-[168px] px-4 py-4 font-mono text-sm leading-8 sm:text-[0.82rem]"
      >
        <p className="text-muted">
          <span className="text-acid">sushan@dev</span>:~$ {typedCmd}
          {!cmdDone && <span className="caret ml-0.5 text-acid">▍</span>}
        </p>
        {cmdDone && (
          <p className="text-muted">
            <span className="text-acid">sushan@dev</span>:~${" "}
            <span className="text-ink">{typedResp}</span>
            {typedResp.length === active.response.length && (
              <span className="caret ml-0.5 text-acid">▍</span>
            )}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-line px-3 py-2.5">
        {TERMINAL_COMMANDS.map((c, i) => (
          <button
            key={c.cmd}
            type="button"
            onClick={() => {
              setActiveIdx(i);
              setRunId((n) => n + 1);
            }}
            aria-pressed={i === activeIdx}
            aria-label={`Run ${c.cmd} in terminal`}
            className={`border px-2 py-1 font-mono text-[0.65rem] transition-all duration-200 ${
              i === activeIdx
                ? "border-acid bg-acid font-bold text-carbon shadow-[2px_2px_0_0_#ece9de]"
                : "border-line text-muted hover:-translate-y-0.5 hover:border-acid hover:text-acid"
            }`}
          >
            $ {c.cmd}
          </button>
        ))}
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                `$ ${active.cmd}\n${active.response}`,
              );
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {}
          }}
          aria-label={copied ? "Terminal output copied" : "Copy terminal command and output"}
          className={`ml-auto inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.65rem] transition-all duration-200 ${
            copied
              ? "border-acid bg-acid font-bold text-carbon"
              : "border-line text-muted hover:-translate-y-0.5 hover:border-acid hover:text-acid"
          }`}
        >
          {copied ? (
            <Check className="h-3 w-3" aria-hidden />
          ) : (
            <Copy className="h-3 w-3" aria-hidden />
          )}
          {copied ? "copied" : "copy"}
        </button>
      </div>
    </div>
  );
}

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      {/* The rotator is decorative motion; give AT the full static list
          once instead of announcing every 2.6s swap. */}
      <span className="sr-only">roles: {roles.join(", ")}</span>
      <span
        aria-hidden
        className="relative inline-flex h-[1.35em] items-center overflow-hidden align-bottom"
      >
        <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[i]}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap"
        >
            {roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

function Line({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <span className="-mt-[0.1em] block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "115%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const [photoOpen, setPhotoOpen] = useState(false);
  const photoRef = useRef<HTMLDivElement>(null);

  useFocusTrap(photoOpen, photoRef);

  useEffect(() => {
    if (!photoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhotoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [photoOpen]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="top-heading"
      className="relative flex min-h-screen flex-col overflow-hidden pt-16 lg:pt-0 lg:pl-16"
    >
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-14"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -left-24 h-80 w-80 rounded-full bg-acid/10 blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-vermilion/[0.09] blur-[110px]"
        />
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, rotate: -20, scale: 0.85 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5"
            >
              <Kamon className="h-11 w-11 text-acid/75" />
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-display mb-8 flex max-w-xl items-start gap-3 border-l-2 border-acid pl-4 text-lg font-light italic leading-snug text-muted"
            >
              <span aria-hidden className="font-display -mt-1 text-4xl font-bold not-italic text-acid">
                “
              </span>
              <span>
                The best way to predict the future is to invent it.
                <footer className="label mt-2 not-italic text-muted">
                  — Alan Kay
                </footer>
              </span>
            </motion.blockquote>

            <motion.h1
              id="top-heading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="font-display max-w-3xl text-[2.9rem] font-semibold leading-[0.98] tracking-tight text-balance sm:text-7xl lg:text-8xl"
              style={{ y: yText }}
            >
              <Line delay={0.1}>
                Sushan <em className="font-light italic text-acid">Tamang.</em>
              </Line>
              <Line delay={0.22}>
                <span className="text-muted">I build</span> software{" "}
                <em className="gradient-acid-text font-light italic">with a brain.</em>
              </Line>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              <p>
              Full-stack developer engineering production-grade AI
              applications — RAG pipelines, MCP agents, real-time web
              systems — from Pokhara, Nepal. I turn messy problems into{" "}
              <span className="text-ink">fast, intuitive, deployable</span>{" "}
              software.
              </p>
              <p className="mt-5 flex items-center gap-3 font-mono text-[0.65rem] text-muted">
                <span className="hanko h-8 w-8 rotate-[-5deg] text-sm">
                  山
                </span>
                <span className="tategaki kanji text-[0.9rem] text-vermilion">
                  一期一会
                </span>
                <span className="text-muted">
                  every meeting, one chance — let&apos;s make it count
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-6 font-mono text-sm text-ink sm:text-base"
            >
              <span className="text-acid">❯</span>{" "}
              <span className="text-muted">currently</span>{" "}
              <RoleRotator />{" "}
              <span className="caret font-bold text-acid">▍</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.6 }}
              className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[0.65rem]"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 border border-acid/40 bg-carbon-2 px-2.5 py-1.5 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
                </span>
                open to work · 2026
              </a>
              <span className="inline-flex items-center gap-2 border border-line bg-carbon/50 px-2.5 py-1.5 text-muted">
                <span className="text-vermilion">合</span> pokhara, nepal <span className="text-acid">/</span> npt
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-acid px-6 py-3 text-sm font-bold text-carbon shadow-[4px_4px_0_0_#ece9de] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#ece9de] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#ece9de]"
              >
                View work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
              <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 border border-line bg-carbon-2 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[4px_4px_0_0_#c7f542] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              </Magnetic>
              <Magnetic>
              <Link
                href="/cv"
                className="group inline-flex items-center gap-2 border border-line bg-carbon-2 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[4px_4px_0_0_#c7f542] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Résumé
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              </Magnetic>
              <div className="ml-1 hidden items-center gap-3 sm:flex">
                <Magnetic strength={0.25}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  title="GitHub — opens in a new tab"
                  className="grid h-11 w-11 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  title="LinkedIn — opens in a new tab"
                  className="grid h-11 w-11 place-items-center border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                </Magnetic>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-14 max-w-md"
            >
              <TiltCard intensity={3}>
                <TerminalCard />
              </TiltCard>
            </motion.div>

            {/* Quick facts for small screens — the full strip below the
                fold of the desktop layout is hidden under lg. */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-2 font-mono text-[0.65rem] text-muted lg:hidden"
            >
              <span className="border border-line bg-carbon-2 px-2.5 py-1.5">
                <span className="text-acid">{projects.length}</span> production
                builds
              </span>
              <span className="border border-line bg-carbon-2 px-2.5 py-1.5">
                <span className="text-acid">{certifications.length}</span> certs
                &amp; diplomas
              </span>
              <span className="border border-line bg-carbon-2 px-2.5 py-1.5">
                pokhara, nepal · <span className="text-acid">npt</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 hidden flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs text-muted lg:flex"
            >
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 bg-acid" />
                B.Sc. Software Engineering · GCES, Pokhara
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 bg-acid" />
                RAG · MCP · MERN · LangChain
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 bg-acid" />
                Open to internships & freelance
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 animate-pulse bg-acid" />
                <LiveClock timeZone="Asia/Kathmandu" />
                <span className="text-muted">:: NPT</span>
              </span>
              <DayProgress />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]">
              {/* Floating badges over the photo — decorative, click-through. */}
              <span
                aria-hidden
                className="glass-panel floaty pointer-events-none absolute -left-3 top-8 z-10 hidden items-center gap-2 border border-acid/50 px-3 py-2 font-mono text-[0.62rem] text-acid shadow-[3px_3px_0_0_rgba(199,245,66,0.35)] sm:flex"
                style={{ "--float-rotate": "-2deg" } as React.CSSProperties}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
                </span>
                pokhara · 28.21°n 83.99°e
              </span>
              <span
                aria-hidden
                className="kanji pointer-events-none absolute -bottom-4 right-6 z-10 grid h-12 w-12 rotate-6 place-items-center border border-vermilion/70 bg-carbon/90 text-lg text-vermilion shadow-[3px_3px_0_0_rgba(255,106,68,0.35)]"
              >
                飛
              </span>
              <TiltCard className="group relative rotate-2 transition-transform duration-500 hover:rotate-0">
                <div className="pointer-events-none absolute -inset-2 -z-10 border border-acid/60" />
                <button
                  type="button"
                  data-cursor-label="expand"
                  onClick={() => setPhotoOpen(true)}
                  aria-label="View full photo"
                  className="relative block aspect-[9/16] w-full cursor-zoom-in overflow-hidden border border-line bg-carbon-2"
                >
                  <Image
                    src="/images/drone.jpg"
                    alt="Aerial shot of Sushan from above, captured with a DJI drone"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 340px"
                    className="object-cover grayscale contrast-105 transition-all duration-700 group-hover:grayscale-0"
                  />
                  <span className="absolute bottom-3 right-3 grid place-items-center border border-acid bg-carbon/90 px-2 py-1 font-mono text-[0.6rem] text-acid opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    view full
                  </span>
                </button>
              </TiltCard>
              <div className="mt-3 flex items-center justify-between border border-line bg-carbon-2 px-3 py-2 font-mono text-[0.62rem] text-muted">
                <span>aerial self-portrait · dji</span>
                <span className="text-acid">pokhara · 2026</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-6 left-8 hidden lg:block"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted"
          >
            <span className="label">scroll</span>
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </motion.div>

      <div className="group/ticker relative z-10 border-t border-line bg-carbon-2 py-3.5">
        <div className="mask-fade-x flex overflow-hidden">
          <div aria-hidden className="ticker flex shrink-0 items-center gap-8 pr-8">
            {Array.from({ length: 3 }).flatMap((_, copy) =>
              [
                "TypeScript",
                "React",
                "Next.js",
                "RAG",
                "MCP",
                "LangChain",
                "Node.js",
                "Python",
                "MongoDB",
                "Prisma",
                "Docker",
                "AWS",
              ].map((item, i) => (
                <span
                  key={`${copy}-${item}-${i}`}
                  className="font-mono flex items-center gap-8 whitespace-nowrap text-xs uppercase tracking-[0.2em] text-muted"
                >
                  <span className="flex items-center gap-2">
                    <SkillIcon skill={item} className="h-3.5 w-3.5 text-acid" />
                    {item}
                  </span>
                  <span>/</span>
                </span>
              )),
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {photoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-carbon/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setPhotoOpen(false)}
          >
            <motion.figure
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-full w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
              ref={photoRef}
              role="dialog"
              aria-modal="true"
              aria-label="Full-size photo"
            >
              <div className="relative aspect-[9/16] overflow-hidden border border-line">
                <Image
                  src="/images/drone.jpg"
                  alt="Full-size aerial shot of Sushan from above, captured with a DJI drone"
                  fill
                  sizes="(min-width: 768px) 28vw, 90vw"
                  className="object-cover"
                />
                <span aria-hidden className="kanji pointer-events-none absolute right-3 top-3 text-2xl text-acid/40">
                  飛
                </span>
              </div>
              <figcaption className="flex items-center justify-between border-x border-b border-line bg-carbon-2 px-3 py-2 font-mono text-[0.65rem] text-muted">
                <span className="text-acid">pokhara · 2026</span>
                <span className="flex items-center gap-3">
                  <a
                    href="/images/drone.jpg"
                    download="sushan-drone-pokhara-2026.jpg"
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-acid"
                    aria-label="Download this photo"
                  >
                    <Download className="h-3 w-3" aria-hidden />
                    download
                  </a>
                  <span>
                    <span className="text-acid">esc</span> close
                  </span>
                </span>
              </figcaption>
              <button
                onClick={() => setPhotoOpen(false)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 grid h-8 w-8 place-items-center border border-line bg-carbon text-muted transition-colors hover:border-acid hover:text-acid"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}