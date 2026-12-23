"use client";

import { useRef, useState } from "react";
import { uploadTemplateAsset } from "@/lib/api/admin-templates";
import { ApiError } from "@/lib/api/client";
import type { SectionType } from "@/types/template";

export const SECTION_LABEL: Record<SectionType, string> = {
  cover: "Sampul",
  couple: "Mempelai",
  event: "Acara",
  story: "Kisah Cinta",
  gallery: "Galeri",
  rsvp: "RSVP & Ucapan",
  gift: "Hadiah",
  quote: "Kutipan",
  guest_greeting: "Sapaan Tamu",
  closing: "Penutup",
  spacer: "Jarak",
  container: "Kolom Bebas",
};

const VARIANT_LABEL: Record<string, string> = {
  fullscreen: "Layar penuh",
  minimal: "Minimalis",
  arch: "Lengkung",
  rustic: "Caramel Rustic",
  mono: "Monochrome",
  classic: "Klasik",
  split: "Terbagi",
  overlap: "Bertumpuk",
  card: "Kartu",
  timeline: "Linimasa",
  ornate: "Ornamen",
  grid: "Grid",
  masonry: "Masonry",
  form: "Formulir",
  default: "Standar",
};

export const variantLabel = (v: string) => VARIANT_LABEL[v] ?? v;

/** Every string in a section's dummy content: text containing one of them is filled in by the customer. */
export function contentStrings(content: unknown): string[] {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") {
      if (v.trim().length >= 3 && !/^https?:|^\//.test(v)) out.push(v.trim());
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(content);
  return out;
}

/** Whether an element's text is a fixed label the admin may rewrite (not customer data, not a counter). */
export function isEditableText(el: HTMLElement, bound: string[]): boolean {
  if (el.tagName === "IMG") return false;
  if (!(el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE)) return false;
  const text = (el.dataset.elOrig ?? el.textContent ?? "").trim();
  if (!text || /^[\d\s:.,-]+$/.test(text)) return false;
  const lower = text.toLowerCase();
  return !bound.some((b) => {
    const bl = b.toLowerCase();
    return lower.includes(bl) || (lower.length >= 4 && bl.includes(lower));
  });
}

const inputCls =
  "w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15";

/** URL field with an upload button: the uploaded file's URL is written into the field. */
export function ImageField({
  templateId,
  value,
  onChange,
  compact = false,
}: {
  templateId: string;
  value: string;
  onChange: (url: string | undefined) => void;
  compact?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setError(null);
    if (file.size > 5 * 1024 * 1024) {
      setError("Maksimal 5 MB.");
      return;
    }
    setBusy(true);
    try {
      onChange(await uploadTemplateAsset(templateId, file));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Upload gagal.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-1">
      <div className="flex gap-1">
        <input
          type="url"
          placeholder="https://... atau upload"
          value={value}
          onChange={(e) => onChange(e.target.value || undefined)}
          className={compact ? "min-w-0 flex-1 rounded border border-zinc-300 px-2 py-1 text-xs" : `${inputCls} min-w-0 flex-1`}
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => ref.current?.click()}
          className="shrink-0 rounded-lg border border-zinc-300 bg-white px-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50"
        >
          {busy ? "..." : "Upload"}
        </button>
        <input
          ref={ref}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) upload(file);
          }}
        />
      </div>
      {value ? (
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="h-10 w-16 rounded object-cover ring-1 ring-zinc-200" />
          <button type="button" onClick={() => onChange(undefined)} className="text-xs text-red-600">
            Hapus gambar
          </button>
        </div>
      ) : null}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

type Gradient = { kind: "linear" | "radial"; angle: number; from: string; to: string };

const GRADIENT_RE =
  /^(linear|radial)-gradient\((?:(\d{1,3})deg, |circle, )?(#[0-9a-fA-F]{6}) 0%, (#[0-9a-fA-F]{6}) 100%\)$/;

export function parseGradient(value: string | undefined): Gradient | null | "custom" {
  if (!value) return null;
  const m = value.match(GRADIENT_RE);
  if (!m) return "custom";
  return { kind: m[1] as Gradient["kind"], angle: Number(m[2] ?? 180), from: m[3], to: m[4] };
}

export function gradientCss(g: Gradient): string {
  return g.kind === "linear"
    ? `linear-gradient(${g.angle}deg, ${g.from} 0%, ${g.to} 100%)`
    : `radial-gradient(circle, ${g.from} 0%, ${g.to} 100%)`;
}

/** Editor for the theme's page background gradient (`backgroundImage`). */
export function GradientField({
  value,
  fallback,
  onChange,
}: {
  value: string | undefined;
  fallback: { from: string; to: string };
  onChange: (css: string | undefined) => void;
}) {
  const parsed = parseGradient(value);
  const g: Gradient = parsed && parsed !== "custom" ? parsed : { kind: "linear", angle: 180, ...fallback };
  const mode = parsed === null ? "none" : parsed === "custom" ? "custom" : g.kind;
  const set = (patch: Partial<Gradient>) => onChange(gradientCss({ ...g, ...patch }));

  return (
    <div className="space-y-2">
      <span className="block text-zinc-600">Latar gradasi halaman</span>
      <div className="flex flex-wrap gap-1">
        {(
          [
            ["none", "Tidak ada"],
            ["linear", "Linear"],
            ["radial", "Melingkar"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => (k === "none" ? onChange(undefined) : set({ kind: k }))}
            className={`rounded-lg border px-2 py-1.5 text-xs ${
              mode === k ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {mode === "custom" ? (
        <p className="text-xs text-zinc-500">Gradasi khusus dari template ini dipertahankan. Pilih opsi di atas untuk menggantinya.</p>
      ) : mode !== "none" ? (
        <div className="space-y-2 rounded-lg border border-zinc-200 p-2">
          <div className="h-8 rounded" style={{ backgroundImage: gradientCss(g) }} />
          <div className="flex items-center gap-3 text-xs text-zinc-700">
            {(["from", "to"] as const).map((k) => (
              <label key={k} className="flex items-center gap-1">
                <input
                  type="color"
                  value={g[k]}
                  onChange={(e) => set({ [k]: e.target.value })}
                  className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0"
                />
                {k === "from" ? "Awal" : "Akhir"}
              </label>
            ))}
          </div>
          {g.kind === "linear" ? (
            <label className="block text-xs text-zinc-600">
              <span className="flex justify-between">
                Arah <span className="text-zinc-400">{g.angle}°</span>
              </span>
              <input
                type="range"
                min={0}
                max={360}
                step={15}
                value={g.angle}
                onChange={(e) => set({ angle: Number(e.target.value) })}
                className="w-full"
              />
            </label>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** Collapsible group in the inspector. */
export function Group({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-t border-zinc-200 pt-3">
      <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-wide text-zinc-500">
        {title}
        <span className="transition group-open:rotate-180">▾</span>
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}
