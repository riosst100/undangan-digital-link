import type { CustomerInvitation } from "@/types/guestbook";

export function coupleNames(invitation: Pick<CustomerInvitation, "couple" | "slug">): string {
  const groom = invitation.couple?.groom_nickname || invitation.couple?.groom_name;
  const bride = invitation.couple?.bride_nickname || invitation.couple?.bride_name;
  return groom && bride ? `${groom} & ${bride}` : groom || bride || invitation.slug;
}
