import "client-only";

import { useSyncExternalStore } from "react";

import { setPreference } from "@/user-preferences/client";

import { type Theme, themeMode, themeVariant } from ".";
import { applyTheme, THEME_SCRIPT_CONFIG } from "./ThemeScript";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

/** Saves the change, then applies it the same way the page load does. */
export const setTheme = ({ mode, variant }: Partial<Theme>) => {
  if (mode) setPreference(themeMode, mode);
  if (variant) setPreference(themeVariant, variant);

  applyTheme(THEME_SCRIPT_CONFIG);
  for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
  const os = matchMedia(DARK_QUERY);
  listeners.add(listener);
  os.addEventListener("change", listener);

  return () => {
    listeners.delete(listener);
    os.removeEventListener("change", listener);
  };
};

const root = () => document.documentElement.dataset;

const activeMode = () =>
  themeMode.parse(root().themeMode) ??
  (matchMedia(DARK_QUERY).matches ? "dark" : "light");

const activeVariant = () => themeVariant.parse(root().themeVariant);

const unknown = () => undefined;

/**
 * The active theme, with the OS's mode while following it. Undefined until
 * hydrated: the static HTML can't know it, each control decides how to show
 * that (the theme buttons stay pending, the switches settle into place).
 */
export const useTheme = () => {
  const mode = useSyncExternalStore(subscribe, activeMode, unknown);
  const variant = useSyncExternalStore(subscribe, activeVariant, unknown);

  return { mode, variant };
};
