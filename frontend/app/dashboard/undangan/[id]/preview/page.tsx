import Link from "next/link";
import { notFound } from "next/navigation";
import { serverFetch } from "@/lib/api/server-fetch";
import { InvitationView } from "@/components/invitation/InvitationView";
import type { PublicInvitation } from "@/types/invitation";

export const metadata = { title: "Pratinjau Undangan — undangan-digital.link" };

export default async function PreviewInvitationPage({ params }: PageProps<"/dashboard/undangan/[id]/preview">) {
  const { id } = await params;
  const invitation = await serverFetch<PublicInvitation>(`/api/customer/invitations/${encodeURIComponent(id)}/preview`);
  if (!invitation) notFound();

  return (
    <div className="relative">
      <div className="sticky top-0 z-50 flex items-center justify-between gap-3 bg-ink px-4 pt-[env(safe-area-inset-top)] text-xs text-white">
        <span className="min-w-0 truncate">Pratinjau data yang sudah disimpan</span>
        <Link href={`/dashboard/undangan/${id}`} className="inline-flex min-h-11 shrink-0 items-center underline underline-offset-2">
          ← Edit
        </Link>
      </div>
      <InvitationView invitation={invitation} />
    </div>
  );
}
