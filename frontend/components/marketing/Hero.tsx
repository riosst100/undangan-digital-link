/* eslint-disable @next/next/no-img-element -- remote demo photo, same source as the template demos */
import Link from "next/link";
import { Icon } from "@/components/icons";
import { fontFamily } from "@/lib/template-engine/fonts";
import { PRIMARY, SECONDARY } from "@/lib/ui";

const HIGHLIGHTS = ["Siap dibagikan via WhatsApp", "RSVP & ucapan tamu", "Nama tamu otomatis"];

const COVER_PHOTO = "https://images.unsplash.com/photo-1522231192900-4fbd354ff773?auto=format&fit=crop&w=700&q=75";

/** Illustration of the product: a phone showing an invitation cover, with two UI chips. */
function PhonePreview() {
  return (
    <div className="relative mx-auto w-[min(17rem,72vw)] lg:w-[19rem]">
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(115_64_217/0.28),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-[0_40px_80px_-30px_rgb(42_17_64/0.6)]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
        <div className="relative aspect-[9/19]">
          <img src={COVER_PHOTO} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/70" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 px-5 pb-10 text-center text-white">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/85">The Wedding Of</p>
            <p className="text-3xl leading-tight" style={{ fontFamily: fontFamily("Playfair Display") }}>
              Andy &amp; Sinta
            </p>
            <p className="text-xs text-white/85">Sabtu, 12 Desember 2026</p>
            <span className="mt-3 rounded-full bg-white px-5 py-2 text-xs font-semibold text-ink">Buka Undangan</span>
          </div>
        </div>
      </div>

      <div className="absolute -left-6 top-16 flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-soft backdrop-blur sm:-left-14">
        <span className="flex size-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Icon name="check" className="size-4" />
        </span>
        <span className="text-left text-xs leading-tight">
          <span className="block font-semibold text-ink">Pak Budi</span>
          <span className="text-stone">Hadir · 2 orang</span>
        </span>
      </div>
      <div className="absolute -right-4 top-[46%] flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-soft backdrop-blur sm:-right-12">
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Icon name="send" className="size-4" />
        </span>
        <span className="text-left text-xs leading-tight">
          <span className="block font-semibold text-ink">Terkirim</span>
          <span className="text-stone">via WhatsApp</span>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(115_64_217/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(115_64_217/0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[min(1000px,160vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(208_65_143/0.16),transparent)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand shadow-[0_1px_2px_rgb(29_21_48/0.05)]">
            <Icon name="sparkles" className="size-3.5" />
            Undangan digital untuk hari bahagia Anda
          </span>

          <h1 className="text-[clamp(2.25rem,7vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink [text-wrap:balance]">
            Undangan pernikahan digital yang <span className="text-gradient">cantik</span>, cepat, dan mudah diisi
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-stone sm:text-lg">
            Pilih desain favorit Anda, isi data pernikahan, lalu bagikan lewat WhatsApp dalam hitungan menit —
            tanpa perlu desain sendiri.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/register" className={`${PRIMARY} min-h-12 px-7 text-base`}>
              Buat Undangan
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link href="/#katalog" className={`${SECONDARY} min-h-12 px-7 text-base`}>Lihat Semua Desain</Link>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-stone lg:justify-start">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Icon name="check" className="size-3" strokeWidth={2.6} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <PhonePreview />
      </div>
    </section>
  );
}
