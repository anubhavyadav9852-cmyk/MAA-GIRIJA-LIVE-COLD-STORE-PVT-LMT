import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="mb-14 max-w-2xl">
        <h2 id={`${id}-title`} className="text-4xl leading-tight sm:text-5xl">{title}</h2>
        {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
