export const INPUT = "min-h-11 w-full rounded-lg border border-beige bg-white px-3 py-2 text-sm text-ink";
export const CARD = "rounded-2xl bg-white p-4 shadow-sm sm:p-6";
export const PRIMARY =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-gold-deep px-5 text-sm font-medium text-white transition-colors hover:bg-ink disabled:opacity-60";
export const SECONDARY =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-ink/15 bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-black/5 disabled:opacity-60";
export const DANGER =
  "inline-flex min-h-11 items-center justify-center rounded-full px-3 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60";

export const STATUS_LABEL = {
  draft: "Draf",
  published: "Dipublikasikan",
  unpublished: "Tidak dipublikasikan",
} as const;
