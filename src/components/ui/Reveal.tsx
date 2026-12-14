"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

const offsets = {
  fade: {},
  up: { y: 32 },
  left: { x: -32 },
  right: { x: 32 },
  zoom: { scale: 0.92 },
};

export function Reveal({ children, type = "up", delay = 0, className }: { children: ReactNode; type?: keyof typeof offsets; delay?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offsets[type] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  );
}
