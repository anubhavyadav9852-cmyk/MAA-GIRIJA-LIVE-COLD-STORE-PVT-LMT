"use client";

import { m } from "framer-motion";

const paths = {
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 3.5v1",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  shield: "M12 3 5 6v5c0 5 3 8.5 7 10 4-1.500 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  gem: "M6 4h12l3 5-9 11L3 9l3-5Zm-3 5h18M9 9l3 11 3-11-3-5-3 5Z",
  tag: "M3 12V4h8l10 10-7 7L3 12Zm5-5v.01",
  truck: "M3 6h11v10H3V6Zm11 4h4l3 3v3h-7M7 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9c0-4 3-6 7-6s7 2 7 6m0-15.5a3.5 3.5 0 0 1 0 6.500m2 3c2.500.800 4 2.700 4 6",
  heart: "M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 14.500 12 20 12 20Z",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  pin: "M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21Zm0-14a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z",
  whatsapp: "M4 20l1.300-4.500A8.500 8.500 0 1 1 8.500 18.700L4 20Zm5-12c-1 1-.500 3 1.500 5s4 2.500 5 1.500l.500-1-2-1-1 .800c-1-.500-2-1.500-2.500-2.500l.800-1-1-2-1.300.200Z",
  facebook: "M14 21v-8h3l.500-3.500H14V7.500c0-1 .500-1.500 1.800-1.500H18V3h-2.800C12 3 10.500 4.800 10.500 7.200v2.300H8V13h2.500v8",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5-1.500v.01",
  youtube: "M3 7c0-1 1-2 2-2h14c1 0 2 1 2 2v10c0 1-1 2-2 2H5c-1 0-2-1-2-2V7Zm7 2v6l5-3-5-3Z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M19 5l-1.500 1.500m-11 11L5 19",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  up: "M12 19V5m-6 6 6-6 6 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  pause: "M9 6v12M15 6v12",
  play: "M8 5v14l11-7L8 5Z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, draw = false, className = "size-6" }: { name: IconName; draw?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {draw ? (
        <m.path d={paths[name]} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
      ) : (
        <path d={paths[name]} />
      )}
    </svg>
  );
}
