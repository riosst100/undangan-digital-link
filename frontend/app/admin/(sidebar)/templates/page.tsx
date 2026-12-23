import { serverFetch } from "@/lib/api/server-fetch";
import { TemplateManager } from "@/components/admin/TemplateManager";
import type { AdminTemplate } from "@/types/admin-template";
import type { TierPrices } from "@/lib/api/admin-pricing";

export default async function AdminTemplatesPage() {
  const [templates, prices] = await Promise.all([
    serverFetch<AdminTemplate[]>("/api/admin/templates"),
    serverFetch<TierPrices>("/api/admin/pricing"),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Templates</h1>
      <p className="mt-1 text-sm text-zinc-600">Kelola desain undangan yang tersedia untuk customer.</p>

      <TemplateManager initialTemplates={templates ?? []} initialPrices={prices ?? { standard: null, premium: null }} />
    </div>
  );
}
