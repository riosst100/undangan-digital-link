"use client";

import { useState, type FormEvent } from "react";
import { updateTierPrices, type TierPrices } from "@/lib/api/admin-pricing";
import { ApiError } from "@/lib/api/client";
import { formatIdr } from "@/lib/format";

const FIELDS = [
  { key: "standard", label: "Harga Standard", hint: "Untuk semua template tier Standard." },
  { key: "premium", label: "Harga Premium", hint: "Untuk semua template tier Premium." },
] as const;

const toInput = (value: number | null) => (value === null ? "" : String(value));
const toPrice = (value: string) => (value.trim() === "" ? null : Math.max(0, Math.round(Number(value))));

export function TierPricingCard({ initial, onSaved }: { initial: TierPrices; onSaved: (prices: TierPrices) => void }) {
  const [values, setValues] = useState({ standard: toInput(initial.standard), premium: toInput(initial.premium) });
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const next: TierPrices = { standard: toPrice(values.standard), premium: toPrice(values.premium) };
  const dirty = next.standard !== saved.standard || next.premium !== saved.premium;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const changed = FIELDS.filter(({ key }) => next[key] !== null && next[key] !== saved[key]);
    if (
      changed.length > 0 &&
      !window.confirm(
        `Harga ${changed.map(({ key }) => `${key === "standard" ? "Standard" : "Premium"} menjadi ${formatIdr(next[key] ?? 0)}`).join(" dan ")} akan diterapkan ke semua template di tier tersebut. Lanjutkan?`,
      )
    ) {
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const result = await updateTierPrices(next);
      setSaved(result);
      setValues({ standard: toInput(result.standard), premium: toInput(result.premium) });
      onSaved(result);
      setNotice({ ok: true, text: "Harga tersimpan." });
    } catch (err) {
      setNotice({ ok: false, text: err instanceof ApiError ? err.message : "Tidak dapat terhubung ke server." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-semibold text-zinc-900">Harga per Tier</h2>
      <p className="mt-1 text-sm text-zinc-600">
        Harga yang diisi berlaku untuk semua template di tier itu, termasuk template baru. Kosongkan agar tiap template
        memakai harganya sendiri.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label, hint }) => (
          <label key={key} className="block text-sm">
            <span className="mb-1 block font-medium text-zinc-700">{label}</span>
            <div className="flex items-center rounded-xl border border-zinc-300 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15">
              <span className="pl-3 text-zinc-500">Rp</span>
              <input
                type="number"
                min={0}
                step={1000}
                inputMode="numeric"
                placeholder="Belum diatur"
                value={values[key]}
                onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
                className="min-h-11 w-full rounded-xl bg-transparent px-2 py-2 text-sm focus:outline-none"
              />
            </div>
            <span className="mt-1 block text-xs text-zinc-500">{hint}</span>
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy || !dirty}
          className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-deep disabled:opacity-50"
        >
          {busy ? "Menyimpan…" : "Simpan harga"}
        </button>
        {notice ? (
          <p role="status" className={`text-sm ${notice.ok ? "text-emerald-700" : "text-red-600"}`}>{notice.text}</p>
        ) : null}
      </div>
    </form>
  );
}
