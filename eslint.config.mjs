import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended
});

const eslintConfig = [
  js.configs.recommended,
  ...compat.extends(
    "next",
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended"
  ),
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        browser: true,
        es2021: true,
        node: true,
        jest: true
      }
    },
    rules: {}
  },
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      ".pnpm-store/**",
      ".storybook/**",
      "storybook-static/**",
      "cache/**",
      "public/**",
      "coverage/**",
      "commitlint.config.mjs",
      "**/*.d.ts",
      "**/.swc/**"
    ]
  }
];

export default eslintConfig;
