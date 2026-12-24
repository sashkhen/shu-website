import "./storybook.css";
import "@/app/globals.css";

import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";

import AppProviders from "@/contexts/AppProviders";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import messages from "@/dictionaries-compiled/en.json";
import {
  DEFAULT_THEME_CHOICE,
  DEFAULT_THEME_VARIANT,
  THEME_CHOICES,
  THEME_VARIANTS,
  themeMode,
  themeVariant,
} from "@/user-preferences/theme";

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  globalTypes: {
    themeMode: {
      description: "Theme mode, system follows the OS",
      toolbar: {
        title: "Mode",
        icon: "mirror",
        items: [...THEME_CHOICES],
        dynamicTitle: true,
      },
    },
    themeVariant: {
      description: "Theme variant",
      toolbar: {
        title: "Variant",
        icon: "paintbrush",
        items: [...THEME_VARIANTS],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    themeMode: DEFAULT_THEME_CHOICE,
    themeVariant: DEFAULT_THEME_VARIANT,
  },

  decorators: [
    (Story, { globals }) => {
      const choice = themeMode.parse(globals.themeMode) ?? DEFAULT_THEME_CHOICE;
      const variant =
        themeVariant.parse(globals.themeVariant) ?? DEFAULT_THEME_VARIANT;

      // what the root layout renders on the site, remounted on toolbar changes
      const root = document.documentElement.dataset;
      if (choice === "system") delete root.themeMode;
      else root.themeMode = choice;
      root.themeVariant = variant;

      return (
        <ThemeProvider
          key={`${choice}-${variant}`}
          initialChoice={choice}
          initialVariant={variant}
        >
          <AppProviders intl={{ locale: "en", messages }}>
            <Story />
          </AppProviders>
        </ThemeProvider>
      );
    },
  ],

  parameters: {
    layout: "centered",
    a11y: { test: "error" },
  },
});
