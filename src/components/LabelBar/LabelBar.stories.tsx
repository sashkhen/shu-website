import preview from "#.storybook/preview";

import LabelBar from "./LabelBar";

const meta = preview.meta({
  title: "Components/LabelBar",
  component: LabelBar,
  tags: ["autodocs"],
  args: { children: "Front-end dev", style: { fontSize: "4rem" } },
});

/** Takes the font size of the text around it. */
export const Default = meta.story({});

/** `--bar-start` and `--bar-end` move the ends of the bar, also from a parent. */
export const Custom = meta.story({
  args: {
    style: {
      fontSize: "2rem",
      "--bar-start": "4.5rem",
      "--bar-end": "3rem",
    } as React.CSSProperties,
  },
});
