import type { ReactNode } from "react";
import Link from "next/link";
import { formatIdr } from "@/lib/format";
import type { CatalogTemplate } from "@/types/catalog";

const CARD = "flex flex-col items-start gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5";
const LINK = "mt-auto inline-flex min-h-11 items-center text-sm font-medium text-gold-deep underline-offset-4 hover:underline";

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-14 px-4 py-10 sm:px-6 sm:py-14">
      <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-2 max-w-2xl text-base leading-relaxed text-stone">{subtitle}</p> : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}

function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-ink">{children}</h3>;
}

export function ProductSection({ hasCatalog }: { hasCatalog: boolean }) {
  return (
    <Section id="produk" title="Produk" subtitle="Undangan untuk dibagikan online maupun dicetak.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className={CARD}>
          <CardTitle>Undangan Pernikahan Digital</CardTitle>
          <p className="text-stone">Halaman undangan dengan RSVP, ucapan tamu, dan nama tamu otomatis, siap dibagikan lewat WhatsApp.</p>
          <Link href={hasCatalog ? "/#katalog" : "/register"} className={LINK}>
            {hasCatalog ? "Lihat desain" : "Buat undangan"}
          </Link>
        </div>
        <div className={CARD}>
          <CardTitle>Undangan Tahlil</CardTitle>
          <p className="text-stone">Isi data acara, lalu kami siapkan undangan siap cetak ukuran A4 dan kirim lewat WhatsApp. Tanpa daftar.</p>
          <Link href="/form/undangan-tahlil" className={LINK}>Isi formulir</Link>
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
    <Section
      id="harga"
      title="Harga"
      subtitle={tiers.length > 0 ? "Harga mengikuti desain yang Anda pilih dan tertera di setiap desain." : "Daftar harga belum dapat ditampilkan. Silakan coba lagi nanti."}
    >
      {tiers.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {tiers.map((item) => (
            <div key={item.tier} className={CARD}>
              <CardTitle>{item.name}</CardTitle>
              <p className="text-stone">{item.description}</p>
              <p className="text-sm text-stone">
                Mulai <span className="block text-3xl font-semibold text-ink">{formatIdr(item.from)}</span>
              </p>
              <Link href="/#katalog" className={LINK}>Pilih desain</Link>
            </div>
          ))}
        </div>
      ) : null}
    </Section>
  );
}

const STEPS = [
  { title: "Pilih desain", text: "Buka demo di katalog dan tentukan desain favorit Anda." },
  { title: "Isi data", text: "Daftar akun, lalu lengkapi data mempelai dan acara." },
  { title: "Bagikan", text: "Kirim undangan ke tamu lewat WhatsApp." },
];

export function HowToOrderSection() {
  return (
    <Section id="cara-pesan" title="Cara Pesan">
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className={CARD}>
            <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-beige font-semibold text-ink">{index + 1}</span>
            <CardTitle>{step.title}</CardTitle>
            <p className="text-stone">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ResellerSection() {
  return (
    <Section
      id="reseller"
      title="Reseller"
      subtitle="Untuk percetakan, wedding organizer, fotografer, atau siapa pun yang ingin menawarkan undangan digital kepada pelanggannya. Syarat dan harga reseller akan diumumkan di sini."
    />
  );
}

export function AboutSection() {
  return (
    <Section
      id="tentang-kami"
      title="Tentang Kami"
      subtitle="undangan-digital.link adalah layanan undangan dari Inovasi Online. Kami membantu Anda membuat undangan yang cantik dan mudah dibagikan, tanpa perlu mendesain sendiri."
    />
  );
}
