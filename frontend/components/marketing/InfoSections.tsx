import type { ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { formatIdr } from "@/lib/format";
import { LINK, PRIMARY, SECONDARY } from "@/lib/ui";
import type { CatalogTemplate } from "@/types/catalog";
import { SectionIntro } from "./SectionIntro";

const CARD =
  "group relative flex flex-col items-start gap-4 rounded-3xl border border-line/80 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-8";

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

function IconBadge({ name }: { name: IconName }) {
  return (
    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-soft to-white text-brand ring-1 ring-brand/10">
      <Icon name={name} className="size-6" />
    </span>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] text-ink-soft">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2.4} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProductSection({ hasCatalog }: { hasCatalog: boolean }) {
  return (
    <Section id="produk">
      <SectionIntro eyebrow="Produk" title="Undangan pernikahan digital yang lengkap" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className={CARD}>
          <IconBadge name="heart" />
          <h3 className="text-xl font-bold tracking-tight text-ink">Undangan Pernikahan Digital</h3>
          <Checklist items={["RSVP dan ucapan dari tamu", "Nama tamu tampil otomatis", "Siap dibagikan lewat WhatsApp"]} />
          <Link href={hasCatalog ? "/#katalog" : "/register"} className={`${LINK} mt-auto`}>
            {hasCatalog ? "Lihat desain" : "Buat undangan"}
            <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className={CARD}>
          <IconBadge name="users" />
          <h3 className="text-xl font-bold tracking-tight text-ink">Buku Tamu Digital</h3>
          <Checklist items={["Daftar tamu tersimpan otomatis", "Kirim undangan personal via WhatsApp", "Pantau siapa yang hadir"]} />
          <Link href="/register" className={`${LINK} mt-auto`}>
            Mulai sekarang
            <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </Section>
  );
}

const TIERS = [
  { tier: "standard", name: "Standar", description: "Desain pilihan untuk undangan pernikahan digital." },
  { tier: "exclusive", name: "Eksklusif", description: "Koleksi desain yang lebih jarang dipakai." },
] as const;

export function PricingSection({ templates }: { templates: CatalogTemplate[] }) {
  const tiers = TIERS.flatMap((item) => {
    const prices = templates.filter((template) => template.tier === item.tier).map((template) => template.price);
    return prices.length > 0 ? [{ ...item, from: Math.min(...prices) }] : [];
  });

  return (
    <Section id="harga">
      <SectionIntro
        eyebrow="Harga"
        title="Harga sesuai desain pilihan Anda"
        subtitle={tiers.length > 0 ? "Harga tertera di setiap desain." : "Daftar harga belum dapat ditampilkan. Silakan coba lagi nanti."}
      />
      {tiers.length > 0 ? (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {tiers.map((item) => {
            const featured = item.tier === "exclusive";
            return (
              <div
                key={item.tier}
                className={
                  featured
                    ? "relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-plum p-6 text-white shadow-lift sm:p-8"
                    : "relative flex flex-col gap-4 rounded-3xl border border-line/80 bg-white p-6 shadow-soft sm:p-8"
                }
              >
                {featured ? (
                  <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(208_65_143/0.55),transparent)]" />
                ) : null}
                <div className="relative flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  {featured ? (
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/25">Koleksi terbatas</span>
                  ) : null}
                </div>
                <p className={`relative ${featured ? "text-white/75" : "text-stone"}`}>{item.description}</p>
                <p className={`relative text-sm ${featured ? "text-white/75" : "text-stone"}`}>
                  Mulai
                  <span className={`mt-1 block text-4xl font-extrabold tracking-tight ${featured ? "text-white" : "text-ink"}`}>
                    {formatIdr(item.from)}
                  </span>
                </p>
                <Link
                  href="/#katalog"
                  className={
                    featured
                      ? "relative mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-plum transition hover:bg-brand-soft"
                      : `${SECONDARY} relative mt-2`
                  }
                >
                  Pilih desain
                </Link>
              </div>
            );
          })}
        </div>
      ) : null}
    </Section>
  );
}

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "layout", title: "Pilih desain", text: "Buka demo di katalog dan tentukan desain favorit Anda." },
  { icon: "pencil", title: "Isi data", text: "Daftar akun, lalu lengkapi data mempelai, acara, dan foto." },
  { icon: "send", title: "Bagikan", text: "Kirim undangan ke tamu lewat WhatsApp, lengkap dengan nama mereka." },
];

export function HowToOrderSection() {
  return (
    <Section id="cara-pesan">
      <SectionIntro eyebrow="Cara Pesan" title="Siap dibagikan dalam tiga langkah" center />
      <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
        <div aria-hidden className="absolute left-[16%] right-[16%] top-7 hidden border-t-2 border-dashed border-brand/20 md:block" />
        {STEPS.map((step, index) => (
          <li key={step.title} className="relative flex flex-col items-center gap-3 rounded-3xl border border-line/80 bg-white p-6 text-center shadow-soft">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-[0_10px_24px_-10px_rgb(115_64_217/0.8)]">
              <Icon name={step.icon} className="size-6" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-pebble">Langkah {index + 1}</span>
            <h3 className="text-lg font-bold tracking-tight text-ink">{step.title}</h3>
            <p className="text-[15px] leading-relaxed text-stone">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ResellerSection() {
  return (
    <Section id="reseller">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-plum via-[#3d1763] to-brand-deep px-6 py-10 text-white shadow-lift sm:px-12 sm:py-14">
        <div aria-hidden className="absolute -bottom-24 -right-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(208_65_143/0.5),transparent)]" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <Icon name="store" className="size-6" />
            </span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Reseller</p>
            <h2 className="mt-2 text-[clamp(1.6rem,4vw,2.25rem)] font-bold leading-tight tracking-tight">Tawarkan undangan digital kepada pelanggan Anda</h2>
            <p className="mt-3 leading-relaxed text-white/80">
              Untuk percetakan, wedding organizer, fotografer, atau siapa pun yang ingin menjual undangan digital.
              Syarat dan harga reseller akan diumumkan di sini.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section id="tentang-kami">
      <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
        <SectionIntro eyebrow="Tentang Kami" title="Dibuat oleh Inovasi Online" />
        <p className="text-base leading-relaxed text-stone sm:text-lg">
          undangan-digital.link adalah layanan undangan dari Inovasi Online. Kami membantu Anda membuat undangan
          yang cantik dan mudah dibagikan, tanpa perlu mendesain sendiri.
        </p>
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-line/80 bg-gradient-to-b from-white to-brand-soft/60 px-6 py-12 text-center shadow-soft">
        <h2 className="max-w-xl text-[clamp(1.6rem,4vw,2.25rem)] font-bold leading-tight tracking-tight text-ink [text-wrap:balance]">
          Siap membuat undangan untuk hari bahagia Anda?
        </h2>
        <p className="text-stone">Mulai dari memilih desain. Data bisa dilengkapi kapan saja.</p>
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href="/register" className={`${PRIMARY} min-h-12 px-7`}>
            Buat Undangan
            <Icon name="arrowRight" className="size-4" />
          </Link>
          <Link href="/#katalog" className={`${SECONDARY} min-h-12 px-7`}>Lihat desain</Link>
        </div>
      </div>
    </section>
  );
}
