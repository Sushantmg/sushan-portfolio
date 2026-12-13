import type { Metadata } from "next";
import Link from "next/link";
import { Kamon } from "@/components/Kamon";

export const metadata: Metadata = {
  title: "Not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div
        aria-hidden
        className="fixed inset-0 bg-[linear-gradient(to_right,#c7f542_1px,transparent_1px),linear-gradient(to_bottom,#c7f542_1px,transparent_1px)] bg-[size:5rem_1rem] opacity-[0.03]"
      />
      <span aria-hidden className="pointer-events-none absolute -top-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-acid/10 blur-[110px]" />
      <span
        aria-hidden
        className="footer-wordmark pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[30vw] leading-none"
      >
        404
      </span>

      <Kamon className="relative h-20 w-20 text-acid/80" />
      <p className="label relative mt-8 text-acid">/ 404</p>
      <h1 className="font-display relative mt-4 text-5xl font-bold italic text-ink sm:text-7xl">
        道迷い<span className="text-acid">.</span>
      </h1>
      <span className="tategaki floaty kanji relative mt-6 text-2xl text-vermilion">
        迷子
      </span>
      <p className="relative mt-6 max-w-md font-mono text-sm leading-relaxed text-muted">
        lost on the path —{" "}
        <span className="text-ink">michimayoi</span>. this page doesn&apos;t
        exist, but the way home is close.
      </p>
      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-acid px-6 py-3 text-sm font-bold text-carbon shadow-[4px_4px_0_0_#ece9de] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#ece9de] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#ece9de]"
        >
          帰る home
        </Link>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 border border-line bg-carbon-2 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[4px_4px_0_0_#c7f542] active:translate-y-0 active:shadow-none"
        >
          see work
        </Link>
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 border border-line bg-carbon-2 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[4px_4px_0_0_#c7f542] active:translate-y-0 active:shadow-none"
        >
          field notes
        </Link>
      </div>
    </main>
  );
}