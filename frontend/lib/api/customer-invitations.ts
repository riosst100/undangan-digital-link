import { apiFetch } from "./client";
import type { EditableInvitation, InvitationContent, InvitationSummary } from "@/types/customer-invitation";

const BASE = "/api/customer/invitations";
const path = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export function createInvitation(input: {
  slug: string;
  templateSlug: string;
  groomName: string;
  brideName: string;
}): Promise<InvitationSummary> {
  return apiFetch<InvitationSummary>(BASE, {
    method: "POST",
    body: {
      slug: input.slug,
      template_slug: input.templateSlug,
      groom_name: input.groomName,
      bride_name: input.brideName,
    },
  });
}

export function saveInvitationContent(id: string, content: InvitationContent): Promise<EditableInvitation> {
  const { music, ...rest } = content;
  return apiFetch<EditableInvitation>(`${path(id)}/content`, { method: "PUT", body: { ...rest, music_media_id: music.media_id } });
}

export function updateInvitationSlug(id: string, slug: string): Promise<InvitationSummary> {
  return apiFetch<InvitationSummary>(path(id), { method: "PATCH", body: { slug } });
}

export function setInvitationPublished(id: string, published: boolean): Promise<InvitationSummary> {
  return apiFetch<InvitationSummary>(`${path(id)}/${published ? "publish" : "unpublish"}`, { method: "POST" });
}

export async function deleteInvitation(id: string): Promise<void> {
  await apiFetch<null>(path(id), { method: "DELETE" });
}

const MAX_EDGE = 1600;

/** Phone photos are often over the upload limit: scale them down in the browser first. */
async function shrinkPhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob ?? file), "image/jpeg", 0.85));
}

export async function uploadPhoto(file: File): Promise<{ id: string; url: string }> {
  let photo: Blob;
  try {
    photo = await shrinkPhoto(file);
  } catch {
    throw new Error("Format foto ini tidak didukung. Gunakan JPG, PNG, atau WebP.");
  }
  const body = new FormData();
  body.append("image", photo, photo === file ? file.name : "foto.jpg");
  return apiFetch<{ id: string; url: string }>("/api/customer/media", { method: "POST", body });
}

export const MAX_SONG_MB = 10;

export async function uploadSong(file: File): Promise<{ id: string; url: string }> {
  if (file.size > MAX_SONG_MB * 1024 * 1024) throw new Error(`Ukuran lagu maksimal ${MAX_SONG_MB} MB.`);
  const body = new FormData();
  body.append("audio", file, file.name);
  return apiFetch<{ id: string; url: string }>("/api/customer/media", { method: "POST", body });
}
