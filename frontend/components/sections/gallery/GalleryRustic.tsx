"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryContent } from "./GalleryGrid";
import { RusticHeading } from "@/components/sections/rustic/parts";

export function GalleryRustic({ content }: { content: GalleryContent }) {
  const items = content.items.filter((item): item is { url: string; caption?: string } => Boolean(item.url));
  const [open, setOpen] = useState<number | null>(null);
  if (items.length === 0) return null;

  return (
    <section id="galeri" className="px-4 py-16">
      <RusticHeading light="Our Moment" bold="Wedding Gallery" />
      <div className="mx-auto max-w-3xl columns-2 gap-3 sm:columns-3">
        {items.map((item, index) => (
          <motion.button
            type="button"
            key={`${item.url}-${index}`}
            onClick={() => setOpen(index)}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-3 block w-full overflow-hidden rounded-[var(--radius-card)] shadow-[0_10px_24px_-16px_rgb(60_40_20/0.6)]"
            aria-label={`Lihat foto ${index + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={item.url} alt={item.caption ?? ""} className="w-full transition-transform duration-500 hover:scale-105" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Foto galeri"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={items[open].url} alt={items[open].caption ?? ""} className="max-h-[85vh] max-w-full rounded-[var(--radius-card)] object-contain" />
            <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white" aria-label="Tutup">
              ×
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
