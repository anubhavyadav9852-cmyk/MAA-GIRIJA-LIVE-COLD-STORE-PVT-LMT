"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ColorPicker } from "@/components/effects/ColorPicker";
import { ThemeToggle } from "@/components/effects/ThemeToggle";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { nav, site, telLink, whatsappLink } from "@/lib/site";

export function Navbar() {
  const drawer = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const close = () => drawer.current?.close();

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <div className="glass mx-auto mb-2 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-5 rounded-full px-4 py-1.5 text-xs sm:text-sm">
        <a href={telLink} className="whitespace-nowrap hover:text-gold"><span aria-hidden="true">📞 </span>{site.phone}</a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap hover:text-gold"><span aria-hidden="true">💬 </span>WhatsApp: {site.phone}</a>
      </div>
      <nav aria-label="Main" className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pl-3 pr-3">
        <Link href="/#home"><Logo /></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <Link href={`/#${item.id}`} aria-current={active === item.id ? "location" : undefined} className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current]:bg-emerald/15 aria-[current]:text-fg">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <ColorPicker />
          <ThemeToggle />
          <button type="button" aria-label="Open menu" onClick={() => drawer.current?.showModal()} className="grid size-9 place-items-center rounded-full sm:size-10 lg:hidden">
            <Icon name="menu" />
          </button>
        </div>
      </nav>

      {/* A modal dialog gives focus trapping and Escape-to-close. */}
      <dialog ref={drawer} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()} className="m-0 ml-auto h-dvh max-h-none w-[min(20rem,85vw)] border-l border-line bg-surface p-0">
        <div className="p-6">
          <button type="button" aria-label="Close menu" onClick={close} className="ml-auto grid size-10 place-items-center">
            <Icon name="close" />
          </button>
          <ul className="mt-6 space-y-2">
            {nav.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} onClick={close} className="block border-b border-line py-3 font-display text-2xl">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
