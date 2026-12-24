"use client";

import {
  createContext,
  type PropsWithChildren,
  useContext,
  useLayoutEffect,
  useState,
} from "react";

import { setPreference } from "@/user-preferences/client";

import {
  colorSchemeQuery,
  THEME_MODES,
  type ThemeChoice,
  type ThemeMode,
  type ThemeVariant,
  themeColor,
  themeMode as themeModePreference,
  themeVariant as themeVariantPreference,
} from "@/user-preferences/theme";

type ThemeContextValue = {
  choice: ThemeChoice;
  /** Resolved mode — `undefined` on the server when following the OS. */
  mode: ThemeMode | undefined;
  variant: ThemeVariant;
  setChoice: (choice: ThemeChoice) => void;
  setVariant: (variant: ThemeVariant) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Sets data attributes on `<html>` and updates theme-color meta tags. */
const applyToDOM = (choice: ThemeChoice, variant: ThemeVariant) => {
  const root = document.documentElement.dataset;
  if (choice === "system") delete root.themeMode;
  else root.themeMode = choice;
  root.themeVariant = variant;

  for (const scheme of THEME_MODES) {
    const meta = document.querySelector<HTMLMetaElement>(
      `meta[name="theme-color"][media="${colorSchemeQuery(scheme)}"]`
    );
    if (meta) meta.content = themeColor(choice, variant, scheme);
  }
};

const withoutTransitions = (fn: () => void) => {
  const style = document.createElement("style");
  style.textContent =
    "*,*::before,*::after{transition-property:transform,opacity!important}";
  document.head.append(style);
  fn();
  // apply the new styles while transitions are off
  // (a click does it on its own, a keypress doesn't)
  getComputedStyle(document.body).getPropertyValue("color");
  requestAnimationFrame(() => style.remove());
};

export const ThemeProvider: React.FC<
  PropsWithChildren<{
    initialChoice: ThemeChoice;
    initialVariant: ThemeVariant;
  }>
> = ({ initialChoice, initialVariant, children }) => {
  const [choice, setChoiceState] = useState(initialChoice);
  const [variant, setVariantState] = useState(initialVariant);
  const [systemMode, setSystemMode] = useState<ThemeMode>();

  // the OS's mode is only known on the client: read it before paint, then follow it
  useLayoutEffect(() => {
    const query = matchMedia(colorSchemeQuery("dark"));
    const sync = () => setSystemMode(query.matches ? "dark" : "light");
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const setChoice = (next: ThemeChoice) => {
    withoutTransitions(() => applyToDOM(next, variant));
    setChoiceState(next);
    setPreference(themeModePreference, next);
  };

  const setVariant = (next: ThemeVariant) => {
    withoutTransitions(() => applyToDOM(choice, next));
    setVariantState(next);
    setPreference(themeVariantPreference, next);
  };

  const mode = choice === "system" ? systemMode : choice;

  return (
    <ThemeContext value={{ choice, mode, variant, setChoice, setVariant }}>
      {children}
    </ThemeContext>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme requires ThemeProvider");
  return ctx;
};
