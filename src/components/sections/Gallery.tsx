"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { asset, gallery } from "@/lib/site";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = gallery[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + gallery.length) % gallery.length);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <Section id="gallery" title="Gallery">
      <div className="columns-2 gap-4 lg:columns-3 lg:gap-6">
        {gallery.map((g, i) => (
          <Reveal key={g.src} type="zoom" className="mb-4 break-inside-avoid lg:mb-6">
            <button type="button" onClick={() => open(i)} aria-label={`Enlarge image ${i + 1}`} className="group block w-full overflow-hidden rounded-3xl border border-line bg-linear-to-br from-(--brand-deep) to-(--brand-darker)">
              <Image src={asset(g.src)} alt={g.alt} width={g.width} height={g.height} className="h-auto w-full transition-transform duration-700 group-hover:scale-110" />
            </button>
          </Reveal>
        ))}
      </div>

      <dialog ref={dialog} aria-label="Image viewer" onKeyDown={onKey} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto max-w-[94vw] bg-transparent">
        <m.figure key={current.src} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
          <Image src={asset(current.src)} alt={current.alt} width={current.width} height={current.height} className="mx-auto h-auto max-h-[75vh] w-auto rounded-2xl bg-(--brand-darker)" />
        </m.figure>
        <div className="mt-4 flex justify-center gap-3">
          {([["left", "Previous image", () => step(-1)], ["close", "Close", () => dialog.current?.close()], ["right", "Next image", () => step(1)]] as const).map(([icon, label, action]) => (
            <button key={icon} type="button" aria-label={label} onClick={action} className="grid size-12 place-items-center rounded-full border border-white/25 bg-black/60 text-white">
              <Icon name={icon} />
            </button>
          ))}
        </div>
      </dialog>
    </Section>
  );
}
