/** Shared class strings for the site (marketing, auth, dashboard). Full strings so Tailwind sees them. */
const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

export const PRIMARY = `${BUTTON} bg-brand text-white shadow-[0_8px_20px_-8px_rgb(115_64_217/0.7)] hover:bg-brand-deep hover:shadow-[0_10px_24px_-8px_rgb(90_43_191/0.75)]`;
export const SECONDARY = `${BUTTON} border border-line bg-white text-ink shadow-[0_1px_2px_rgb(29_21_48/0.05)] hover:border-brand/40 hover:bg-mist`;
export const GHOST = `${BUTTON} px-3 text-ink-soft hover:bg-mist hover:text-ink`;
export const DANGER = `${BUTTON} px-3 text-red-700 hover:bg-red-50`;
export const LINK = "inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand underline-offset-4 hover:text-brand-deep hover:underline";

export const INPUT =
  "min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2 text-[15px] text-ink shadow-[0_1px_2px_rgb(29_21_48/0.04)] transition placeholder:text-pebble focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 focus-visible:outline-none disabled:bg-mist";
export const LABEL = "block text-sm font-medium text-ink";
export const CARD = "rounded-2xl border border-line/80 bg-white p-5 shadow-soft sm:p-6";
export const EYEBROW = "text-xs font-semibold uppercase tracking-[0.16em] text-brand";
export const H1 = "text-2xl font-bold tracking-tight text-ink sm:text-3xl";
export const H2 = "text-lg font-semibold tracking-tight text-ink";

export const STATUS_LABEL = {
  draft: "Draf",
  published: "Dipublikasikan",
  unpublished: "Tidak dipublikasikan",
} as const;

export const STATUS_BADGE = {
  draft: "bg-mist text-ink-soft ring-line",
  published: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  unpublished: "bg-amber-50 text-amber-800 ring-amber-200",
} as const;
