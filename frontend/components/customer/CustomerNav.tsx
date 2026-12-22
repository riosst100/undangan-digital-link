"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/dashboard", label: "Undangan" },
  { href: "/buku-tamu", label: "Buku Tamu" },
];

export function CustomerNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Menu akun" className={`mr-1 rounded-xl bg-mist p-1 ${className}`}>
      {ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition-colors ${
              active ? "bg-white text-ink shadow-[0_1px_2px_rgb(29_21_48/0.08)]" : "text-stone hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
