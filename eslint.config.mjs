import nextPlugin from "@next/eslint-plugin-next";
import tsParser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const files = ["**/*.{js,jsx,mjs,ts,tsx}"];

export default [
  {
    ignores: [".next/**", "out/**", "node_modules/**"],
  },
  {
    files,
    languageOptions: {
      parser: tsParser,
    },
    ...nextPlugin.flatConfig.recommended,
  },
  {
    files,
    ...nextPlugin.flatConfig.coreWebVitals,
  },
  {
    files,
    plugins: {
      "react-hooks": reactHooks,
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": "warn",
      "simple-import-sort/exports": "warn",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },
];
