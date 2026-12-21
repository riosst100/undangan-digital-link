"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV_ITEMS } from "./nav-items";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      className="sticky top-0 z-20 border-b border-black/5 bg-cream/95 pt-[env(safe-area-inset-top)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" onClick={close} className="shrink-0">
          <Logo eager className="h-8 w-auto sm:h-9" />
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex h-9 items-center rounded-full px-3 text-sm font-medium text-ink-soft transition-colors hover:bg-black/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <Link
            href="/login"
            className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium text-ink transition-colors hover:bg-black/5"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="inline-flex h-9 items-center rounded-full bg-gold-deep px-4 text-sm font-medium text-white transition-colors hover:bg-ink"
          >
            Daftar
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-black/5 lg:hidden"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-black/5 bg-cream px-4 pb-4 pt-2 shadow-lg sm:px-6 lg:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="flex min-h-11 items-center border-b border-black/5 text-base font-medium text-ink"
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Link
            href="/login"
            onClick={close}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink/15 bg-white text-sm font-medium text-ink"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            onClick={close}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold-deep text-sm font-medium text-white"
          >
            Daftar
          </Link>
        </div>
      </nav>
    </header>
  );
}
