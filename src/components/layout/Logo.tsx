import { site } from "@/lib/site";

/** Placeholder mark. Replace the SVG with your logo. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" style={{ fill: "var(--brand-deep)" }} stroke="#d2ae66" strokeWidth="2" />
      <text x="32" y="40" textAnchor="middle" fontSize="23" fill="#f2efe6" style={{ fontFamily: "var(--font-display)" }}>MG</text>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="whitespace-nowrap font-display text-sm sm:text-lg">{site.shortName}</span>
    </span>
  );
}
