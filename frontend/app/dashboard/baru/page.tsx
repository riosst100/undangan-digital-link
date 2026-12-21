import { getTemplateCatalog } from "@/lib/api/catalog";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { CreateInvitationForm } from "@/components/customer/CreateInvitationForm";
import type { CatalogTemplate } from "@/types/catalog";

export const metadata = { title: "Buat Undangan — undangan-digital.link" };

export default async function NewInvitationPage({ searchParams }: PageProps<"/dashboard/baru">) {
  const { desain } = await searchParams;
  let templates: CatalogTemplate[] = [];
  try {
    templates = (await getTemplateCatalog()).all;
  } catch {
    // The form shows the empty state.
  }

  return (
    <CustomerShell title="Buat Undangan" description="Data lain bisa dilengkapi setelah ini." back={{ href: "/dashboard", label: "Undangan Saya" }}>
      <CreateInvitationForm templates={templates} initialTemplate={typeof desain === "string" ? desain : undefined} />
    </CustomerShell>
  );
}
