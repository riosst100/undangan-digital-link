"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fontFamily } from "@/lib/template-engine/fonts";

// Shared pieces of the "mono" section variants (Monochrome Arch template): black-and-white, script
// titles, serif capitals for names and tall pill-shaped outline frames.

export const SCRIPT = fontFamily("Pinyon Script");

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Script title ("Save The Date"), broken over lines like the printed originals. */
export function ScriptTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[clamp(2.6rem,12vw,3.4rem)] leading-[0.95] [text-wrap:balance] ${className}`} style={{ fontFamily: SCRIPT }}>
      {children}
    </h2>
  );
}

/** Tall stadium-shaped double outline that frames a block of content. */
export function PillFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={`mx-auto w-full max-w-md rounded-[999px] border border-current p-1.5 ${className}`}>
      <div className="rounded-[999px] border border-current px-7 pb-24 pt-24 text-center sm:px-10">{children}</div>
    </Reveal>
  );
}

export const BUTTON =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 text-xs font-medium text-white transition-transform active:scale-95";

export function Squiggle() {
  return (
    <svg viewBox="0 0 40 12" aria-hidden className="mx-auto my-6 h-3 w-10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M2 8c4-6 8-6 12 0s8 6 12 0 8-6 12 0" />
    </svg>
  );
}
