"use client";

import { RsvpForm, type RsvpContent } from "./RsvpForm";
import { ACCENT_ON_DARK, DARK, HeartDivider, Reveal, SWASH } from "@/components/sections/rustic/parts";

export function RsvpRustic({ content }: { content: RsvpContent }) {
  return (
    <section id="wish" className="pt-16 text-white" style={{ backgroundColor: DARK }}>
      <Reveal className="mx-auto max-w-md px-6 text-center">
        <HeartDivider onDark className="mb-6" />
        <h2 className="text-[clamp(1.6rem,7vw,2rem)] leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
          Beri Doa &amp; Ucapan Terbaikmu
        </h2>
        <p className="mt-1 text-[clamp(1.5rem,6.5vw,1.9rem)] font-black" style={{ fontFamily: SWASH, color: ACCENT_ON_DARK }}>
          Untuk Kedua Mempelai
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-white/85">
          Tinggalkan doa terbaik Anda untuk momen bahagia kami, sekaligus konfirmasi kehadiran.
        </p>
      </Reveal>
      <div className="-mt-6 text-[var(--color-text)]">
        <RsvpForm content={content} />
      </div>
    </section>
  );
}
