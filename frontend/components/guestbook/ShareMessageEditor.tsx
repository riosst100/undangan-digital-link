"use client";

import { GREETING_TEMPLATES, findGreetingTemplate } from "@/lib/greeting-templates";

type Props = {
  shareTemplate: string;
  shareMessage: string;
  onChange: (shareTemplate: string, shareMessage: string) => void;
  onBlur: () => void;
};

export function ShareMessageEditor({ shareTemplate, shareMessage, onChange, onBlur }: Props) {
  function handleTemplateChange(key: string) {
    const template = findGreetingTemplate(key);
    const isEdited = shareMessage !== findGreetingTemplate(shareTemplate)?.message;
    if (isEdited && !window.confirm("Ganti ucapan? Perubahan teks yang sudah Anda buat akan diganti.")) return;
    onChange(key, template?.message ?? shareMessage);
  }

  return (
    <section className="rounded-2xl border border-line/80 bg-white p-5 shadow-soft sm:p-6">
      <label htmlFor="share-template" className="text-sm font-medium text-ink">
        2. Pilih ucapan
      </label>
      <select
        id="share-template"
        value={shareTemplate}
        onChange={(e) => handleTemplateChange(e.target.value)}
        onBlur={onBlur}
        className="mt-2 w-full min-h-11 rounded-xl border border-line bg-white px-3.5 py-2 text-[15px] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
      >
        {GREETING_TEMPLATES.map((template) => (
          <option key={template.key} value={template.key}>
            {template.label}
          </option>
        ))}
      </select>

      <textarea
        aria-label="Teks ucapan"
        value={shareMessage}
        onChange={(e) => onChange(shareTemplate, e.target.value)}
        onBlur={onBlur}
        rows={10}
        className="mt-3 w-full rounded-xl border border-line bg-white px-3.5 py-2 text-[15px] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 leading-relaxed"
      />
      <p className="mt-1 text-xs text-stone">
        Teks boleh diubah. <code>{"{nama_tamu}"}</code>, <code>{"{mempelai}"}</code>, dan{" "}
        <code>{"{link_undangan}"}</code> akan diganti otomatis untuk tiap tamu.
      </p>
    </section>
  );
}
