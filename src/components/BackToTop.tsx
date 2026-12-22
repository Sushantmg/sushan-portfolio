"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const pct = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const fill = useMotionTemplate`conic-gradient(rgba(199,245,66,0.28) ${pct}%, rgba(199,245,66,0.04) ${pct}%)`;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 700);
  });

  return (
    // A landmark, so assistive technology can tell this floating control
    // apart from the main content.
    <nav aria-label="Back to top">
      <motion.a
        href="#top"
        aria-label="Back to top"
        title="Back to top (t)"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12, pointerEvents: visible ? "auto" : "none" }}
        transition={{ duration: 0.25 }}
        className="group fixed bottom-24 left-4 z-50 grid h-12 w-12 place-items-center overflow-hidden border border-line bg-carbon-2 text-muted shadow-[3px_3px_0_0_rgba(199,245,66,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542] active:translate-y-0 active:shadow-none lg:bottom-6 lg:left-24"
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: fill, opacity: 0.65 }}
        />
        <ArrowUp className="relative h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </motion.a>
    </nav>
  );
}
