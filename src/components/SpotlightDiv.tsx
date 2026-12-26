"use client";

import type { ReactNode } from "react";

/**
 * A div that tracks the pointer with the `.spotlight` radial glow
 * (CSS custom properties --mx/--my consumed in globals.css). Lets
 * server components get the hover spotlight without becoming
 * client components themselves.
 */
export function SpotlightDiv({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--mx",
          `${e.clientX - rect.left}px`,
        );
        e.currentTarget.style.setProperty(
          "--my",
          `${e.clientY - rect.top}px`,
        );
      }}
      className={className ? `spotlight ${className}` : "spotlight"}
    >
      {children}
    </div>
  );
}
