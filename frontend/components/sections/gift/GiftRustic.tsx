"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GiftContent } from "./GiftDefault";
import { ACCENT_ON_DARK, BUTTON, DARK, RIcon, Reveal, SWASH } from "@/components/sections/rustic/parts";

function Account({ account }: { account: GiftContent["accounts"][number] }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(account.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: the number stays selectable.
    }
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] p-5 text-center text-[var(--color-text)]">
      <p className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--color-primary)]">{account.bankName}</p>
      <p className="mt-2 select-all break-all text-2xl font-bold tabular-nums tracking-wider">
        {account.accountNumber}
      </p>
      <p className="mt-1 text-[15px] text-[var(--color-muted)]">a.n {account.accountHolder}</p>
      {account.qrisUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" decoding="async" src={account.qrisUrl} alt="QRIS" className="mx-auto mt-3 size-36 object-contain" />
      ) : null}
      <button type="button" onClick={copy} aria-live="polite" className={`${BUTTON} mt-4`}>
        <RIcon name="copy" className="size-4" />
        {copied ? "Tersalin" : "Salin Rekening"}
      </button>
    </div>
  );
}

export function GiftRustic({ content }: { content: GiftContent }) {
  const [open, setOpen] = useState(false);
  if (content.accounts.length === 0) return null;

  return (
    <section className="px-6 py-16 text-white" style={{ backgroundColor: DARK }}>
      <Reveal className="mx-auto max-w-md border-y py-10 text-center" style={{ borderColor: ACCENT_ON_DARK }}>
        <h2 className="text-[clamp(1.6rem,7vw,2rem)] leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
          Hadiah
        </h2>
        <p className="text-[clamp(1.5rem,6.5vw,1.9rem)] font-black" style={{ fontFamily: SWASH, color: ACCENT_ON_DARK }}>
          Pernikahan
        </p>
        <p className="mt-4 text-[15px] leading-loose text-white/85">
          Kehadiran Anda merupakan sebuah doa serta rasa syukur bagi kami. Namun jika memberi adalah bentuk doa &amp;
          cinta kasih Anda, Anda dapat memberi kado secara cashless dan kami akan senang hati menerimanya.
        </p>
        <div className="mt-6 flex flex-col items-center gap-2" style={{ color: ACCENT_ON_DARK }}>
          <RIcon name="gift" className="size-7" />
          <p className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>Kirim Kado:</p>
        </div>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className={`${BUTTON} mt-4`}>
          <RIcon name="search" className="size-4" />
          {open ? "Sembunyikan Rekening" : "Lihat Rekening"}
        </button>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-6 flex flex-col gap-4">
                {content.accounts.map((account, index) => (
                  <Account key={index} account={account} />
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
