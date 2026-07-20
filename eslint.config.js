import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import security from "eslint-plugin-security";
import securityNode from "eslint-plugin-security-node";
import noUnsanitized from "eslint-plugin-no-unsanitized";

export default defineConfig([
  {
    files: ["**/*.js"],
    ignores: ["node_modules/**"],

    plugins: {
      js,
      security,
      "security-node": securityNode,
      "no-unsanitized": noUnsanitized,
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
      "security-node/detect-crlf": "warn",

      "no-unsanitized/method": "error",
      "no-unsanitized/property": "error",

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