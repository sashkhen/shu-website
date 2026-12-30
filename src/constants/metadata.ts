import { DEFAULT_THEME_VARIANT, THEME_COLORS } from "@/user-preferences/theme";

import data from "./data.json";

export const METADATA = {
  title: data.name,
  shortName: data.contact.username,
  description: `${data.position} building web apps people use every day. React and TypeScript since 2016.`,
  authors: [
    {
      name: data.name,
      url: data.contact.website,
    },
  ],
  themeColor: THEME_COLORS.light[DEFAULT_THEME_VARIANT],
  backgroundColor: THEME_COLORS.light[DEFAULT_THEME_VARIANT],
};
