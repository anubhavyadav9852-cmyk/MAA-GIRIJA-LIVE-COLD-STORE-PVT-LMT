"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { asset, products, site } from "@/lib/site";

export function Products() {
  const requestQuote = (name: string) => {
    window.dispatchEvent(new CustomEvent("quote", { detail: name }));
    document.getElementById("contact")?.scrollIntoView();
  };

  return (
    <Section id="products" title="Our products" intro={`Choose the ${site.product} supply that suits you. We quote each order by quantity and delivery location.`}>
      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1}>
            <article className="glass card group flex h-full flex-col overflow-hidden rounded-[2rem]">
              <div className="overflow-hidden bg-linear-to-br from-(--brand-deep) to-(--brand-darker)">
                <Image src={asset(p.image)} alt={p.image.endsWith(".jpg") ? `${p.name}: Poshak dana` : `${p.name} (illustration)`} width={800} height={600} className="h-auto w-full transition-transform duration-700 group-hover:scale-106" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
                <ul className="my-6 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3"><span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />{f}</li>
                  ))}
                </ul>
                <Button type="button" variant="ghost" className="mt-auto" onClick={() => requestQuote(p.name)} aria-label={`Request quote for ${p.name}`}>
                  Request Quote
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
