"use client";

import { motion } from "framer-motion";
import type { CoverContent } from "./CoverFullscreen";

/** Photo hero whose bottom is cut by a large white oval, opening onto the page below. */
export function CoverMono({ content }: { content: CoverContent }) {
  return (
    <section className="relative h-[92svh] min-h-[560px] w-full overflow-hidden">
      {content.coverPhotoUrl ? (
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center grayscale-[15%]"
          style={{ backgroundImage: `url(${content.coverPhotoUrl})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-neutral-700" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center px-6 pt-14 text-center text-white"
      >
        <p className="text-[11px] uppercase tracking-[0.4em]">The Wedding Of</p>
        <h1
          className="mt-3 text-[clamp(2.2rem,10vw,3.2rem)] uppercase leading-tight [overflow-wrap:anywhere] [text-wrap:balance]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {content.groomNickname} &amp; {content.brideNickname}
        </h1>
        {content.eventDate ? <p className="mt-2 text-[11px] uppercase tracking-[0.3em]">{content.eventDate}</p> : null}
      </motion.div>

      <div aria-hidden className="absolute -bottom-[38%] left-1/2 h-[60%] w-[150%] -translate-x-1/2 rounded-[50%] bg-[var(--color-background)]" />
    </section>
  );
}
