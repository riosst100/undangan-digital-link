"use client";

import type { CoupleContent } from "./CoupleClassic";
import { PillFrame, Reveal, SCRIPT, ScriptTitle, Squiggle } from "@/components/sections/mono/parts";

function Person({ person, delay }: { person: CoupleContent["bride"]; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="mx-auto h-36 w-56 overflow-hidden rounded-[50%] border-[3px] border-current p-1">
        {person.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={person.photoUrl} alt={person.name} className="h-full w-full rounded-[50%] object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-[50%] bg-[var(--color-secondary)] text-5xl" style={{ fontFamily: SCRIPT }}>
            {person.name.charAt(0)}
          </div>
        )}
      </div>
      <h3 className="mt-6 text-[1.6rem] uppercase leading-tight [overflow-wrap:anywhere]" style={{ fontFamily: "var(--font-heading)" }}>
        {person.name}
      </h3>
      {person.nickname ? <p className="mt-1 text-lg" style={{ fontFamily: "var(--font-heading)" }}>( {person.nickname} )</p> : null}
      {person.parents ? <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed">{person.parents}</p> : null}
      {person.bio ? <p className="mx-auto mt-2 max-w-xs text-sm text-[var(--color-muted)]">{person.bio}</p> : null}
    </Reveal>
  );
}

export function CoupleMono({ content }: { content: CoupleContent }) {
  return (
    <section className="px-4 py-10">
      <PillFrame>
        <ScriptTitle>
          We Are
          <br />
          Getting Married!
        </ScriptTitle>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed">
          Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah, semoga ridho-Mu tercurah
          mengiringi pernikahan kami:
        </p>
        <div className="mt-10">
          <Person person={content.groom} delay={0} />
          <Squiggle />
          <Person person={content.bride} delay={0.1} />
        </div>
      </PillFrame>
    </section>
  );
}
