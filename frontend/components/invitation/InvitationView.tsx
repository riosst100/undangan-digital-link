import { ThemeProvider } from "@/lib/template-engine/theme-provider";
import { RenderSections } from "@/lib/template-engine/render-sections";
import { formatEventDate } from "@/lib/format";
import { InvitationGate } from "./InvitationGate";
import type { PublicInvitation } from "@/types/invitation";

/** A customer's invitation as guests see it: used by the public page and the owner's preview. */
export function InvitationView({ invitation }: { invitation: PublicInvitation }) {
  const cover = { ...invitation.content.cover, eventDate: formatEventDate(invitation.content.cover.eventDate) };
  const content: PublicInvitation["content"] = {
    ...invitation.content,
    cover,
    event: invitation.content.event && {
      events: invitation.content.event.events.map((event) => ({ ...event, isoDate: event.date, date: formatEventDate(event.date) })),
    },
  };

  return (
    <ThemeProvider theme={invitation.theme}>
      <InvitationGate content={cover} variant={invitation.sections.find((section) => section.type === "cover" && section.enabled)?.variant}>
        <RenderSections sections={invitation.sections} getContent={(section) => content[section.type]} />
      </InvitationGate>
    </ThemeProvider>
  );
}
