"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CountUp({
  to,
  suffix,
  pad = 0,
  duration = 1300,
}: {
  to: number;
  suffix?: string;
  pad?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    // Reduced-motion visitors get the final number immediately instead
    // of watching it count up.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rafReduced = requestAnimationFrame(() => setVal(to));
      return () => cancelAnimationFrame(rafReduced);
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const display = String(val).padStart(pad, "0");
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}