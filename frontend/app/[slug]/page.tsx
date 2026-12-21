import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicInvitation } from "@/lib/api/invitations";
import { InvitationView } from "@/components/invitation/InvitationView";
import { ApiError } from "@/lib/api/client";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
};

async function loadInvitation(slug: string, to?: string) {
  try {
    return await getPublicInvitation(slug, to);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await loadInvitation(slug);
  if (!invitation) return {};

  return {
    title: invitation.seo.title,
    description: invitation.seo.description,
    openGraph: {
      title: invitation.seo.title,
      description: invitation.seo.description,
      images: invitation.seo.ogImageUrl ? [invitation.seo.ogImageUrl] : undefined,
      url: `${process.env.NEXT_PUBLIC_APP_URL ?? "https://catalog.undangan-digital.link"}/${invitation.slug}`,
    },
  };
}

export default async function InvitationPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { to } = await searchParams;
  const invitation = await loadInvitation(slug, to);

  if (!invitation || invitation.status !== "published") notFound();

  return <InvitationView invitation={invitation} />;
}
