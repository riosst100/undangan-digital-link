"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { FloralDivider } from "@/components/decor/Ornaments";
import type { SectionConfig } from "@/types/template";
import { InvitationChrome } from "./InvitationChrome";

export type GateContent = {
  brideNickname: string;
  groomNickname: string;
  eventDate: string;
  coverPhotoUrl?: string;
  guestName?: string;
};

/**
 * Full-screen lock overlay shown on first load, standard on wedding invitation
 * sites: reveals the invitation content (and lets a body-level audio player
 * start, since autoplay needs a user gesture) only after the guest taps
 * "Buka Undangan". Not a template section — applies to every template,
 * layered above whatever cover variant is configured.
 */
export function InvitationGate({
  content,
  sections,
  musicUrl,
  children,
}: {
  content: GateContent;
  sections: SectionConfig[];
  /** Background song, started by the "Buka Undangan" tap (browsers only allow audio after a gesture). */
  musicUrl?: string | null;
  children: React.ReactNode;
}) {
  // The cover variant picks the gate style: "rustic" gets its own matching gate.
  const coverVariant = sections.find((section) => section.type === "cover" && section.enabled)?.variant;
  const rustic = coverVariant === "rustic";
  const mono = coverVariant === "mono";
  const audio = useRef<HTMLAudioElement>(null);

  function openInvitation() {
    setOpen(true);
    void audio.current?.play().catch(() => {});
  }
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!open ? (
          <motion.div
            key="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Sampul undangan"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden px-6 pb-safe pt-safe text-center"
          >
            {content.coverPhotoUrl ? (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${content.coverPhotoUrl})` }}
              />
            ) : (
              <div className="absolute inset-0 bg-[var(--color-background)] bg-[image:var(--background-image)]" />
            )}
            <div className={`absolute inset-0 bg-gradient-to-b ${rustic ? "from-black/45 via-[#3a2614]/45 to-[#3a2614]/80" : mono ? "from-black/55 via-black/45 to-black/65 grayscale" : "from-black/30 via-black/40 to-black/60"}`} />

            {rustic ? <RusticGate content={content} onOpen={openInvitation} /> : mono ? <MonoGate content={content} onOpen={openInvitation} /> : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative z-10 flex w-full max-w-sm flex-col items-center gap-4 text-white"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-white/90">The Wedding Of</p>
              <h1 className="text-[clamp(2.25rem,11vw,3.25rem)] font-medium leading-tight [overflow-wrap:anywhere] [text-wrap:balance]" style={{ fontFamily: "var(--font-heading)" }}>
                {content.groomNickname} &amp; {content.brideNickname}
              </h1>
              <FloralDivider className="h-4 w-28 text-white" />
              <p className="text-base tracking-wide">{content.eventDate}</p>

              {content.guestName ? (
                <div className="mt-4 w-full rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/20 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-wide text-white/80">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                  <p className="mt-1 text-lg font-medium [overflow-wrap:anywhere]">{content.guestName}</p>
                </div>
              ) : null}

              <button
                type="button"
                onClick={openInvitation}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] bg-white px-10 text-base font-medium text-[var(--color-text)] shadow-lg transition-transform active:scale-95"
              >
                Buka Undangan
              </button>
            </motion.div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {musicUrl ? <audio ref={audio} src={musicUrl} loop preload="auto" /> : null}
      {open ? (
        <>
          {children}
          <InvitationChrome sections={sections} audio={musicUrl ? audio : null} />
        </>
      ) : null}
    </MotionConfig>
  );
}

function RusticGate({ content, onOpen }: { content: GateContent; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="relative z-10 flex w-full max-w-sm flex-col items-center text-white"
    >
      <p className="text-sm uppercase tracking-[0.35em]" style={{ fontFamily: "var(--font-heading)" }}>
        Wedding Invitation
      </p>
      <span aria-hidden className="mt-4 h-px w-24 bg-white/70" />
      <p className="mt-10 text-[15px] tracking-wide text-white/90">We Invited You To Celebrate Our Wedding</p>
      <h1
        className="mt-2 text-[clamp(1.9rem,9vw,2.8rem)] font-black uppercase leading-tight tracking-[0.08em] [overflow-wrap:anywhere] [text-wrap:balance]"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {content.brideNickname} &amp; {content.groomNickname}
      </h1>
      <p className="mt-2 text-base tracking-wide">{content.eventDate}</p>

      <div className="mt-8 w-full rounded-[var(--radius-card)] bg-black/25 px-5 py-5 ring-1 ring-white/15 backdrop-blur-sm">
        <p className="text-sm">Kepada Yth: Bpk/Ibu/Saudara/i</p>
        <p className="mt-1 text-xl [overflow-wrap:anywhere]" style={{ fontFamily: "var(--font-heading)" }}>
          {content.guestName || "Tamu Undangan"}
        </p>
        <p className="mt-3 text-xs text-white/75">*) Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-8 text-base font-medium text-white shadow-lg transition-transform active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          Buka Undangan
        </button>
      </div>
    </motion.div>
  );
}

function MonoGate({ content, onOpen }: { content: GateContent; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
      className="relative z-10 flex w-full max-w-sm flex-col items-center text-white"
    >
      <p className="text-[11px] uppercase tracking-[0.4em]">The Wedding Of</p>
      <h1
        className="mt-3 text-[clamp(2.2rem,10vw,3.2rem)] uppercase leading-tight [overflow-wrap:anywhere] [text-wrap:balance]"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {content.groomNickname} &amp; {content.brideNickname}
      </h1>
      <p className="mt-8 text-xs">Kepada Bpk/Ibu/Saudara/i</p>
      <p className="mt-2 text-lg [overflow-wrap:anywhere]">{content.guestName || "Tamu Undangan"}</p>
      <p className="mt-1 text-xs">Di Tempat</p>
      <button
        type="button"
        onClick={onOpen}
        className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-white px-5 text-xs font-medium uppercase tracking-wider text-black transition-transform active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
        Buka Undangan
      </button>
    </motion.div>
  );
}
