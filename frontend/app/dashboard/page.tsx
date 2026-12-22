import Link from "next/link";
import { getServerUser } from "@/lib/api/server-auth";
import { serverFetch } from "@/lib/api/server-fetch";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { CARD, PRIMARY, SECONDARY, STATUS_BADGE, STATUS_LABEL } from "@/lib/ui";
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
        <div className={`${CARD} flex flex-col items-center gap-2 py-12 text-center`}>
          <p className="text-lg font-semibold text-ink">Belum ada undangan</p>
          <p className="text-stone">Pilih desain, isi nama mempelai, dan undangan Anda siap dilengkapi.</p>
          <Link href="/dashboard/baru" className={`${PRIMARY} mt-4`}>Buat undangan pertama</Link>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {invitations.map((invitation) => (
            <li key={invitation.id} className="flex flex-col overflow-hidden rounded-3xl border border-line/80 bg-white shadow-soft transition hover:shadow-lift">
              <div className="relative flex h-24 items-end bg-gradient-to-br from-brand-soft via-white to-[#f7e6f1] px-5 pb-3">
                <span className={`absolute right-4 top-4 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${STATUS_BADGE[invitation.status]}`}>
                  {STATUS_LABEL[invitation.status]}
                </span>
                <span aria-hidden className="text-3xl font-extrabold tracking-tight text-brand/25">
                  {coupleNames(invitation).split(" & ").map((name) => name.charAt(0).toUpperCase()).join(" & ")}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-ink [overflow-wrap:anywhere]">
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
              </div>
            </li>
          ))}
        </ul>
      )}
    </CustomerShell>
  );
}
