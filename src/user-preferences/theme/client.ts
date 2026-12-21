import "client-only";

import { useSyncExternalStore } from "react";

import { setPreference } from "@/user-preferences/client";

import { DEFAULT_THEME_VARIANT, type Theme, themeMode, themeVariant } from ".";
import { applyTheme, THEME_SCRIPT_CONFIG } from "./ThemeScript";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

const withoutTransitions = (change: () => void) => {
  const style = document.createElement("style");
  style.textContent =
    "*,*::before,*::after{transition-property:transform,opacity!important}";
  document.head.append(style);

  change();

  // apply the new styles while transitions are still off
  getComputedStyle(document.body).getPropertyValue("color");
  requestAnimationFrame(() => style.remove());
};

/** Applies the change on top of the active theme, then saves it. */
export const setTheme = ({ mode, variant }: Partial<Theme>) => {
  withoutTransitions(() =>
    applyTheme(THEME_SCRIPT_CONFIG, {
      mode: mode ?? themeMode.parse(root().themeMode),
      variant: variant ?? activeVariant() ?? DEFAULT_THEME_VARIANT,
    })
  );
  for (const listener of listeners) listener();

  if (mode) setPreference(themeMode, mode);
  if (variant) setPreference(themeVariant, variant);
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
