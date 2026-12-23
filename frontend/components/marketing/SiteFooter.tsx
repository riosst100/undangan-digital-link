import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV_ITEMS } from "./nav-items";

export function SiteFooter() {
  return (
    <footer className="pb-safe border-t border-line/80 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-12 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-start">
        <div className="max-w-sm">
          <Logo stacked className="h-auto w-full max-w-48" />
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Undangan pernikahan digital yang cantik, mudah diisi, dan mudah dibagikan lewat WhatsApp.
          </p>
        </div>
        <nav aria-label="Menu footer" className="grid grid-cols-2 gap-x-6 text-sm sm:grid-cols-3">
          {[...NAV_ITEMS, { href: "/#katalog", label: "Katalog" }, { href: "/login", label: "Masuk" }].map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-stone transition-colors hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-line/70 px-4 py-6 sm:px-6">
        <p className="text-xs text-pebble">© {new Date().getFullYear()} undangan-digital.link · Inovasi Online. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
