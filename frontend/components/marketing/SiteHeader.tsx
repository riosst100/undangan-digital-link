"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/icons";
import { GHOST, PRIMARY, SECONDARY } from "@/lib/ui";
import { NAV_ITEMS } from "./nav-items";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      className="sticky top-0 z-30 border-b border-line/70 bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/70"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" onClick={close} className="shrink-0" aria-label="Beranda undangan-digital.link">
          <Logo eager className="h-8 w-auto sm:h-9" />
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone transition-colors hover:bg-mist hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className={GHOST}>Masuk</Link>
          <Link href="/register" className={PRIMARY}>Buat Undangan</Link>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-xl text-ink transition-colors hover:bg-mist lg:hidden"
        >
          <Icon name={open ? "x" : "menu"} className="size-6" />
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-4 pb-5 pt-2 shadow-[0_24px_48px_-24px_rgb(29_21_48/0.3)] sm:px-6 lg:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="flex min-h-12 items-center justify-between border-b border-line/70 text-base font-medium text-ink"
          >
            {item.label}
            <Icon name="arrowRight" className="size-4 text-pebble" />
          </Link>
        ))}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link href="/login" onClick={close} className={SECONDARY}>Masuk</Link>
          <Link href="/register" onClick={close} className={PRIMARY}>Buat Undangan</Link>
        </div>
      </nav>
    </header>
  );
}
