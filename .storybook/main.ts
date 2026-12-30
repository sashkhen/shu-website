import { defineMain } from "@storybook/nextjs-vite/node";

export default defineMain({
  stories: ["./*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  storySorts: [
    { order: ["Overview", "Typography", "Icons", "UI", "Components"] },
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  staticDirs: [
    "../public",
    // the logo for the sidebar and the tab (manager.ts, manager-head.html)
    { from: "../src/app/icon.svg", to: "/logo.svg" },
  ],
});
