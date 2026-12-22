"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Flower2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Kamon } from "./Kamon";
import { Shortcuts } from "./Shortcuts";

const links = [
  { label: "About", href: "#about", index: "01" },
  { label: "Experience", href: "#experience", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Projects", href: "#projects", index: "04" },
  { label: "Education", href: "#education", index: "05" },
  { label: "Journal", href: "#journal", index: "06" },
  { label: "FAQ", href: "#faq", index: "07" },
  { label: "Contact", href: "#contact", index: "08" },
];

const KANJI = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
const kanjiOf = (index: string) => KANJI[(parseInt(index, 10) || 1) - 1];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [pct, setPct] = useState(0);
  const [petalsOn, setPetalsOn] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...links.map((l) => l.href.slice(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (active === "top") {
      document.title = "Sushan Tamang — Full-Stack & AI Developer";
      return;
    }
    const link = links.find((l) => l.href === `#${active}`);
    if (link) document.title = `${kanjiOf(link.index)} ${link.label} · Sushan Tamang`;
  }, [active]);

  // Mobile menu: move focus in on open, Escape closes it, and focus returns
  // to the toggle button when it closes.
  // Reflect the persisted petals preference (read on the next frame to
  // avoid a hydration mismatch with the server-rendered default).
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem("sushan:petals") === "off")
          setPetalsOn(false);
      } catch {}
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    }, 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
    };
  }, [open]);

  return (
    <>
      <div className="hidden lg:block">
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-y-0 left-0 z-40 flex w-16 flex-col items-center justify-between border-r border-line bg-carbon-2 py-6"
        >
          <motion.span
            className="absolute left-1 top-0 h-full w-[2px] origin-top bg-acid/70"
            style={{ scaleY: progress }}
          />

          <div className="relative flex flex-col items-center gap-3">
            <Kamon className="h-10 w-10 text-acid/80" />
            <a
              href="#top"
              className="font-display grid h-10 w-10 place-items-center border border-line text-lg font-bold italic text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
              aria-label="Top"
            >
              s.
            </a>
          </div>

          <nav className="flex flex-col items-center gap-5" aria-label="Section navigation">
            {links.map((link) => {
              const isActive = link.href === `#${active}`;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative flex items-center"
                  aria-label={link.label}
                  aria-current={isActive ? "true" : undefined}
                  title={`${link.index}. ${link.label}`}
                >
                  <span
                    className={`label absolute left-0 ml-[-6.5rem] flex items-center gap-2 whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? "text-acid"
                        : "text-transparent group-hover:text-acid"
                    }`}
                  >
                    <span className="kanji text-acid">
                      {kanjiOf(link.index)}
                    </span>
                    <span className="font-mono text-[0.55rem] text-muted">
                      /{link.index}
                    </span>
                    {link.label}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 transition-all duration-200 group-hover:scale-150 group-hover:bg-acid ${
                      isActive
                        ? "scale-150 bg-acid ring-[3px] ring-acid/25"
                        : "bg-muted"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPetalsOn((prev) => !prev);
                window.dispatchEvent(new CustomEvent("sushan:petals-toggle"));
              }}
              aria-pressed={petalsOn}
              aria-label="Toggle falling sakura petals"
              title="toggle sakura petals"
              className={`grid h-6 w-6 place-items-center border transition-all duration-200 ${
                petalsOn
                  ? "border-acid bg-acid/15 text-acid shadow-[2px_2px_0_0_rgba(199,245,66,0.4)]"
                  : "border-line text-muted hover:border-acid hover:text-acid"
              }`}
            >
              <Flower2 className="h-3 w-3" aria-hidden />
            </button>
            <Shortcuts trigger={<span aria-hidden>?</span>} />
            <span className="select-none border border-line px-1.5 py-1 font-mono text-[0.6rem] text-muted">
              ⌘k
            </span>
            <span className="select-none font-mono text-[0.6rem] text-muted">
              ~/<span className="text-acid">{active}</span>
            </span>
            <span
              className="select-none font-mono text-[0.6rem] text-muted"
              aria-hidden
            >
              <span className="text-acid">{pct}%</span>
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              title="GitHub — opens in a new tab"
              className="text-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-acid"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              title="LinkedIn — opens in a new tab"
              className="text-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-acid"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <span className="h-10 w-px bg-line" />
          </div>
        </motion.aside>
      </div>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 lg:hidden"
      >
        <div
          className={`border-b border-line transition-colors duration-300 ${
            // The open menu needs an opaque backdrop, otherwise the hero
            // content shows straight through the links.
            scrolled || open
              ? "bg-carbon/95 shadow-[0_10px_36px_rgba(0,0,0,0.45)] backdrop-blur"
              : "bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-3.5">
            <a href="#top" className="flex items-center gap-2">
              <Kamon className="h-8 w-8 text-acid" />
              <span className="font-display text-xl font-bold italic text-ink">
                sushan<span className="text-acid">.</span>
              </span>
            </a>
            <button
              ref={toggleRef}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid h-9 w-9 place-items-center border border-line text-ink transition-all duration-200 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          <motion.div
            className="h-[2px] origin-left bg-acid"
            style={{ scaleX: progress }}
          />

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-line"
              >
                <nav
                  id="mobile-nav"
                  ref={menuRef}
                  aria-label="Mobile section navigation"
                  className="flex flex-col px-5 py-2"
                >
                  {links.map((link) => {
                    const isActive = link.href === `#${active}`;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-baseline gap-3 border-b border-line/60 px-2 py-3.5 transition-all duration-200 last:border-0 hover:bg-acid/[0.06] ${
                          isActive
                            ? "shadow-[inset_3px_0_0_0_#c7f542]"
                            : ""
                        }`}
                      >
                        <span className="label text-acid">{kanjiOf(link.index)}</span>
                        <span
                          className={`text-sm font-medium transition-colors duration-200 ${
                            isActive ? "text-acid" : "text-ink group-hover:text-acid"
                          }`}
                        >
                          {link.label}
                        </span>
                        <ArrowUpRight
                          className={`ml-auto h-4 w-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isActive ? "text-acid" : "text-muted"
                          }`}
                        />
                      </a>
                    );
                  })}
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-acid px-6 py-3 text-sm font-bold text-carbon shadow-[4px_4px_0_0_#ece9de] transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    Get in touch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <div className="mb-2 mt-3 flex items-center justify-center gap-3">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="GitHub (opens in a new tab)"
                      title="GitHub — opens in a new tab"
                      className="grid h-10 w-10 place-items-center border border-line text-muted transition-all duration-200 hover:border-acid hover:text-acid"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="LinkedIn (opens in a new tab)"
                      title="LinkedIn — opens in a new tab"
                      className="grid h-10 w-10 place-items-center border border-line text-muted transition-all duration-200 hover:border-acid hover:text-acid"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label={`Email ${profile.email}`}
                      className="inline-flex h-10 items-center border border-line px-3 font-mono text-[0.65rem] text-muted transition-all duration-200 hover:border-acid hover:text-acid"
                    >
                      email
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}