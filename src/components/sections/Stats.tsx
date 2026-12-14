"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { site, stats } from "@/lib/site";

/** Server renders the final value, so it is correct without JavaScript. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-US") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix]);

  return <span ref={ref}>{value.toLocaleString("en-US") + suffix}</span>;
}

export function Stats() {
  return (
    <section aria-label="Company figures" className="border-y border-line bg-linear-to-r from-(--brand-darker) via-(--brand-deep) to-(--brand-darker) px-5 py-20 text-[#f2efe6]">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-10 text-center lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-3">{s.label}</dt>
            <dd className="font-display text-5xl tabular-nums text-[#edd69f] sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></dd>
          </div>
        ))}
      </dl>
      {site.isDraft && <p className="mt-10 text-center text-sm">Sample figures. Replace with your own before launch.</p>}
    </section>
  );
}
