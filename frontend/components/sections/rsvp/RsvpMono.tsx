"use client";

import { RsvpForm, type RsvpContent } from "./RsvpForm";
import { Reveal, ScriptTitle } from "@/components/sections/mono/parts";

export function RsvpMono({ content }: { content: RsvpContent }) {
  return (
    <section className="pt-12">
      <Reveal className="px-6 text-center">
        <ScriptTitle>
          Wedding
          <br />
          Wish
        </ScriptTitle>
        <p className="mt-5 text-sm">Kirimkan ucapan &amp; doa kepada kami berdua, sekaligus konfirmasi kehadiran.</p>
      </Reveal>
      <div className="-mt-8">
        <RsvpForm content={content} />
      </div>
    </section>
  );
}
