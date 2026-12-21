export function formatIdr(amount: number): string {
  if (amount === 0) return "Gratis";

  return formatIdrAmount(amount);
}

/** Like formatIdr, but always renders the currency amount — never "Gratis"
 * for zero. Use for totals/sums (e.g. sales) where zero means "none yet",
 * not "free". */
export function formatIdrAmount(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(isoDate));
}

/** "2026-12-12" → "Sabtu, 12 Desember 2026". Anything else (e.g. demo text) is returned unchanged. */
export function formatEventDate(value: string | null | undefined): string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value ?? "";
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
