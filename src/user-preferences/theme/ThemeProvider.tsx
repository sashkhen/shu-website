"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type PropsWithChildren,
} from "react";

import { deletePreference, setPreference } from "@/user-preferences/client";

import {
  THEME_COLORS,
  THEME_MODES,
  type ThemeChoice,
  type ThemeMode,
  type ThemeVariant,
  themeMode as themeModePreference,
  themeVariant as themeVariantPreference,
} from ".";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DARK_QUERY = "(prefers-color-scheme: dark)";

type ThemeContextValue = {
  choice: ThemeChoice;
  /** Resolved mode — `undefined` on the server when following the OS. */
  mode: ThemeMode | undefined;
  variant: ThemeVariant;
  setTheme: (update: { choice?: ThemeChoice; variant?: ThemeVariant }) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Sets data attributes on `<html>` and updates theme-color meta tags. */
const applyToDOM = (mode: ThemeMode | undefined, variant: ThemeVariant) => {
  const root = document.documentElement.dataset;
  if (mode) root.themeMode = mode;
  else delete root.themeMode;
  root.themeVariant = variant;

  for (const scheme of THEME_MODES) {
    const media = `(prefers-color-scheme: ${scheme})`;
    let meta = document.querySelector<HTMLMetaElement>(
      `meta[name="theme-color"][media="${media}"]`,
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.media = media;
      document.head.append(meta);
    }
    meta.content = THEME_COLORS[mode ?? scheme][variant];
  }
};

const withoutTransitions = (fn: () => void) => {
  const style = document.createElement("style");
  style.textContent =
    "*,*::before,*::after{transition-property:transform,opacity!important}";
  document.head.append(style);
  fn();
  getComputedStyle(document.body).getPropertyValue("color");
  requestAnimationFrame(() => style.remove());
};

const resolveSystemMode = (): ThemeMode =>
  matchMedia(DARK_QUERY).matches ? "dark" : "light";

export const ThemeProvider: React.FC<
  PropsWithChildren<{
    initialChoice: ThemeChoice;
    initialVariant: ThemeVariant;
  }>
> = ({ initialChoice, initialVariant, children }) => {
  const [state, setState] = useState(() => ({
    choice: initialChoice,
    mode: (initialChoice === "system" ? undefined : initialChoice) as
      | ThemeMode
      | undefined,
    variant: initialVariant,
  }));

  // Resolve "system" mode on the client before paint
  useSafeLayoutEffect(() => {
    if (state.choice === "system") {
      setState((s) => ({ ...s, mode: resolveSystemMode() }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track OS preference changes when following system
  useEffect(() => {
    if (state.choice !== "system") return;
    const mq = matchMedia(DARK_QUERY);
    const handler = () =>
      setState((s) => ({ ...s, mode: mq.matches ? "dark" : "light" }));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [state.choice]);

  const setTheme = useCallback(
    ({ choice, variant }: { choice?: ThemeChoice; variant?: ThemeVariant }) => {
      setState((prev) => {
        const newChoice = choice ?? prev.choice;
        const newVariant = variant ?? prev.variant;
        const newMode =
          newChoice === "system" ? resolveSystemMode() : newChoice;

        withoutTransitions(() =>
          applyToDOM(
            newChoice === "system" ? undefined : newMode,
            newVariant,
          ),
        );

        if (choice === "system") deletePreference(themeModePreference);
        else if (choice) setPreference(themeModePreference, choice);
        if (variant) setPreference(themeVariantPreference, variant);

        return { choice: newChoice, mode: newMode, variant: newVariant };
      });
    },
    [],
  );

  return (
    <ThemeContext value={{ ...state, setTheme }}>{children}</ThemeContext>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme requires ThemeProvider");
  return ctx;
};
