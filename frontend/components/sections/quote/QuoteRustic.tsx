"use client";

import type { QuoteContent } from "./QuoteDefault";
import { Reveal } from "@/components/sections/rustic/parts";

/** A trailing "(Q.S. Ar-Rum: 21)" in the text is shown as the source line. */
function splitSource(text: string): { body: string; source: string | null } {
  const match = text.match(/^([\s\S]*?)\s*\(([^()]+)\)\s*$/);
  return match ? { body: match[1], source: match[2] } : { body: text, source: null };
}

export function QuoteRustic({ content }: { content: QuoteContent }) {
  if (!content.text) return null;
  const { body, source } = splitSource(content.text);

  return (
    <section
      className="relative overflow-hidden px-6 py-16 text-white"
      style={{
        backgroundColor: "var(--color-primary)",
        backgroundImage:
          "radial-gradient(circle at 20% 15%, rgb(255 255 255 / 0.18), transparent 45%), radial-gradient(circle at 85% 90%, rgb(0 0 0 / 0.25), transparent 50%)",
      }}
    >
      <Reveal className="mx-auto max-w-md border border-white/60 p-2">
        <div className="border border-white/40 px-6 py-10 text-center">
          <p className="text-[15px] leading-loose">&ldquo;{body}&rdquo;</p>
          {source ? (
            <p className="mt-6 text-lg tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>
              - {source} -
            </p>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
