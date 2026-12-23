"use client";

import type { ClosingContent } from "./ClosingDefault";
import { Reveal } from "@/components/sections/mono/parts";

export function ClosingMono({ content }: { content: ClosingContent }) {
  return (
    <section className="pb-16">
      {content.photoUrl ? (
        <div className="mx-auto max-w-xl overflow-hidden rounded-b-[50%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={content.photoUrl} alt="" className="aspect-[4/5] w-full object-cover" />
        </div>
      ) : null}
      <Reveal className="mx-auto mt-12 max-w-sm px-6 text-center">
        <p className="text-sm leading-relaxed">
          Merupakan kehormatan &amp; kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan
          doa restu. Atas kehadiran dan doa restunya, kami sampaikan banyak terima kasih.
        </p>
        <p className="mt-6 text-sm">Kami yang berbahagia:</p>
        <p className="mt-4 text-[clamp(1.8rem,8vw,2.4rem)] uppercase leading-tight [overflow-wrap:anywhere]" style={{ fontFamily: "var(--font-heading)" }}>
          {content.groomNickname} &amp; {content.brideNickname}
        </p>
      </Reveal>
    </section>
  );
}
