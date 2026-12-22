"use client";

import { motion } from "framer-motion";
import type { CoverContent } from "./CoverFullscreen";
import { RIcon } from "@/components/sections/rustic/parts";

export function CoverRustic({ content }: { content: CoverContent }) {
  return (
    <section className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-6 text-center text-white">
      {content.coverPhotoUrl ? (
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.coverPhotoUrl})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--color-primary)]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-[#3a2614]/45 to-[#3a2614]/80" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="text-sm uppercase tracking-[0.35em] sm:text-base" style={{ fontFamily: "var(--font-heading)" }}>
          Wedding Invitation
        </p>
        <span aria-hidden className="mt-4 h-px w-24 bg-white/70" />
        <p className="mt-10 text-[15px] tracking-wide text-white/90">We Invited You To Celebrate Our Wedding</p>
        <h1
          className="mt-3 text-[clamp(1.9rem,9vw,3rem)] font-black uppercase leading-tight tracking-[0.08em] [overflow-wrap:anywhere] [text-wrap:balance]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {content.brideNickname} &amp; {content.groomNickname}
        </h1>
        {content.eventDate ? <p className="mt-3 text-base tracking-wide">{content.eventDate}</p> : null}
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 z-10 text-white/80"
      >
        <RIcon name="down" className="size-7" />
      </motion.div>
    </section>
  );
}
