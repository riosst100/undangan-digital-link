"use client";

import type { CoupleContent } from "./CoupleClassic";
import { LeafRing, Reveal, RuledLine, RusticCard, SWASH } from "@/components/sections/rustic/parts";

function Person({ person }: { person: CoupleContent["bride"] }) {
  return (
    <RusticCard className="px-6 pb-8 pt-8 text-center">
      <LeafRing>
        {person.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={person.photoUrl} alt={person.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl" style={{ fontFamily: SWASH, color: "var(--color-primary)" }}>
            {person.name.charAt(0)}
          </div>
        )}
      </LeafRing>
      <RuledLine className="mt-6 text-[clamp(1.5rem,6.5vw,1.9rem)]">
        <span style={{ fontFamily: "var(--font-heading)" }}>{person.name}</span>
      </RuledLine>
      {person.parents ? <p className="mx-auto mt-4 max-w-xs text-[15px] leading-relaxed">{person.parents}</p> : null}
      {person.bio ? <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-muted)]">{person.bio}</p> : null}
    </RusticCard>
  );
}

export function CoupleRustic({ content }: { content: CoupleContent }) {
  return (
    <section id="couple" className="px-6 py-16">
      <Reveal className="mx-auto max-w-md text-center">
        <p className="text-lg" style={{ fontFamily: "var(--font-heading)", color: "var(--color-primary)" }}>
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>
        <p className="mt-4 text-[15px] leading-relaxed">
          Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i serta kerabat sekalian untuk
          menghadiri acara pernikahan kami:
        </p>
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-md gap-10 md:max-w-3xl md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
        <Reveal><Person person={content.bride} /></Reveal>
        <p aria-hidden className="text-center text-6xl font-black" style={{ fontFamily: SWASH, color: "var(--color-primary)" }}>
          &amp;
        </p>
        <Reveal delay={0.1}><Person person={content.groom} /></Reveal>
      </div>
    </section>
  );
}
