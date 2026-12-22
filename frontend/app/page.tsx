import { getTemplateCatalog } from "@/lib/api/catalog";
import { CatalogSection } from "@/components/catalog/CatalogSection";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Hero } from "@/components/marketing/Hero";
import {
  AboutSection,
  HowToOrderSection,
  PricingSection,
  ProductSection,
  ResellerSection,
  FinalCta,
} from "@/components/marketing/InfoSections";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import type { TemplateCatalog } from "@/types/catalog";

async function loadCatalog(): Promise<TemplateCatalog | null> {
  try {
    const catalog = await getTemplateCatalog();
    if (!Array.isArray(catalog?.all) || !Array.isArray(catalog?.exclusive)) return null;
    return catalog;
  } catch {
    return null;
  }
}

export default async function Home() {
  const catalog = await loadCatalog();
  const hasCatalog = catalog !== null && (catalog.all.length > 0 || catalog.exclusive.length > 0);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex-1">
        <Hero />
        <ProductSection hasCatalog={hasCatalog} />

        {hasCatalog ? (
          <div id="katalog" className="scroll-mt-20 py-6 sm:py-10">
            <CatalogSection
              eyebrow="Katalog"
              title="Pilihan Desain"
              subtitle="Semua desain undangan yang tersedia untuk Anda"
              templates={catalog.all}
            />
            <CatalogSection
              eyebrow="Koleksi"
              title="Eksklusif"
              subtitle="Koleksi paling langka — semakin jarang dipakai, semakin eksklusif"
              templates={catalog.exclusive}
              badge="exclusive"
            />
          </div>
        ) : null}

        <PricingSection templates={catalog ? [...catalog.all, ...catalog.exclusive] : []} />
        <HowToOrderSection />
        <ResellerSection />
        <AboutSection />
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  );
}
