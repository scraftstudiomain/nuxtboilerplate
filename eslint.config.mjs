// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default withNuxt(
  // Your custom configs here
  {
    files: ["**/*.{js,ts,vue}"],
    rules: {
      // custom rules here
    },
  },
);
