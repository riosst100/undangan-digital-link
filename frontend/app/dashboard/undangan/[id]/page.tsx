import { notFound } from "next/navigation";
import { serverFetch } from "@/lib/api/server-fetch";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { InvitationEditor } from "@/components/customer/InvitationEditor";
import { coupleNames } from "@/lib/couple-names";
import type { EditableInvitation } from "@/types/customer-invitation";

export const metadata = { title: "Edit Undangan — undangan-digital.link" };

export default async function EditInvitationPage({ params }: PageProps<"/dashboard/undangan/[id]">) {
  const { id } = await params;
  const invitation = await serverFetch<EditableInvitation>(`/api/customer/invitations/${encodeURIComponent(id)}`);
  if (!invitation) notFound();

  return (
    <CustomerShell title={coupleNames(invitation)} description={invitation.template?.name} back={{ href: "/dashboard", label: "Undangan Saya" }}>
      <InvitationEditor invitation={invitation} />
    </CustomerShell>
  );
}
