import Link from "next/link";
import { getServerUser } from "@/lib/api/server-auth";
import { serverFetch } from "@/lib/api/server-fetch";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { CARD, PRIMARY, SECONDARY, STATUS_LABEL } from "@/components/customer/ui";
import { coupleNames } from "@/lib/couple-names";
import type { InvitationSummary } from "@/types/customer-invitation";

export const metadata = { title: "Undangan Saya — undangan-digital.link" };

export default async function DashboardPage() {
  const [user, invitations] = await Promise.all([
    getServerUser(),
    serverFetch<InvitationSummary[]>("/api/customer/invitations"),
  ]);

  return (
    <CustomerShell
      title="Undangan Saya"
      description={user ? `Masuk sebagai ${user.name}` : undefined}
      actions={
        <>
          <Link href="/buku-tamu" className={SECONDARY}>Buku Tamu</Link>
          <Link href="/dashboard/baru" className={PRIMARY}>Buat Undangan</Link>
        </>
      }
    >
      {invitations === null ? (
        <p role="alert" className={`${CARD} text-sm text-red-700`}>Undangan gagal dimuat. Muat ulang halaman ini.</p>
      ) : invitations.length === 0 ? (
        <div className={`${CARD} text-center`}>
          <p className="text-stone">Anda belum memiliki undangan.</p>
          <Link href="/dashboard/baru" className={`${PRIMARY} mt-4`}>Buat undangan pertama</Link>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {invitations.map((invitation) => (
            <li key={invitation.id} className={`${CARD} flex flex-col gap-3`}>
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                    invitation.status === "published" ? "bg-green-100 text-green-800" : "bg-sand text-ink-soft"
                  }`}
                >
                  {STATUS_LABEL[invitation.status]}
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-medium text-ink [overflow-wrap:anywhere]">
                  {coupleNames(invitation)}
                </h2>
                <p className="text-sm text-stone [overflow-wrap:anywhere]">
                  /{invitation.slug}
                  {invitation.template ? ` · ${invitation.template.name}` : ""}
                </p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                <Link href={`/dashboard/undangan/${invitation.id}`} className={PRIMARY}>Edit</Link>
                <Link href={`/dashboard/undangan/${invitation.id}/rsvp`} className={SECONDARY}>
                  RSVP ({invitation.rsvps_count ?? 0})
                </Link>
                {invitation.status === "published" ? (
                  <a href={`/${invitation.slug}`} target="_blank" rel="noreferrer" className={SECONDARY}>Buka</a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </CustomerShell>
  );
}
