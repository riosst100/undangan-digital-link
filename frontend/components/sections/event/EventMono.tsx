"use client";

import { useEffect, useState } from "react";
import type { EventContent } from "./EventCard";
import { BUTTON, PillFrame, Reveal, SCRIPT, ScriptTitle } from "@/components/sections/mono/parts";

type Event = EventContent["events"][number];

function Countdown({ event }: { event: Event }) {
  const at = event.isoDate ? Date.parse(`${event.isoDate}T${event.startTime ?? "00:00"}:00+07:00`) : NaN;
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    if (Number.isNaN(at)) return;
    const tick = () => setLeft(Math.max(0, at - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [at]);

  if (Number.isNaN(at)) return null;
  const s = Math.floor((left ?? 0) / 1000);
  const parts = [
    ["Hari", Math.floor(s / 86400)],
    ["Jam", Math.floor((s % 86400) / 3600)],
    ["Menit", Math.floor((s % 3600) / 60)],
    ["Detik", s % 60],
  ] as const;

  return (
    <div className="mt-8 grid grid-cols-4 gap-2" aria-label="Hitung mundur acara">
      {parts.map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <span className="text-3xl tabular-nums" style={{ fontFamily: "var(--font-heading)" }}>
            {left === null ? "–" : value}
          </span>
          <span className="text-[11px] uppercase tracking-wider text-[var(--color-muted)]">{label}</span>
        </div>
      ))}
    </div>
  );
}

function EventItem({ event, index }: { event: Event; index: number }) {
  const day = event.isoDate ? Number(event.isoDate.slice(8, 10)) : null;
  const time = event.startTime
    ? `Pukul ${event.startTime.replace(":", ".")} WIB${event.endTime ? ` - ${event.endTime.replace(":", ".")} WIB` : " - Selesai"}`
    : null;

  return (
    <Reveal delay={index * 0.1} className="mt-10 first:mt-8">
      <h3 className="text-[2.6rem] leading-none" style={{ fontFamily: SCRIPT }}>{event.title}</h3>
      {day ? <p className="mt-3 text-6xl font-bold leading-none tabular-nums">{day}</p> : null}
      {event.date ? <p className="mt-2 text-base">{event.date}</p> : null}
      {time ? <p className="mt-3 text-sm">{time}</p> : null}
      {event.venueName || event.address ? (
        <div className="mt-4 text-sm leading-relaxed">
          <svg viewBox="0 0 24 24" aria-hidden className="mx-auto mb-2 size-5" fill="currentColor">
            <path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3L12 3Z" />
          </svg>
          {event.venueName ? <p className="font-medium [overflow-wrap:anywhere]">{event.venueName}</p> : null}
          {event.address ? <p className="[overflow-wrap:anywhere]">{event.address}</p> : null}
        </div>
      ) : null}
      {event.description ? <p className="mt-2 text-sm text-[var(--color-muted)]">{event.description}</p> : null}
      {event.mapsUrl ? (
        <a href={event.mapsUrl} target="_blank" rel="noreferrer" className={`${BUTTON} mt-5`}>
          Lihat Lokasi Acara
        </a>
      ) : null}
    </Reveal>
  );
}

export function EventMono({ content }: { content: EventContent }) {
  if (content.events.length === 0) return null;

  return (
    <section className="space-y-10 px-4 py-10">
      <PillFrame>
        <ScriptTitle>
          Countdown
          <br />
          Timer
        </ScriptTitle>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed">
          Siang dan malam berganti begitu cepat. Kami nantikan kehadiran para keluarga dan sahabat untuk menjadi saksi
          ikrar janji suci kami di hari yang bahagia.
        </p>
        <Countdown event={content.events[0]} />
      </PillFrame>
      <PillFrame>
        <ScriptTitle>
          Save The
          <br />
          Date
        </ScriptTitle>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed">
          Dengan segala kerendahan hati dan dengan ucapan syukur atas rahmat Allah Subhanahu Wa Ta&apos;ala, kami
          bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami yang insya Allah akan
          dilaksanakan pada:
        </p>
        {content.events.map((event, index) => (
          <EventItem key={`${event.type}-${index}`} event={event} index={index} />
        ))}
      </PillFrame>
    </section>
  );
}
