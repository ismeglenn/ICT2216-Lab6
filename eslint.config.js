import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import security from "eslint-plugin-security";

export default defineConfig([
  {
    files: ["**/*.js"],
    ignores: ["node_modules/**"],

    plugins: {
      js,
      security,
    },

    extends: ["js/recommended"],

    languageOptions: {
      globals: {
        ...globals.node,
      },
    },

    rules: {
      "security/detect-eval-with-expression": "error",
      "security/detect-child-process": "warn",
      "security/detect-non-literal-fs-filename": "warn",
      "security/detect-object-injection": "warn",
    },
  },

  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
        describe: "readonly",
        it: "readonly",
        before: "readonly",
        beforeEach: "readonly",
        after: "readonly",
        afterEach: "readonly",
      },
    },
  },
]);