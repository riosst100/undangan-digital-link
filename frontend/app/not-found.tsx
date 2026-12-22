import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-ink">Halaman tidak ditemukan</h1>
      <p className="max-w-sm text-stone">Periksa kembali link Anda. Undangan ini mungkin sudah dipindahkan atau belum dipublikasikan.</p>
      <Link href="/" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-deep">Ke beranda</Link>
    </main>
  );
}
