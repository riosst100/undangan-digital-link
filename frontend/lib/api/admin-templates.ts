import { apiFetch } from "./client";
import type { AdminTemplate, CreateTemplateInput, CreateTemplateThemeInput, UpdateTemplateInput } from "@/types/admin-template";

export async function getAdminTemplates(): Promise<AdminTemplate[]> {
  return apiFetch<AdminTemplate[]>("/api/admin/templates", { cache: "no-store" });
}

export async function createTemplate(input: CreateTemplateInput): Promise<AdminTemplate> {
  return apiFetch<AdminTemplate>("/api/admin/templates", { method: "POST", body: input });
}

export async function deleteTemplate(id: string): Promise<void> {
  await apiFetch<null>(`/api/admin/templates/${id}`, { method: "DELETE" });
}

export async function updateTemplate(id: string, input: UpdateTemplateInput): Promise<AdminTemplate> {
  return apiFetch<AdminTemplate>(`/api/admin/templates/${id}`, { method: "PATCH", body: input });
}

export async function uploadTemplateImages(id: string, files: File[]): Promise<AdminTemplate> {
  const body = new FormData();
  files.forEach((file) => body.append("images[]", file));
  return apiFetch<AdminTemplate>(`/api/admin/templates/${id}/images`, { method: "POST", body });
}

export async function deleteTemplateImage(id: string, path: string): Promise<AdminTemplate> {
  return apiFetch<AdminTemplate>(`/api/admin/templates/${id}/images`, { method: "DELETE", body: { path } });
}

export type SaveDesignInput = {
  sections: { type: string; variant: string; enabled: boolean; settings?: Record<string, string | number | boolean> }[];
  theme: CreateTemplateThemeInput & {
    radius?: { card?: string; button?: string };
    /** null removes the gradient. */
    backgroundImage?: string | null;
  };
};

export async function saveTemplateDesign(id: string, input: SaveDesignInput): Promise<AdminTemplate> {
  return apiFetch<AdminTemplate>(`/api/admin/templates/${id}/design`, { method: "PUT", body: input });
}

/** Uploads an image used inside the design (section background, column image) and returns its public URL. */
export async function uploadTemplateAsset(id: string, file: File): Promise<string> {
  const body = new FormData();
  body.append("image", file);
  const result = await apiFetch<{ url: string }>(`/api/admin/templates/${id}/assets`, { method: "POST", body });
  return result.url;
}

/** Copies a template's saved design and theme under a new name/slug. The copy starts inactive. */
export async function duplicateTemplate(id: string, input: { name: string; slug: string }): Promise<AdminTemplate> {
  return apiFetch<AdminTemplate>(`/api/admin/templates/${id}/duplicate`, { method: "POST", body: input });
}
