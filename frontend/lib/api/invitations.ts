import { apiFetch } from "./client";
import type { PublicInvitation } from "@/types/invitation";

export async function getPublicInvitation(slug: string, guestToken?: string): Promise<PublicInvitation> {
  const query = guestToken ? `?to=${encodeURIComponent(guestToken)}` : "";
  return apiFetch<PublicInvitation>(`/api/public/invitations/${encodeURIComponent(slug)}${query}`, {
    // Edits and unpublishing must show up right away.
    cache: "no-store",
  });
}

export type RsvpInput = {
  guestToken?: string;
  name?: string;
  attendance: "attending" | "not_attending" | "maybe";
  guestCount: number;
  message?: string;
};

export async function submitRsvp(slug: string, input: RsvpInput): Promise<{ id: string }> {
  return apiFetch<{ id: string }>(`/api/public/invitations/${encodeURIComponent(slug)}/rsvp`, {
    method: "POST",
    body: {
      guest_token: input.guestToken,
      name: input.name,
      attendance: input.attendance,
      guest_count: input.guestCount,
      message: input.message,
    },
  });
}
