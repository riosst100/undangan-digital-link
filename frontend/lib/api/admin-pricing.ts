import { apiFetch } from "./client";

/** One price per tier (null = not set: templates keep their own prices). "premium" is the `exclusive` tier. */
export type TierPrices = { standard: number | null; premium: number | null };

export const TIER_LABEL: Record<"standard" | "exclusive", string> = { standard: "Standard", exclusive: "Premium" };

export function tierPrice(prices: TierPrices, tier: "standard" | "exclusive"): number | null {
  return tier === "standard" ? prices.standard : prices.premium;
}

export function updateTierPrices(prices: TierPrices): Promise<TierPrices> {
  return apiFetch<TierPrices>("/api/admin/pricing", { method: "PUT", body: prices });
}
