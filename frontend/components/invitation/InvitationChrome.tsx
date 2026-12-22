"use client";

import { useEffect, useMemo, useState, type ReactNode, type RefObject } from "react";
import { motion } from "framer-motion";
import type { SectionConfig, SectionType } from "@/types/template";
import { sectionAnchor } from "@/lib/template-engine/anchors";


const NAV: { type: SectionType; label: string; icon: ReactNode }[] = [
  { type: "cover", label: "Home", icon: <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z" /> },
  {
    type: "couple",
    label: "Mempelai",
    icon: <path d="M8.5 18S3 14.6 3 10.3A3 3 0 0 1 8.5 8.6 3 3 0 0 1 14 10.3C14 14.6 8.5 18 8.5 18Zm6-12.6A3 3 0 0 1 21 7.3c0 3-2.7 5.6-4.6 7" />,
  },
  { type: "event", label: "Acara", icon: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></> },
  { type: "gallery", label: "Galeri", icon: <><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="m20.5 16-5-5-8 8.5" /></> },
  { type: "rsvp", label: "Ucapan", icon: <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-5 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm3 5h8m-8 3h5" /> },
];

function BottomNav({ sections }: { sections: SectionConfig[] }) {
  const items = useMemo(
    () => NAV.filter((item) => sections.some((section) => section.enabled && section.type === item.type)),
    [sections],
  );
  const [active, setActive] = useState<SectionType>("cover");

  useEffect(() => {
    // Active = the last listed section whose top has passed the middle of the screen.
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: SectionType = items[0]?.type ?? "cover";
      for (const item of items) {
        const element = document.getElementById(sectionAnchor(item.type));
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.45) current = item.type;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  if (items.length < 3) return null;

  return (
    <motion.nav
      aria-label="Navigasi undangan"
      initial={{ y: 96, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
      className="pb-safe fixed inset-x-0 bottom-0 z-30 px-3 pb-3"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around rounded-2xl bg-[var(--color-surface)]/95 p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.35)] ring-1 ring-black/5 backdrop-blur">
        {items.map((item) => {
          const current = active === item.type;
          return (
            <li key={item.type} className="flex-1">
              <a
                href={`#${sectionAnchor(item.type)}`}
                aria-current={current ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  if (item.type === "cover") window.scrollTo({ top: 0, behavior: "smooth" });
                  else document.getElementById(sectionAnchor(item.type))?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] transition-colors ${
                  current ? "bg-[var(--color-primary)] text-white" : "text-[var(--color-primary)]"
                }`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-5">
                  {item.icon}
                </svg>
                <span className={current ? "font-semibold" : "text-[var(--color-text)]"}>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}

function MusicButton({ audio, hasNav }: { audio: RefObject<HTMLAudioElement | null>; hasNav: boolean }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    const sync = () => setPlaying(!element.paused);
    sync();
    element.addEventListener("play", sync);
    element.addEventListener("pause", sync);
    return () => {
      element.removeEventListener("play", sync);
      element.removeEventListener("pause", sync);
    };
  }, [audio]);

  return (
    <button
      type="button"
      aria-label={playing ? "Jeda musik" : "Putar musik"}
      aria-pressed={playing}
      onClick={() => {
        const element = audio.current;
        if (!element) return;
        if (element.paused) void element.play().catch(() => {});
        else element.pause();
      }}
      className={`fixed right-4 z-30 flex size-12 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg ring-4 ring-white/70 transition-transform active:scale-90 ${
        hasNav ? "bottom-[calc(5.75rem+env(safe-area-inset-bottom))]" : "bottom-[calc(1.25rem+env(safe-area-inset-bottom))]"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className={`size-6 ${playing ? "animate-[spin_4s_linear_infinite]" : ""}`}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3a9 9 0 0 1 9 9" opacity="0.5" />
      </svg>
      {playing ? null : <span aria-hidden className="absolute h-0.5 w-8 rotate-45 rounded bg-white" />}
    </button>
  );
}

/** Floating controls shown once the invitation is open: background music toggle and section navigation. */
export function InvitationChrome({
  sections,
  audio,
}: {
  sections: SectionConfig[];
  audio: RefObject<HTMLAudioElement | null> | null;
}) {
  const navCount = NAV.filter((item) => sections.some((section) => section.enabled && section.type === item.type)).length;
  const hasNav = navCount >= 3;
  return (
    <>
      {hasNav ? <div aria-hidden className="h-24" /> : null}
      <BottomNav sections={sections} />
      {audio ? <MusicButton audio={audio} hasNav={hasNav} /> : null}
    </>
  );
}
