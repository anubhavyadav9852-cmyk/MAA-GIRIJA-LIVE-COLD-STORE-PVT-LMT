"use client";

import { useEffect, useRef, useState } from "react";

const colors = [
  { name: "Green", value: "#0f7a5a" },
  { name: "Blue", value: "#1d5fd0" },
  { name: "Red", value: "#c62835" },
  { name: "Purple", value: "#7a3fc4" },
  { name: "Orange", value: "#c4621a" },
  { name: "Pink", value: "#c2317a" },
];

function save(value: string) {
  try {
    localStorage.setItem("brand", value);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ColorPicker() {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(colors[0].value);
  const [auto, setAuto] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Close the panel on a tap anywhere outside it.
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("brand");
      if (stored === "auto") setAuto(true);
      else if (stored) setColor(stored);
      // First visit: colours change on their own, unless the visitor prefers less motion.
      else if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(true);
    } catch {}
  }, []);

  useEffect(() => {
    if (!auto) {
      document.documentElement.style.setProperty("--brand", color);
      return;
    }
    let i = 0;
    const next = () => document.documentElement.style.setProperty("--brand", colors[i++ % colors.length].value);
    next();
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [color, auto]);

  const pick = (value: string) => {
    setAuto(false);
    setColor(value);
    save(value);
  };

  return (
    <div ref={root} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button type="button" aria-label="Choose website colour" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid size-9 place-items-center rounded-full sm:size-10">
        <span className="size-5 rounded-full border-2 border-fg/70" style={{ background: "conic-gradient(#c62835, #c4621a, #0f7a5a, #1d5fd0, #7a3fc4, #c62835)" }} />
      </button>
      {open && (
        <div className="absolute right-3 top-full mt-2 w-60 rounded-3xl border border-line bg-surface p-4 shadow-2xl">
          <p className="mb-3 text-sm font-semibold">Color chunnuhos</p>
          <div className="grid grid-cols-6 gap-2">
            {colors.map((c) => (
              <button key={c.value} type="button" aria-label={c.name} aria-pressed={!auto && color === c.value} onClick={() => pick(c.value)} className="aspect-square rounded-full ring-fg aria-pressed:ring-2" style={{ background: c.value }} />
            ))}
          </div>
          <label className="mt-4 flex items-center justify-between text-sm">
            Aafno color
            <input type="color" value={color} onChange={(e) => pick(e.target.value)} className="h-8 w-14 cursor-pointer bg-transparent" />
          </label>
          <button type="button" aria-pressed={auto} onClick={() => { setAuto((a) => !a); save(auto ? color : "auto"); }} className="mt-3 w-full rounded-full border border-line py-2 text-sm aria-pressed:border-gold aria-pressed:text-gold">
            {auto ? "Auto color band garnuhos" : "Auto color chalu garnuhos"}
          </button>
        </div>
      )}
    </div>
  );
}
