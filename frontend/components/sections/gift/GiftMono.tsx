"use client";

import { useState } from "react";
import type { GiftContent } from "./GiftDefault";
import { BUTTON, PillFrame, ScriptTitle } from "@/components/sections/mono/parts";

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
    <div className="mt-10">
      <p className="text-lg font-bold uppercase tracking-wide">{account.bankName}</p>
      <p className="mt-1 text-[15px]">{account.accountHolder}</p>
      <p className="select-all break-all text-[15px] tabular-nums">{account.accountNumber}</p>
      {account.qrisUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" decoding="async" src={account.qrisUrl} alt="QRIS" className="mx-auto mt-3 size-36 object-contain" />
      ) : null}
      <button type="button" onClick={copy} aria-live="polite" className={`${BUTTON} mt-3`}>
        <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h8" />
        </svg>
        {copied ? "Tersalin" : "Salin No. Rekening"}
      </button>
    </div>
  );
}

export function GiftMono({ content }: { content: GiftContent }) {
  if (content.accounts.length === 0) return null;

  return (
    <section className="px-4 py-10">
      <PillFrame>
        <ScriptTitle>
          Wedding
          <br />
          Gift
        </ScriptTitle>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Dan jika memberi adalah ungkapan tanda kasih
          Anda, Anda dapat memberi kado secara cashless.
        </p>
        {content.accounts.map((account, index) => (
          <Account key={index} account={account} />
        ))}
      </PillFrame>
    </section>
  );
}
