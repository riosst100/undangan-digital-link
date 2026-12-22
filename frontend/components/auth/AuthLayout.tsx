"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/icons";
import { INPUT, LABEL } from "@/lib/ui";

const POINTS = ["Pilih dari koleksi desain siap pakai", "RSVP dan ucapan tamu tercatat otomatis", "Bagikan lewat WhatsApp dengan nama tamu"];

export function AuthLayout({
  title,
  subtitle,
  error,
  onSubmit,
  children,
  footer,
  admin = false,
}: {
  title: string;
  subtitle?: string;
  error: string | null;
  onSubmit: (e: React.FormEvent) => void;
  children: ReactNode;
  footer?: ReactNode;
  admin?: boolean;
}) {
  return (
    <div className="grid min-h-dvh bg-canvas lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-plum via-[#3d1763] to-brand-deep p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(208_65_143/0.45),transparent)]" />
        <div aria-hidden className="absolute -bottom-32 -left-20 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(115_64_217/0.6),transparent)]" />
        <Link href="/" className="relative w-fit rounded-2xl bg-white px-4 py-3">
          <Logo eager className="h-9 w-auto" />
        </Link>
        <div className="relative max-w-md">
          <h2 className="text-3xl font-bold leading-tight tracking-tight">
            {admin ? "Kelola katalog dan pesanan di satu tempat." : "Undangan yang cantik, siap dibagikan dalam hitungan menit."}
          </h2>
          {admin ? null : (
            <ul className="mt-8 space-y-4 text-white/85">
              {POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon name="check" className="size-3.5" strokeWidth={2.6} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="relative text-sm text-white/60">© {new Date().getFullYear()} Inovasi Online</p>
      </aside>

      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <Link href="/" className="mb-8 lg:hidden">
          <Logo eager className="h-9 w-auto" />
        </Link>
        <form onSubmit={onSubmit} className="w-full max-w-sm">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
          {subtitle ? <p className="mt-2 text-stone">{subtitle}</p> : null}
          {error ? (
            <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
          ) : null}
          <div className="mt-6 space-y-4">{children}</div>
          {footer ? <div className="mt-6 text-center text-sm text-stone">{footer}</div> : null}
        </form>
      </main>
    </div>
  );
}

export function AuthField({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  minLength,
}: {
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  minLength?: number;
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className={LABEL}>{label}</label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${INPUT} ${isPassword ? "pr-20" : ""}`}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-pressed={visible}
            className="absolute inset-y-0 right-1 my-1 rounded-lg px-3 text-xs font-semibold text-stone hover:bg-mist hover:text-ink"
          >
            {visible ? "Sembunyikan" : "Tampilkan"}
          </button>
        ) : null}
      </div>
      {isPassword && minLength ? <p className="mt-1.5 text-xs text-pebble">Minimal {minLength} karakter.</p> : null}
    </div>
  );
}
