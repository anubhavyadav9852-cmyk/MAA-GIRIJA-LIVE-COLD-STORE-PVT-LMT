"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

const shapes = [
  { pos: "left-[6%] top-[22%] size-16 rounded-2xl rotate-12", dur: 7 },
  { pos: "right-[8%] top-[18%] size-10 rounded-full", dur: 9 },
  { pos: "left-[14%] bottom-[12%] size-8 rounded-full", dur: 6 },
  { pos: "right-[4%] bottom-[20%] size-20 rounded-3xl -rotate-12", dur: 11 },
];

/** A watch-bezel ring around the business name: the page's signature element. */
function Seal() {
  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[26rem] place-items-center">
      <svg viewBox="0 0 400 400" className="bezel absolute inset-0" aria-hidden="true">
        <circle cx="200" cy="200" r="196" fill="none" stroke="var(--gold)" strokeOpacity="0.5" />
        <circle cx="200" cy="200" r="184" fill="none" stroke="var(--gold)" strokeWidth="14" strokeDasharray="1.2 8.43" />
        <circle cx="200" cy="200" r="184" fill="none" stroke="var(--gold)" strokeWidth="22" strokeDasharray="3 93.3" />
        <circle cx="200" cy="200" r="166" fill="none" stroke="var(--gold)" strokeOpacity="0.35" />
      </svg>
      <div className="glass grid aspect-square w-[72%] place-items-center rounded-full shadow-[0_0_120px_-10px_var(--glow),inset_0_0_60px_var(--glow)]">
        <div className="px-4 text-center">
          <p className="font-display text-4xl leading-tight text-gold sm:text-5xl">Maa Girija</p>
          <p className="mt-2 text-sm text-muted">Live Cold Store Pvt. Ltd.</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const slow = useTransform(scrollY, [0, 800], [0, 120]);
  const fast = useTransform(scrollY, [0, 800], [0, -90]);

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden px-5 pb-16 pt-36 sm:px-8">
      <m.div aria-hidden="true" style={{ y: slow }} className="absolute inset-0">
        <div className="aurora -left-40 top-0 size-[34rem] bg-(--brand)/35" />
        <div className="aurora -right-32 bottom-0 size-[28rem] bg-[#c9a45c]/20 [animation-delay:-7s]" />
      </m.div>
      <m.div aria-hidden="true" style={{ y: fast }} className="absolute inset-0">
        {shapes.map((s) => (
          <m.span key={s.pos} className={`glass absolute block ${s.pos}`} animate={{ y: [0, -22, 0] }} transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut" }} />
        ))}
      </m.div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div className="rise text-center lg:text-left">
          <h1 className="text-5xl leading-[1.05] sm:text-7xl xl:text-8xl">Premium {site.product.replace(/ /g, "\u00a0")} Supplier</h1>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
            Delivering high-quality {site.product} with trusted service, competitive pricing, and reliable supply.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <ButtonLink href="#contact">Get Quote</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">Contact Us</ButtonLink>
          </div>
        </div>
        <Seal />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
    </section>
  );
}
