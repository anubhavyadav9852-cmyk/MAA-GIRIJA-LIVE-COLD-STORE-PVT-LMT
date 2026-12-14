"use client";

import { m } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-shadow";
const styles: Record<Variant, string> = {
  primary: "bg-linear-to-br from-[#f0d9a4] via-[#d2ae66] to-[#a98438] text-[#14110a] hover:shadow-[0_0_40px_-6px_#d2ae66]",
  ghost: "glass text-fg hover:shadow-[0_0_40px_-8px_var(--brand)]",
};
const tap = { whileHover: { scale: 1.04 }, whileTap: { scale: 0.97 } };

export function ButtonLink({ href, variant = "primary", children, onClick }: { href: string; variant?: Variant; children: ReactNode; onClick?: () => void }) {
  return (
    <m.a href={href} onClick={onClick} className={`${base} ${styles[variant]}`} {...tap}>
      {children}
    </m.a>
  );
}

type NativeProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart">;

export function Button({ variant = "primary", className = "", ...props }: NativeProps & { variant?: Variant }) {
  return <m.button className={`${base} ${styles[variant]} disabled:opacity-60 ${className}`} {...tap} {...props} />;
}
