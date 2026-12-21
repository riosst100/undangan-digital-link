"use client";

export default function ErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-cream px-6 text-center">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-ink">Halaman gagal dimuat</h1>
      <p className="max-w-sm text-stone">Server sedang tidak bisa dihubungi. Coba lagi beberapa saat lagi.</p>
      <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-11 items-center rounded-full bg-gold-deep px-5 text-sm font-medium text-white">
        Muat ulang
      </button>
    </main>
  );
}
