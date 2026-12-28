import preview from "#.storybook/preview";

import TemplateName from "./TemplateName";

const meta = preview.meta({
  title: "UI/TemplateName",
  component: TemplateName,
  tags: ["autodocs"],
});

export const Default = meta.story({});
