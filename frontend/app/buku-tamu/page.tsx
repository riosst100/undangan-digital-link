import { getServerUser } from "@/lib/api/server-auth";
import { serverFetch } from "@/lib/api/server-fetch";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { GuestbookManager } from "@/components/guestbook/GuestbookManager";
import type { CustomerInvitation } from "@/types/guestbook";

export const metadata = { title: "Buku Tamu — undangan-digital.link" };

export default async function GuestbookPage({ searchParams }: PageProps<"/buku-tamu">) {
  const [user, invitations, params] = await Promise.all([
    getServerUser(),
    serverFetch<CustomerInvitation[]>("/api/customer/invitations"),
    searchParams,
  ]);

  const requested = typeof params.undangan === "string" ? params.undangan : undefined;

  return (
    <CustomerShell title="Buku Tamu" description={user ? `Masuk sebagai ${user.name}` : undefined}>
      <div className="max-w-3xl">
        <GuestbookManager invitations={invitations ?? []} initialInvitationId={requested} />
      </div>
    </CustomerShell>
  );
}
