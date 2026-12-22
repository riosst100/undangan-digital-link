import type { CatalogTemplate } from "@/types/catalog";
import { SectionIntro } from "@/components/marketing/SectionIntro";
import { TemplateCard } from "./TemplateCard";

export function CatalogSection({
  title,
  subtitle,
  eyebrow,
  templates,
  badge,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  templates: CatalogTemplate[];
  badge?: "exclusive";
}) {
  if (templates.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-7 flex items-end justify-between gap-4">
        <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {templates.length > 1 ? (
          <p aria-hidden className="shrink-0 pb-1 text-xs font-medium text-pebble lg:hidden">Geser →</p>
        ) : null}
      </div>

      <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 xl:grid-cols-5">
        {templates.map((template) => (
          <TemplateCard key={template.id} template={template} badge={badge} />
        ))}
      </div>
    </section>
  );
}
