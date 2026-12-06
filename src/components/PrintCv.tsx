import { Printer } from "lucide-react";
import Link from "next/link";

export function PrintCv() {
  return (
    <Link
      href="/cv"
      aria-label="Open the print-ready résumé"
      title="Open the print-ready résumé (save as PDF)"
      className="ml-2 inline-flex items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[0.65rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
    >
      <Printer className="h-3 w-3" /> print
    </Link>
  );
}
