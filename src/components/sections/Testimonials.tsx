"use client";

import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { asset, site, testimonials } from "@/lib/site";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = testimonials[index];
  const step = (d: number) => setIndex((i) => (i + d + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (hover || paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, [hover, paused, reduce]);

  return (
    <Section id="testimonials" title="What customers say" intro={site.isDraft ? "Sample layout. Add real reviews, with each customer's permission, before launch." : undefined}>
      <div className="mx-auto max-w-3xl" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
        <div className="min-h-72 overflow-hidden" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="wait">
            <m.figure key={index} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="glass rounded-[2rem] p-8 sm:p-12">
              <p className="text-xl text-gold" role="img" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating) + "☆".repeat(5 - t.rating)}</p>
              <blockquote className="mt-5 font-display text-2xl leading-relaxed">{t.review}</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <Image src={asset(t.image)} alt="" width={56} height={56} className="rounded-full" />
                <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-muted">{t.role}</span></span>
              </figcaption>
            </m.figure>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          {([["left", "Previous review", () => step(-1)], [paused ? "play" : "pause", paused ? "Start auto sliding" : "Pause auto sliding", () => setPaused((p) => !p)], ["right", "Next review", () => step(1)]] as const).map(([icon, label, action]) => (
            <button key={label} type="button" aria-label={label} onClick={action} className="glass grid size-11 place-items-center rounded-full">
              <Icon name={icon} className="size-5" />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
