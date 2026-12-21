import { notFound } from "next/navigation";
import { serverFetch } from "@/lib/api/server-fetch";
import { CustomerShell } from "@/components/customer/CustomerShell";
import { CARD } from "@/components/customer/ui";
import { formatDate } from "@/lib/format";
import type { InvitationRsvp } from "@/types/customer-invitation";

export const metadata = { title: "RSVP — undangan-digital.link" };

const ATTENDANCE = { attending: "Hadir", not_attending: "Tidak hadir", maybe: "Belum pasti" } as const;

export default async function InvitationRsvpPage({ params }: PageProps<"/dashboard/undangan/[id]/rsvp">) {
  const { id } = await params;
  const rsvps = await serverFetch<InvitationRsvp[]>(`/api/customer/invitations/${encodeURIComponent(id)}/rsvps`);
  if (!rsvps) notFound();

  const count = (attendance: InvitationRsvp["attendance"]) => rsvps.filter((rsvp) => rsvp.attendance === attendance);
  const guests = count("attending").reduce((sum, rsvp) => sum + rsvp.guest_count, 0);

  return (
    <CustomerShell title="RSVP & Ucapan" back={{ href: `/dashboard/undangan/${id}`, label: "Edit undangan" }}>
      <p className="text-sm text-stone">
        {count("attending").length} hadir ({guests} orang), {count("maybe").length} belum pasti, {count("not_attending").length} tidak hadir.
      </p>
      {rsvps.length === 0 ? (
        <p className={`${CARD} mt-4 text-sm text-stone`}>Belum ada tamu yang mengisi RSVP.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rsvps.map((rsvp) => (
            <li key={rsvp.id} className={CARD}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-ink [overflow-wrap:anywhere]">{rsvp.name ?? "Tamu tanpa nama"}</p>
                <p className="text-sm text-stone">
                  {ATTENDANCE[rsvp.attendance]}
                  {rsvp.attendance !== "not_attending" ? `, ${rsvp.guest_count} orang` : ""} · {formatDate(rsvp.created_at)}
                </p>
              </div>
              {rsvp.message ? <p className="mt-2 whitespace-pre-line text-sm text-ink-soft [overflow-wrap:anywhere]">{rsvp.message}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </CustomerShell>
  );
}
