"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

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
        initial={false}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12, pointerEvents: visible ? "auto" : "none" }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-24 left-4 z-50 grid h-12 w-12 place-items-center border border-line bg-carbon-2 text-muted shadow-[3px_3px_0_0_rgba(199,245,66,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542] active:translate-y-0 active:shadow-none lg:bottom-6 lg:left-24"
      >
        <ArrowUp className="h-4 w-4" />
      </motion.a>
    </nav>
  );
}