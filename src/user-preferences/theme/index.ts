import { oneOf } from "@/user-preferences";

export const THEME_MODES = ["light", "dark"] as const;
export const THEME_VARIANTS = ["plain", "purple"] as const;
export const THEME_CHOICES = ["system", ...THEME_MODES] as const;

export type ThemeMode = (typeof THEME_MODES)[number];
export type ThemeVariant = (typeof THEME_VARIANTS)[number];
export type ThemeChoice = (typeof THEME_CHOICES)[number];

/** No mode = follow the OS, which CSS resolves on its own (see theme.css). */
export type Theme = { mode?: ThemeMode; variant: ThemeVariant };

export const DEFAULT_THEME_VARIANT: ThemeVariant = "purple";

/**
 * One name per preference, used as the cookie name and the data attribute:
 * `<html data-theme-mode>`.
 */
export const themeMode = oneOf("theme-mode", THEME_MODES);
export const themeVariant = oneOf("theme-variant", THEME_VARIANTS);

/**
 * The background colors of globals.css as hex, for what can't read CSS:
 * theme-color tags, the manifest and the OG image. Update both.
 */
export const THEME_COLORS: Record<ThemeMode, Record<ThemeVariant, string>> = {
  light: { plain: "#d4d5d2", purple: "#e4d8da" },
  dark: { plain: "#262725", purple: "#4d40dd" },
};
