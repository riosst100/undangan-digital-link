"use client";

import type { QuoteContent } from "./QuoteDefault";
import { Reveal } from "@/components/sections/mono/parts";

export function QuoteMono({ content }: { content: QuoteContent }) {
  if (!content.text) return null;
  const match = content.text.match(/^([\s\S]*?)\s*\(([^()]+)\)\s*$/);
  const body = match ? match[1] : content.text;
  const source = match ? match[2] : null;

  return (
    <section className="px-6 pb-14 pt-4">
      <Reveal className="mx-auto max-w-md text-center">
        {source ? (
          <h2 className="text-2xl uppercase" style={{ fontFamily: "var(--font-heading)" }}>
            ({source})
          </h2>
        ) : null}
        <p className="mt-4 text-[15px] leading-relaxed">{body}</p>
      </Reveal>
    </section>
  );
}
