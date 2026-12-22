"use client";

import { useEffect, useState } from "react";
import type { EventContent } from "./EventCard";
import { BUTTON, RIcon, Reveal, RuledLine, RusticCard, RusticHeading } from "@/components/sections/rustic/parts";

type Event = EventContent["events"][number];

function target(event: Event | undefined): number | null {
  if (!event?.isoDate) return null;
  // Event times are local Indonesian (WIB) times.
  const time = Date.parse(`${event.isoDate}T${event.startTime ?? "00:00"}:00+07:00`);
  return Number.isNaN(time) ? null : time;
}

function Countdown({ at }: { at: number }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, at - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [at]);

  const s = Math.floor((left ?? 0) / 1000);
  const parts = [
    { label: "Hari", value: Math.floor(s / 86400) },
    { label: "Jam", value: Math.floor((s % 86400) / 3600) },
    { label: "Menit", value: Math.floor((s % 3600) / 60) },
    { label: "Detik", value: s % 60 },
  ];

  return (
    <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2.5" aria-label="Hitung mundur acara">
      {parts.map((part) => (
        <div key={part.label} className="flex flex-col items-center rounded-[var(--radius-card)] bg-[var(--color-primary)] py-3 text-white shadow-[0_10px_20px_-12px_rgb(90_60_20/0.8)]">
          <span className="text-2xl font-bold tabular-nums" style={{ fontFamily: "var(--font-heading)" }}>
            {left === null ? "–" : part.value}
          </span>
          <span className="text-xs tracking-wide">{part.label}</span>
        </div>
      ))}
    </div>
  );
}

function EventItem({ event, index }: { event: Event; index: number }) {
  const [day, ...rest] = (event.date ?? "").split(", ");
  const time = event.startTime ? `${event.startTime.replace(":", ".")} WIB` : null;
  const icon = /akad|nikah|pemberkatan/i.test(`${event.type} ${event.title}`) ? "rings" : "glass";

  return (
    <Reveal delay={index * 0.1}>
      <RusticCard className="px-6 py-8 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-[var(--radius-card)] bg-[var(--color-primary)] text-white">
          <RIcon name={icon} className="size-6" />
        </span>
        <h3 className="mt-4 text-[1.7rem]" style={{ fontFamily: "var(--font-heading)", color: "var(--color-primary)" }}>
          {event.title}
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-4 text-[15px]">
          {event.date ? (
            <div className="flex flex-col items-center gap-1">
              <RIcon name="calendar" className="size-7 text-[var(--color-primary)]" />
              {rest.length ? <span className="font-bold">{day},</span> : null}
              <span>{rest.length ? rest.join(", ") : day}</span>
            </div>
          ) : null}
          {time ? (
            <div className="flex flex-col items-center gap-1">
              <RIcon name="clock" className="size-7 text-[var(--color-primary)]" />
              <span className="font-bold">{time}</span>
              <span>{event.endTime ? `s.d ${event.endTime.replace(":", ".")} WIB` : "s.d selesai"}</span>
            </div>
          ) : null}
        </div>
        {event.venueName || event.address ? (
          <div className="mt-5 text-[15px]">
            <p className="font-bold">Tempat:</p>
            {event.venueName ? <p className="[overflow-wrap:anywhere]">{event.venueName}</p> : null}
            {event.address ? <p className="text-[var(--color-muted)] [overflow-wrap:anywhere]">{event.address}</p> : null}
          </div>
        ) : null}
        {event.description ? <p className="mt-3 text-sm text-[var(--color-muted)]">{event.description}</p> : null}
        {event.mapsUrl ? (
          <a href={event.mapsUrl} target="_blank" rel="noreferrer" className={`${BUTTON} mt-6`}>
            <RIcon name="pin" className="size-4" />
            Kunjungi Lokasi
          </a>
        ) : null}
      </RusticCard>
    </Reveal>
  );
}

export function EventRustic({ content }: { content: EventContent }) {
  if (content.events.length === 0) return null;
  const first = content.events[0];
  const at = target(first);

  return (
    <section id="date" className="px-6 py-16">
      <RusticHeading light="Our Special" bold="Wedding Event" />
      {first.date ? (
        <Reveal>
          <RuledLine className="mx-auto max-w-sm text-lg">
            <span style={{ fontFamily: "var(--font-heading)" }}>{first.date}</span>
          </RuledLine>
        </Reveal>
      ) : null}
      {at ? <Countdown at={at} /> : null}
      <div className="mx-auto mt-12 grid max-w-md gap-8 md:max-w-3xl md:grid-cols-2">
        {content.events.map((event, index) => (
          <EventItem key={`${event.type}-${index}`} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
