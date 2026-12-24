import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

import data from "../src/constants/data.json";

const NAME = `${data.contact.shortname} website`;

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: `<span style="display: inline-flex; align-items: center; gap: 8px;"><img src="logo.svg" alt="" width="24" height="24" />${NAME}</span>`,
    brandUrl: data.contact.website,
    brandTarget: "_blank",
  }),
});
