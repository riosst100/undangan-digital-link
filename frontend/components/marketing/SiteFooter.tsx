import Link from "next/link";
import { NAV_ITEMS } from "./nav-items";
import { Logo } from "@/components/brand/Logo";

export function SiteFooter() {
  return (
    <footer className="pb-safe border-t border-black/5 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <Logo className="h-auto w-full max-w-72" />
        <nav className="flex flex-wrap justify-center gap-x-2 text-sm text-stone">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center px-2 hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/login" className="inline-flex min-h-11 items-center px-2 hover:text-ink">Masuk</Link>
        </nav>
        <p className="text-xs text-pebble">© {new Date().getFullYear()} undangan-digital.link. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
