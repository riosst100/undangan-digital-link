"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";

const MENU_GROUPS: { label: string; items: { href: string; label: string }[] }[] = [
  {
    label: "Umum",
    items: [{ href: "/admin/dashboard", label: "Dashboard" }],
  },
  {
    label: "Katalog",
    items: [
      { href: "/admin/templates", label: "Templates" },
      { href: "/admin/themes", label: "Themes" },
    ],
  },
  {
    label: "Bisnis",
    items: [
      { href: "/admin/customers", label: "Customers" },
      { href: "/admin/invitations", label: "Invitations" },
      { href: "/admin/orders", label: "Orders" },
      { href: "/admin/subscriptions", label: "Subscriptions" },
    ],
  },
  {
    label: "Alat",
    items: [{ href: "/admin/undangan-kertas", label: "Undangan HVS" }],
  },
  {
    label: "Lainnya",
    items: [
      { href: "/admin/analytics", label: "Analytics" },
      { href: "/admin/settings", label: "Settings" },
    ],
  },
];

/** Sidebar tetap di desktop; di bawah `lg` menjadi bar atas dengan menu yang bisa dibuka. */
export function AdminSidebar({ account }: { account?: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      className="sticky top-0 z-40 shrink-0 border-b border-zinc-200 bg-white pt-[env(safe-area-inset-top)] lg:static lg:w-56 lg:border-b-0 lg:border-r lg:pt-0"
    >
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-8 lg:hidden">
        <Link href="/admin/dashboard" onClick={close}>
          <Logo eager className="h-8 w-auto" />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-admin"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-zinc-900 hover:bg-zinc-100"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

    <nav
      id="menu-admin"
      aria-label="Menu admin"
      className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] flex-col gap-5 overflow-y-auto border-b border-zinc-200 bg-white px-4 py-4 shadow-lg sm:px-8 lg:static lg:flex lg:max-h-none lg:gap-6 lg:overflow-visible lg:border-b-0 lg:py-6 lg:px-4 lg:shadow-none`}
    >
      <Link href="/admin/dashboard" className="hidden px-2 lg:block">
        <Logo eager className="h-auto w-full" />
      </Link>

      {MENU_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="px-2 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
            {group.label}
          </p>
          <div className="mt-1 grid grid-cols-2 gap-x-2 gap-y-0.5 lg:mt-2 lg:flex lg:flex-col">
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={`flex min-h-11 items-center rounded-lg px-2 text-sm transition-colors lg:min-h-8 ${
                    active
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {account ? (
        <div className="flex items-center justify-between gap-3 border-t border-zinc-200 pt-4 lg:hidden">{account}</div>
      ) : null}
    </nav>
    </div>
  );
}
