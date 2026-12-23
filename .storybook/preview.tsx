import "./storybook.css";
import "@/app/globals.css";
import "@/user-preferences/theme/theme.css";

import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";

import AppProviders from "@/contexts/AppProviders";
import messages from "@/dictionaries-compiled/en.json";
import {
  DEFAULT_THEME_VARIANT,
  THEME_MODES,
  THEME_VARIANTS,
  themeMode,
  themeVariant,
} from "@/user-preferences/theme";

const AUTO = "auto";

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  // the same <html> data attributes ThemeScript sets on the site (theme.css)
  globalTypes: {
    themeMode: {
      description: "Theme mode, auto follows the OS",
      toolbar: {
        title: "Mode",
        icon: "mirror",
        items: [AUTO, ...THEME_MODES],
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
    themeMode: AUTO,
    themeVariant: DEFAULT_THEME_VARIANT,
  },

  decorators: [
    (Story, { globals }) => {
      const root = document.documentElement;
      const mode = themeMode.parse(globals.themeMode);
      if (mode) root.dataset.themeMode = mode;
      else delete root.dataset.themeMode;
      root.dataset.themeVariant =
        themeVariant.parse(globals.themeVariant) ?? DEFAULT_THEME_VARIANT;

      return (
        <AppProviders intl={{ locale: "en", messages }}>
          <Story />
        </AppProviders>
      );
    },
  ],

  parameters: {
    layout: "centered",
    a11y: { test: "error" },
  },
});
