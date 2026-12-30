import preview from "#.storybook/preview";

import Footer from "./Footer";

const meta = preview.meta({
  title: "Components/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
