// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import importPlugin from "eslint-plugin-import";

export default [{
  ignores: [
    "dist/**",
    "node_modules/**",
    "*.config.ts",
    "*.config.js",
    "tsup.config.ts",
  ],
}, js.configs.recommended, ...tseslint.configs.recommended, {

  files: ["**/*.ts", "**/*.tsx"],

  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      project: "./tsconfig.json",
      sourceType: "module",
      ecmaVersion: "latest",
    },
  },

  plugins: {
    react,
    "react-hooks": reactHooks,
    import: importPlugin,
  },

  settings: {
    react: {
      version: "detect",
    },
  },

  rules: {
    /* ------------------
     * TypeScript
     * ------------------ */
    "@typescript-eslint/consistent-type-imports": [
      "error",
      { prefer: "type-imports" },
    ],
    "@typescript-eslint/no-unused-vars": [
      "error",
      { argsIgnorePattern: "^_" },
    ],
    "@typescript-eslint/no-explicit-any": "error",

    /* ------------------
     * React
     * ------------------ */
    "react/react-in-jsx-scope": "off", // React 17+
    "react/jsx-uses-react": "off",

    /* ------------------
     * Hooks
     * ------------------ */
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "error",

    /* ------------------
     * Imports
     * ------------------ */
    "import/no-duplicates": "error",
    "import/order": [
      "error",
      {
        groups: [
          "builtin",
          "external",
          "internal",
          "parent",
          "sibling",
          "index",
          "type",
        ],
        "newlines-between": "always",
        alphabetize: { order: "asc", caseInsensitive: true },
      },
    ],

    /* ------------------
     * General
     * ------------------ */
    "no-console": "warn",
    "no-debugger": "error",
  },
}, ...storybook.configs["flat/recommended"]];
