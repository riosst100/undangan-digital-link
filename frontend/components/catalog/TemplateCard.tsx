import Link from "next/link";
import type { CatalogTemplate } from "@/types/catalog";
import { formatIdr } from "@/lib/format";

const BADGE_LABEL: Record<string, string> = {
  exclusive: "Eksklusif",
};

export function TemplateCard({
  template,
  badge,
}: {
  template: CatalogTemplate;
  badge?: keyof typeof BADGE_LABEL;
}) {
  return (
    <Link
      href={`/templates/${template.slug}`}
      className="group block w-[min(62vw,240px)] shrink-0 snap-start rounded-3xl sm:w-[220px] lg:w-auto"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-mist shadow-soft ring-1 ring-line/80 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
        {template.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={template.thumbnail_url}
            loading="lazy"
            decoding="async"
            alt={template.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-white via-brand-soft to-[#f7e6f1] px-5 text-center">
            <div aria-hidden className="absolute inset-3 rounded-[1.25rem] border border-brand/20" />
            <div aria-hidden className="absolute inset-x-8 top-7 h-1/2 rounded-t-full border border-b-0 border-brand/15" />
            <span className="relative text-[10px] font-semibold uppercase tracking-[0.35em] text-brand">The Wedding Of</span>
            <span className="relative text-xl font-bold leading-tight tracking-tight text-ink [text-wrap:balance]">{template.name}</span>
            <span aria-hidden className="relative h-0.5 w-10 rounded-full bg-gradient-to-r from-brand to-accent" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-80 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100" />

        {badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm">
            {BADGE_LABEL[badge]}
          </span>
        ) : null}

        <span className="absolute inset-x-3 bottom-3 inline-flex min-h-10 items-center justify-center rounded-xl bg-white/95 text-sm font-semibold text-ink shadow-sm transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100">
          Lihat Demo
        </span>
      </div>

      <div className="space-y-1 px-1 pt-3.5">
        <p className="truncate text-[15px] font-semibold text-ink">{template.name}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-brand">{formatIdr(template.price)}</p>
          {template.invitations_count !== null && template.invitations_count > 0 ? (
            <p className="text-xs text-pebble">
              {new Intl.NumberFormat("id-ID").format(template.invitations_count)}x dipesan
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
