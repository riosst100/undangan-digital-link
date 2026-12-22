"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { createInvitation } from "@/lib/api/customer-invitations";
import { slugify } from "@/lib/slug";
import type { CatalogTemplate } from "@/types/catalog";
import { CARD, INPUT, PRIMARY } from "@/lib/ui";

export function CreateInvitationForm({ templates, initialTemplate }: { templates: CatalogTemplate[]; initialTemplate?: string }) {
  const router = useRouter();
  const [template, setTemplate] = useState(
    () => templates.find((item) => item.slug === initialTemplate)?.slug ?? templates[0]?.slug ?? "",
  );
  const [groom, setGroom] = useState("");
  const [bride, setBride] = useState("");
  const [customSlug, setCustomSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const slug = customSlug ?? slugify(`${groom} ${bride}`);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const invitation = await createInvitation({ slug: slugify(slug), templateSlug: template, groomName: groom, brideName: bride });
      router.push(`/dashboard/undangan/${invitation.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Tidak dapat terhubung ke server. Coba lagi.");
      setBusy(false);
    }
  }

  if (templates.length === 0) {
    return <p role="alert" className={`${CARD} text-sm text-stone`}>Desain belum bisa dimuat. Coba lagi beberapa saat lagi.</p>;
  }

  return (
    <form onSubmit={submit} className={`${CARD} space-y-5`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Nama mempelai pria
          <input required maxLength={255} value={groom} onChange={(e) => setGroom(e.target.value)} className={`${INPUT} mt-1.5`} />
        </label>
        <label className="block text-sm font-medium text-ink">
          Nama mempelai wanita
          <input required maxLength={255} value={bride} onChange={(e) => setBride(e.target.value)} className={`${INPUT} mt-1.5`} />
        </label>
      </div>

      <label className="block text-sm font-medium text-ink">
        Desain
        <select value={template} onChange={(e) => setTemplate(e.target.value)} className={`${INPUT} mt-1.5`}>
          {templates.map((item) => (
            <option key={item.id} value={item.slug}>{item.name}</option>
          ))}
        </select>
      </label>
      <a href={`/templates/${template}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm text-brand-deep underline underline-offset-4">
        Lihat demo desain ini
      </a>

      <label className="block text-sm font-medium text-ink">
        Alamat undangan
        <input
          required
          maxLength={100}
          value={slug}
          onChange={(e) => setCustomSlug(e.target.value)}
          onBlur={() => setCustomSlug((value) => (value === null ? null : slugify(value) || null))}
          autoCapitalize="none"
          spellCheck={false}
          className={`${INPUT} mt-1.5`}
        />
        <span className="mt-1.5 block text-xs font-normal text-stone [overflow-wrap:anywhere]">
          Link undangan: {(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "")}/{slugify(slug) || "nama-anda"}
        </span>
      </label>

      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
      <button type="submit" disabled={busy} className={PRIMARY}>{busy ? "Membuat…" : "Buat undangan"}</button>
    </form>
  );
}
