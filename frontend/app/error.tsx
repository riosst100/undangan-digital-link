"use client";

export default function ErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-ink">Halaman gagal dimuat</h1>
      <p className="max-w-sm text-stone">Server sedang tidak bisa dihubungi. Coba lagi beberapa saat lagi.</p>
      <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-deep">
        Muat ulang
      </button>
    </main>
  );
}
