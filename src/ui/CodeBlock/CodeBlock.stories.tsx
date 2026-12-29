import preview from "#.storybook/preview";

import CodeBlock from "./CodeBlock";

const meta = preview.meta({
  title: "UI/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    lang: "css",
    children: `/* follows the OS until the user picks a theme */
:root {
  color-scheme: light dark;
  --surface-page: light-dark(#f3ede1, #1a1713);
}`,
  },
});

/** The block is dark in both light and dark mode. */
export const Css = meta.story({});

export const Html = meta.story({
  args: { lang: "html", children: `<html lang="en" data-theme-mode="dark">` },
});

export const Tsx = meta.story({
  args: {
    lang: "tsx",
    children: `// the server reads the cookie, so the first render is right
export default async function RootLayout({ children }: PropsWithChildren) {
  const choice = await getPreference(themeMode);

  return (
    <html lang="en" data-theme-mode={choice}>
      <body>{children}</body>
    </html>
  );
}`,
  },
});

/** Without a \`lang\` the code has one color. */
export const PlainText = meta.story({
  args: { lang: undefined, children: "pnpm sb:dev" },
});
