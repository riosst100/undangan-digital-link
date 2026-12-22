import type { CustomerInvitation } from "./guestbook";

export type EventType = "akad" | "resepsi" | "engagement" | "other";

export type InvitationContent = {
  couple: {
    groom_name: string;
    groom_nickname: string | null;
    groom_parents: string | null;
    groom_bio: string | null;
    groom_photo_media_id: string | null;
    groom_photo_url: string | null;
    bride_name: string;
    bride_nickname: string | null;
    bride_parents: string | null;
    bride_bio: string | null;
    bride_photo_media_id: string | null;
    bride_photo_url: string | null;
  } | null;
  events: {
    type: EventType;
    title: string;
    date: string;
    start_time: string | null;
    end_time: string | null;
    venue_name: string | null;
    address: string | null;
    maps_url: string | null;
    description: string | null;
  }[];
  story: { title: string | null; items: { year: string | null; title: string; description: string | null }[] };
  gallery: { media_id: string; caption: string | null; url: string | null }[];
  gifts: {
    bank_name: string;
    account_number: string;
    account_holder: string;
    qris_media_id: string | null;
    qris_url: string | null;
  }[];
  /** Background song; `media_id: null` = none. */
  music: { media_id: string | null; url: string | null; name: string | null };
};

export type InvitationSummary = CustomerInvitation & {
  template: { name: string; slug: string } | null;
  rsvps_count?: number;
  created_at: string;
};

export type EditableInvitation = InvitationSummary & { content: InvitationContent };

export type InvitationRsvp = {
  id: string;
  name: string | null;
  attendance: "attending" | "not_attending" | "maybe";
  guest_count: number;
  message: string | null;
  created_at: string;
};
