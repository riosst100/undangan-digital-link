import type { CSSProperties } from "react";
import type { ThemeTokens } from "@/types/template";
import { fontFamily } from "./fonts";

export function themeToCssVars(theme: ThemeTokens): CSSProperties {
  return {
    "--color-primary": theme.colors.primary,
    "--color-secondary": theme.colors.secondary,
    "--color-background": theme.colors.background,
    "--color-surface": theme.colors.surface,
    "--color-text": theme.colors.text,
    "--color-muted": theme.colors.muted,
    "--font-heading": fontFamily(theme.typography.heading),
    "--font-body": fontFamily(theme.typography.body),
    "--radius-card": theme.radius?.card ?? "16px",
    "--radius-button": theme.radius?.button ?? "999px",
    "--shadow-card": theme.shadows?.card ?? "none",
    "--background-image": theme.backgroundImage ?? "none",
  } as CSSProperties;
}

export function ThemeProvider({ theme, children }: { theme: ThemeTokens; children: React.ReactNode }) {
  return (
    <div
      style={themeToCssVars(theme)}
      className="bg-[image:var(--background-image)] bg-[var(--color-background)] text-[var(--color-text)] [font-family:var(--font-body)] [overflow-x:clip]"
    >
      {children}
    </div>
  );
}
