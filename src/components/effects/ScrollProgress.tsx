"use client";

import { m, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <m.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-linear-to-r from-[#1fa074] to-[#e6cd94]" />;
}
