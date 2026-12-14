"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

export function FloatingActions() {
  const { scrollY } = useScroll();
  const [showTop, setShowTop] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShowTop(y > 700));

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {showTop && (
          <m.button type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0 })} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="glass grid size-12 place-items-center rounded-full">
            <Icon name="up" />
          </m.button>
        )}
      </AnimatePresence>
      <m.a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello, I would like a quote for ${site.product}.`)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" whileHover={{ scale: 1.1 }} className="grid size-14 place-items-center rounded-full bg-[#25d366] text-[#06210f] shadow-[0_8px_30px_-4px_#25d366aa]">
        <Icon name="whatsapp" className="size-8" />
      </m.a>
    </div>
  );
}
