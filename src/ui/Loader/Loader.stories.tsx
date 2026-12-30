import preview from "#.storybook/preview";

import Loader from "./Loader";

const meta = preview.meta({
  title: "UI/Loader",
  component: Loader,
  tags: ["autodocs"],
});

/** The shapes grow one after another. With reduced motion they fade instead. */
export const Default = meta.story();
