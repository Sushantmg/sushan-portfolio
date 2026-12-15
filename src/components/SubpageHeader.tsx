import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Kamon } from "./Kamon";

const NAV = [
  { label: "Projects", href: "/#projects" },
  { label: "Journal", href: "/journal" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Shared header for the article-style sub-pages (journal index, journal
 * entries, case files). Keeps the wordmark + back button consistent and
 * adds a real middle nav so these pages are not dead ends.
 */
export function SubpageHeader({
  backHref,
  backLabel,
  containerClass = "max-w-4xl",
}: {
  backHref: string;
  backLabel: string;
  containerClass?: string;
}) {
  return (
    <header className="relative z-10 border-b border-line">
      <div
        className={`mx-auto flex items-center justify-between gap-4 px-5 py-4 sm:px-8 ${containerClass}`}
      >
        <Link href="/" className="flex items-center gap-2">
          <Kamon className="h-8 w-8 text-acid" />
          <span className="font-display text-xl font-bold italic text-ink">
            sushan<span className="text-acid">.</span>
          </span>
        </Link>
        <nav
          aria-label="Sub-page"
          className="hidden items-center gap-5 font-mono text-[0.68rem] uppercase tracking-wider text-muted md:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline pb-0.5 transition-colors hover:text-acid"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[0.68rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542] active:translate-y-0 active:shadow-none"
        >
          <ArrowLeft className="h-3 w-3" /> {backLabel}
        </Link>
      </div>
    </header>
  );
}
