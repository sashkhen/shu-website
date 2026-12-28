import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import Section from "./Section";

const meta = preview.meta({
  title: "Components/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    id: "work",
    number: "03",
    titleId: "section.work",
    shape: "square",
    color: "pink",
    children: "Section content",
  },
});

/** The label names the section for screen readers. `id` is what the nav links to. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("region", { name: "03 — Case study" })
    ).toHaveAttribute("id", "work");
  },
});

/** Each section on the page gets its own shape and color. */
export const Shapes = meta.story({
  render: ({ children }) => (
    <>
      <Section
        id="work"
        number="03"
        titleId="section.work"
        shape="square"
        color="pink"
      >
        {children}
      </Section>
      <Section
        id="about"
        number="04"
        titleId="section.about"
        shape="cross"
        color="purple"
      >
        {children}
      </Section>
      <Section
        id="contact"
        number="05"
        titleId="section.contact"
        shape="circle"
        color="blue"
      >
        {children}
      </Section>
    </>
  ),
});
