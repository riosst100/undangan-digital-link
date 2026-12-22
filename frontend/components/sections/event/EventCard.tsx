"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/sections/SectionHeading";

export type EventContent = {
  events: {
    type: string;
    title: string;
    date?: string;
    /** Raw YYYY-MM-DD, for the countdown; `date` is already formatted for display. */
    isoDate?: string;
    startTime?: string;
    endTime?: string;
    venueName?: string;
    address?: string;
    mapsUrl?: string;
    description?: string;
  }[];
};

function formatTimeRange(start?: string, end?: string): string | null {
  if (!start) return null;
  return end ? `${start} - ${end}` : start;
}

export function EventCard({ content }: { content: EventContent }) {
  if (content.events.length === 0) return null;

  return (
    <section className="px-6 py-16">
      <SectionHeading eyebrow="Save the Date" title="Waktu & Tempat" />
      <div className="mx-auto flex max-w-md flex-col gap-4">
        {content.events.map((event, index) => (
          <motion.div
            key={`${event.type}-${index}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
            className="rounded-[var(--radius-card)] bg-[var(--color-surface)] p-6 text-center shadow-[var(--shadow-card)]"
          >
            <h3 className="text-lg" style={{ fontFamily: "var(--font-heading)" }}>
              {event.title}
            </h3>
            {event.date ? <p className="mt-2 text-[15px] sm:text-sm text-[var(--color-muted)]">{event.date}</p> : null}
            {formatTimeRange(event.startTime, event.endTime) ? (
              <p className="text-[15px] sm:text-sm text-[var(--color-muted)]">
                {formatTimeRange(event.startTime, event.endTime)}
              </p>
            ) : null}
            {event.venueName ? <p className="mt-3 text-[15px] sm:text-sm font-medium">{event.venueName}</p> : null}
            {event.address ? <p className="text-[15px] sm:text-sm text-[var(--color-muted)]">{event.address}</p> : null}
            {event.mapsUrl ? (
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 text-[15px] sm:text-sm font-medium text-white shadow-sm transition-transform active:scale-95"
              >
                Lihat Lokasi
              </a>
            ) : null}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
