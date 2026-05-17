import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

/** Subpath when deployed with the app on Netlify (e.g. /storybook/). */
const STORYBOOK_BASE = process.env.STORYBOOK_BASE ?? "/storybook/";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    return mergeConfig(config, { base: STORYBOOK_BASE });
  },
};

export default config;
