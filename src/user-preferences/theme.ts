import { oneOf } from "@/user-preferences";

/** What the page renders – and the color schemes the OS can prefer. */
export const THEME_MODES = ["light", "dark"] as const;
export const THEME_VARIANTS = ["plain", "purple"] as const;
/** What the user picks: a mode, or "system" to follow the OS. */
export const THEME_CHOICES = ["system", ...THEME_MODES] as const;

export type ThemeMode = (typeof THEME_MODES)[number];
export type ThemeVariant = (typeof THEME_VARIANTS)[number];
export type ThemeChoice = (typeof THEME_CHOICES)[number];

export const DEFAULT_THEME_CHOICE: ThemeChoice = "system";
export const DEFAULT_THEME_VARIANT: ThemeVariant = "purple";

export const themeMode = oneOf("theme-mode", THEME_CHOICES);
export const themeVariant = oneOf("theme-variant", THEME_VARIANTS);

/**
 * The background colors of globals.css as hex, for what can't read CSS:
 * theme-color tags, the manifest and the OG image. Update both.
 */
export const THEME_COLORS: Record<ThemeMode, Record<ThemeVariant, string>> = {
  light: { plain: "#d4d5d2", purple: "#e4d8da" },
  dark: { plain: "#262725", purple: "#4d40dd" },
};

export const colorSchemeQuery = (scheme: ThemeMode) =>
  `(prefers-color-scheme: ${scheme})`;

/** The theme-color tag's color for an OS color scheme. */
export const themeColor = (
  choice: ThemeChoice,
  variant: ThemeVariant,
  scheme: ThemeMode
) => THEME_COLORS[choice === "system" ? scheme : choice][variant];
