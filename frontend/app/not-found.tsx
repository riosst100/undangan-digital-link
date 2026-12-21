import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-cream px-6 text-center">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-ink">Halaman tidak ditemukan</h1>
      <p className="max-w-sm text-stone">Periksa kembali link Anda. Undangan ini mungkin sudah dipindahkan atau belum dipublikasikan.</p>
      <Link href="/" className="inline-flex min-h-11 items-center rounded-full bg-gold-deep px-5 text-sm font-medium text-white">Ke beranda</Link>
    </main>
  );
}
