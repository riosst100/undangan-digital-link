"use client";

import { motion } from "framer-motion";
import type { GalleryContent } from "./GalleryGrid";
import { ScriptTitle } from "@/components/sections/mono/parts";

/** Full-width photos stacked edge to edge, like a printed photo book. */
export function GalleryMono({ content }: { content: GalleryContent }) {
  const items = content.items.filter((item) => item.url);
  if (items.length === 0) return null;

  return (
    <section className="py-12">
      <ScriptTitle className="mb-8 px-6 text-center">Gallery Foto</ScriptTitle>
      <div className="mx-auto max-w-xl">
        {items.map((item, index) => (
          <motion.div
            key={`${item.url}-${index}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={item.url} alt={item.caption ?? ""} className="block w-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
