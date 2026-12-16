import Link from "next/link";
import packageJson from "../../package.json";
import { latestNoteDate, profile } from "@/lib/data";
import { Kamon } from "./Kamon";
import { LiveClock } from "./LiveClock";

const updatedIso = `${latestNoteDate()}T00:00:00.000Z`;
const updated = new Date(updatedIso);
const updatedLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(updated);

export function Footer() {
  return (
    <footer className="bg-carbon lg:pl-16">
      <div aria-hidden className="w-full">
        <svg
          className="block h-2 w-full"
          viewBox="0 0 32 8"
          preserveAspectRatio="none"
        >
          <polygon
            points="0,8 4,0 8,8 12,0 16,8 20,0 24,8 28,0 32,8"
            fill="#1a1e17"
          />
        </svg>
      </div>
      <div className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 font-mono text-xs text-muted sm:flex-row sm:px-8 lg:px-14">
        <p>
          © {new Date().getFullYear()} {profile.name}
          <span className="ml-2 inline-block align-middle">
            <span className="hanko inline-grid h-5 w-5 rotate-[-4deg] text-[0.6rem]">
              山
            </span>
          </span>
        </p>
        <p className="flex items-center gap-2">
          built by hand <span className="text-acid">→</span> next.js ·
          typescript · tailwind
          <span className="text-line">/</span> pokhara, npt
          <span className="ml-2 inline-flex items-center gap-1.5 text-acid">
            <span className="h-1 w-1 animate-pulse bg-acid" />
            <LiveClock timeZone="Asia/Kathmandu" />
          </span>
          <span className="border border-line px-1.5 py-0.5 text-[0.58rem] text-muted">
            v{packageJson.version}
          </span>
        </p>
        <p className="flex items-center gap-2 font-mono text-[0.65rem] text-muted">
          <span className="text-acid">updated</span>
          <time dateTime={updatedIso}>{updatedLabel}</time>
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 border border-line px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
        >
          <span className="text-acid">↑</span> back to top
        </a>
        </div>
        <nav
          aria-label="Footer"
          className="mx-auto mt-5 flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-line px-5 pt-4 font-mono text-[0.65rem] uppercase tracking-wider sm:justify-between sm:px-8 lg:px-14"
        >
          <Link href="/cv" className="link-underline transition-colors hover:text-acid">
            résumé
          </Link>
          <Link href="/journal" className="link-underline transition-colors hover:text-acid">
            journal
          </Link>
          <a
            href="/feed.xml"
            type="application/rss+xml"
            className="link-underline transition-colors hover:text-acid"
          >
            rss
          </a>
          <a
            href="https://github.com/Sushantmg/sushan-portfolio"
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="View site source on GitHub (opens in a new tab)"
            className="link-underline transition-colors hover:text-acid"
          >
            source
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="Sushan Tamang on GitHub (opens in a new tab)"
            className="link-underline transition-colors hover:text-acid"
          >
            github
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="Sushan Tamang on LinkedIn (opens in a new tab)"
            className="link-underline transition-colors hover:text-acid"
          >
            linkedin
          </a>
          <a
            href="/sitemap.xml"
            className="link-underline transition-colors hover:text-acid"
          >
            sitemap
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="link-underline transition-colors hover:text-acid"
          >
            {profile.email}
          </a>
        </nav>
      </div>

      <div aria-hidden className="mt-10 overflow-hidden px-2">
        <p className="footer-wordmark text-center text-[19vw] lg:text-[15rem]">
          SUSHAN
        </p>
      </div>

      <div className="mx-auto mt-2 flex max-w-6xl items-center justify-center gap-4 px-5 pb-2 sm:px-8 lg:px-14">
        <span className="h-px w-20 bg-line sm:w-40" />
        <Kamon className="h-6 w-6 text-acid/60" />
        <span className="hanko inline-grid h-6 w-6 rotate-[-4deg] text-[0.65rem]">
          終
        </span>
        <Kamon className="h-6 w-6 text-acid/40" />
        <span className="h-px w-20 bg-line sm:w-40" />
      </div>
    </footer>
  );
}