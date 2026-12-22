import { serverFetch } from "@/lib/api/server-fetch";
import { STATUS_LABEL } from "@/lib/ui";
import { coupleNames } from "@/lib/couple-names";
import { formatDate } from "@/lib/format";
import type { InvitationSummary } from "@/types/customer-invitation";

type AdminInvitation = InvitationSummary & { customer: { name: string; email: string } | null };

export default async function AdminInvitationsPage() {
  const invitations = await serverFetch<AdminInvitation[]>("/api/admin/invitations");

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Invitations</h1>
      <p className="mt-1 text-sm text-zinc-600">Semua undangan yang dibuat customer.</p>

      {invitations === null ? (
        <p role="alert" className="mt-6 text-sm text-red-700">Undangan gagal dimuat. Muat ulang halaman ini.</p>
      ) : invitations.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500">Belum ada undangan.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-soft">
          <table className="table-cards w-full text-left text-sm">
            <thead className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                {["Undangan", "Customer", "Desain", "RSVP", "Status", "Dibuat"].map((label) => (
                  <th key={label} className="px-4 py-3">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invitations.map((invitation) => (
                <tr key={invitation.id} className="border-b border-zinc-100 last:border-0">
                  <td data-label="Undangan" className="px-4 py-3">
                    <p className="font-medium text-zinc-900">{coupleNames(invitation)}</p>
                    {invitation.status === "published" ? (
                      <a href={`/${invitation.slug}`} target="_blank" rel="noreferrer" className="text-xs text-zinc-600 underline underline-offset-2">/{invitation.slug}</a>
                    ) : (
                      <p className="text-xs text-zinc-500">/{invitation.slug}</p>
                    )}
                  </td>
                  <td data-label="Customer" className="px-4 py-3 text-zinc-700">
                    <p>{invitation.customer?.name ?? "—"}</p>
                    <p className="text-xs text-zinc-500">{invitation.customer?.email}</p>
                  </td>
                  <td data-label="Desain" className="px-4 py-3 text-zinc-700">{invitation.template?.name ?? "—"}</td>
                  <td data-label="RSVP" className="px-4 py-3 text-zinc-700">{invitation.rsvps_count ?? 0}</td>
                  <td data-label="Status" className="px-4 py-3 text-zinc-700">{STATUS_LABEL[invitation.status]}</td>
                  <td data-label="Dibuat" className="px-4 py-3 text-zinc-700">{formatDate(invitation.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
