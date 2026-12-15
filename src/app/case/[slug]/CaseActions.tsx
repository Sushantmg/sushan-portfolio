"use client";

import { ExternalLink } from "lucide-react";
import { ShareActions } from "@/components/ShareActions";

export function CaseActions({
  title,
  text,
  url,
}: {
  title: string;
  text: string;
  url: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ShareActions title={title} text={text} url={url} />
      <a
        href={`/#case/${url.split("/").pop() ?? ""}`}
        aria-label="Open this case in the main site view"
        className="inline-flex items-center gap-1.5 border border-acid bg-acid px-3 py-2 font-mono text-[0.68rem] font-bold text-carbon shadow-[3px_3px_0_0_#ece9de] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#ece9de] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_0_#ece9de]"
      >
        <ExternalLink className="h-3 w-3" /> open in site
      </a>
    </div>
  );
}
