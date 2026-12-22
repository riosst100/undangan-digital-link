"use client";

import type { ClosingContent } from "./ClosingDefault";
import { ACCENT_ON_DARK, DARK, HeartDivider, Reveal, SWASH } from "@/components/sections/rustic/parts";

export function ClosingRustic({ content }: { content: ClosingContent }) {
  return (
    <section className="relative overflow-hidden px-5 py-16 text-white" style={{ backgroundColor: DARK }}>
      {content.photoUrl ? (
        <>
          <div className="absolute inset-0 scale-110 bg-cover bg-center blur-[2px]" style={{ backgroundImage: `url(${content.photoUrl})` }} />
          <div className="absolute inset-0" style={{ backgroundColor: `${DARK}cc` }} />
        </>
      ) : null}
      <Reveal className="relative mx-auto max-w-md border border-white/25 bg-black/10 px-6 py-12 text-center backdrop-blur-[1px]">
        <h2 className="text-[clamp(2rem,9vw,2.6rem)] font-black uppercase tracking-[0.06em]" style={{ fontFamily: "var(--font-heading)" }}>
          Terima Kasih
        </h2>
        <p className="mt-1 text-lg" style={{ fontFamily: "var(--font-heading)" }}>
          Atas Kehadiran &amp; Doa Restunya
        </p>
        <p className="mt-5 text-[15px] leading-relaxed text-white/90">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga apabila Bapak/Ibu/Saudara/i berkenan hadir untuk
          memberikan doa restu kepada kedua mempelai. Atas kehadiran serta doa restu, kami ucapkan terima kasih.
        </p>
        <span aria-hidden className="mx-auto mt-7 block h-px w-20 bg-white/60" />
        <p className="mt-6 text-base" style={{ fontFamily: "var(--font-heading)" }}>Hormat Kami</p>
        <p className="mt-2 text-[clamp(1.9rem,8.5vw,2.5rem)] font-black leading-tight [overflow-wrap:anywhere]" style={{ fontFamily: SWASH, color: ACCENT_ON_DARK }}>
          {content.brideNickname} &amp; {content.groomNickname}
        </p>
        <p className="mt-6 text-sm text-white/85">Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>
      </Reveal>
      <HeartDivider onDark className="relative mt-10" />
    </section>
  );
}
