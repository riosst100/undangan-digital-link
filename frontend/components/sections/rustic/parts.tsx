"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { fontFamily } from "@/lib/template-engine/fonts";

// Shared pieces of the "rustic" section variants (Caramel Rustic template): warm caramel accents,
// a swash display face for headings and a deep navy band for the RSVP, gift and closing sections.
// Colours come from the theme (--color-primary etc.) so the variants still fit other themes.

export const SWASH = fontFamily("Elsie Swash Caps");
export const DARK = "#242530";
/** Light caramel tint of the theme accent, for text on the dark band. */
export const ACCENT_ON_DARK = "color-mix(in srgb, var(--color-primary) 55%, white)";

export function Reveal({ children, className, delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function HeartDivider({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  const color = onDark ? "rgb(255 255 255 / 0.85)" : "var(--color-primary)";
  return (
    <div aria-hidden className={`flex items-center justify-center gap-3 ${className}`} style={{ color }}>
      <span className="h-px w-16 bg-current opacity-70" />
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
      <span className="h-px w-16 bg-current opacity-70" />
    </div>
  );
}

/** Two-line title: a light line in the heading face, then a bold swash line ("Our Moment" / "Wedding Gallery"). */
export function RusticHeading({ light, bold, onDark = false }: { light: string; bold: string; onDark?: boolean }) {
  return (
    <Reveal className="mb-10 flex flex-col items-center gap-1 text-center">
      <HeartDivider onDark={onDark} className="mb-5" />
      <p
        className="text-[clamp(1.6rem,7vw,2rem)] leading-tight"
        style={{ fontFamily: "var(--font-heading)", color: onDark ? "white" : "var(--color-primary)" }}
      >
        {light}
      </p>
      <h2
        className="text-[clamp(1.7rem,7.5vw,2.2rem)] font-black leading-tight"
        style={{ fontFamily: SWASH, color: onDark ? ACCENT_ON_DARK : "var(--color-text)" }}
      >
        {bold}
      </h2>
    </Reveal>
  );
}

/** Name flanked by thin rules, as on the couple cards and the event date line. */
export function RuledLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} style={{ color: "var(--color-primary)" }}>
      <span aria-hidden className="h-px min-w-6 flex-1 bg-current opacity-70" />
      <span className="max-w-[80%] text-center [overflow-wrap:anywhere]">{children}</span>
      <span aria-hidden className="h-px min-w-6 flex-1 bg-current opacity-70" />
    </div>
  );
}

/** White card with caramel top and bottom rules. */
export function RusticCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[var(--radius-card)] border-y-2 bg-[var(--color-surface)] shadow-[0_18px_40px_-22px_rgb(90_60_20/0.35)] ${className}`}
      style={{ borderColor: "var(--color-primary)" }}
    >
      {children}
    </div>
  );
}

export const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 text-[15px] font-medium text-white shadow-sm transition-transform active:scale-95";

const ICONS: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  rings: <><circle cx="9" cy="14" r="5.5" /><circle cx="15" cy="14" r="5.5" /><path d="m10 4 2 3 2-3" /></>,
  glass: <><path d="M6 3h12l-1 7a5 5 0 0 1-10 0L6 3ZM12 15v6M8 21h8" /></>,
  gift: <><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s.5 4 4 4Zm0 0s1.5-5 4-4-.5 4-4 4Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></>,
  down: <path d="m6 9 6 6 6-6" />,
};

export function RIcon({ name, className = "size-5" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {ICONS[name]}
    </svg>
  );
}

/** Gold ring with leafy sprigs framing a round portrait. */
export function LeafRing({ children }: { children: ReactNode }) {
  const leaf = (x: number, y: number, r: number, s = 1) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0c6-8 18-9 24-2-7 7-18 8-24 2Z" fill="#8E9C64" />
      <path d="M2 0c7-2 13-2 20-2" stroke="#D9B66F" strokeWidth="0.8" fill="none" />
    </g>
  );
  return (
    <div className="relative mx-auto size-52">
      <div className="absolute inset-4 overflow-hidden rounded-full bg-[var(--color-secondary)]">{children}</div>
      <svg viewBox="0 0 208 208" aria-hidden className="pointer-events-none absolute inset-0">
        <defs>
          <linearGradient id="rustic-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E9CC8B" />
            <stop offset="0.5" stopColor="#B8873F" />
            <stop offset="1" stopColor="#E6C27E" />
          </linearGradient>
        </defs>
        <circle cx="104" cy="104" r="93" fill="none" stroke="url(#rustic-gold)" strokeWidth="2.5" />
        <circle cx="104" cy="104" r="99" fill="none" stroke="url(#rustic-gold)" strokeWidth="0.8" opacity="0.7" />
        <g>
          {leaf(150, 30, 20)}
          {leaf(160, 44, 50, 0.9)}
          {leaf(170, 62, 80, 0.85)}
          {leaf(140, 24, -15, 0.8)}
          {leaf(176, 84, 100, 0.7)}
          {leaf(34, 168, 200)}
          {leaf(26, 150, 230, 0.9)}
          {leaf(48, 182, 170, 0.8)}
          {leaf(20, 132, 260, 0.75)}
        </g>
      </svg>
    </div>
  );
}
