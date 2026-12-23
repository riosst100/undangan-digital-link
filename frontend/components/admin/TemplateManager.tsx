"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteTemplate } from "@/lib/api/admin-templates";
import { ApiError } from "@/lib/api/client";
import { formatIdr } from "@/lib/format";
import type { AdminTemplate } from "@/types/admin-template";
import { TIER_LABEL, tierPrice, type TierPrices } from "@/lib/api/admin-pricing";
import { CreateTemplateForm } from "./CreateTemplateForm";
import { TierPricingCard } from "./TierPricingCard";

export function TemplateManager({ initialTemplates, initialPrices }: { initialTemplates: AdminTemplate[]; initialPrices: TierPrices }) {
  const [templates, setTemplates] = useState(initialTemplates);
  const [prices, setPrices] = useState(initialPrices);
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete(template: AdminTemplate) {
    const confirmed = window.confirm(`Hapus template "${template.name}"? Tindakan ini bisa dipulihkan oleh admin lain nantinya.`);
    if (!confirmed) return;

    setError(null);
    setDeletingId(template.id);
    try {
      await deleteTemplate(template.id);
      setTemplates((prev) => prev.filter((t) => t.id !== template.id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Tidak dapat terhubung ke server.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <TierPricingCard
        initial={initialPrices}
        onSaved={(next) => {
          setPrices(next);
          setTemplates((prev) => prev.map((t) => ({ ...t, price: tierPrice(next, t.tier) ?? t.price })));
        }}
      />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-medium text-zinc-900">Katalog Template</h2>
        <CreateTemplateForm prices={prices} onCreated={(created) => {
          setTemplates((prev) => [created, ...prev]);
          router.push(`/admin/templates/${created.id}/customize`);
        }} />
      </div>

      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      {templates.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-500">Belum ada template. Buat template pertama Anda.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-soft">
          <table className="table-cards w-full text-left text-sm">
            <thead className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Tier</th>
                <th className="px-4 py-3">Tema</th>
                <th className="px-4 py-3">Harga</th>
                <th className="px-4 py-3">Penjualan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {templates.map((template) => (
                <tr key={template.id} className="border-b border-zinc-100 last:border-0">
                  <td data-label="Nama" className="px-4 py-3">
                    <p className="font-medium text-zinc-900">{template.name}</p>
                    <p className="text-xs text-zinc-500">{template.slug}</p>
                  </td>
                  <td data-label="Tier" className="px-4 py-3 text-zinc-700">{TIER_LABEL[template.tier]}</td>
                  <td data-label="Tema" className="px-4 py-3">
                    {template.theme ? (
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-1">
                          {[
                            template.theme.colors.primary,
                            template.theme.colors.secondary,
                            template.theme.colors.background,
                          ].map((color, i) => (
                            <span
                              key={i}
                              className="h-4 w-4 rounded-full border border-white ring-1 ring-zinc-200"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-zinc-500">
                          {template.theme.animations?.preset ?? "—"}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-400">—</span>
                    )}
                  </td>
                  <td data-label="Harga" className="px-4 py-3 text-zinc-700">{formatIdr(template.price)}</td>
                  <td data-label="Penjualan" className="px-4 py-3 text-zinc-700">
                    {new Intl.NumberFormat("id-ID").format(template.invitations_count ?? 0)}
                  </td>
                  <td data-label="Status" className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        template.is_active ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      {template.is_active ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-wrap items-center gap-x-4 md:flex-nowrap md:justify-end md:gap-3 md:whitespace-nowrap">
                      <Link
                        href={`/templates/${template.slug}`}
                        target="_blank"
                        className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 md:min-h-0 md:text-xs"
                      >
                        Lihat Demo
                      </Link>
                      <Link
                        href={`/admin/templates/${template.id}/edit`}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 md:min-h-0 md:text-xs"
                      >
                        Edit
                      </Link>
                      <Link
                        href={`/admin/templates/${template.id}/customize`}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 md:min-h-0 md:text-xs"
                      >
                        Editor Visual
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(template)}
                        disabled={deletingId === template.id}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-red-600 md:min-h-0 md:text-xs hover:text-red-700 disabled:opacity-50"
                      >
                        {deletingId === template.id ? "Menghapus..." : "Hapus"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
