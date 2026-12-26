import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Archived local validation tools intentionally use the CommonJS .cjs format.
    files: ["docs/revisoes-resumos/**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".next-*/**",
    ".netlify/**",
    // Cópias locais, relatórios e saídas de verificação.
    ".worktrees/**",
    "docs/controle/**",
    "backups/**",
    "scratch/**",
    "playwright-report/**",
    "test-results/**",
    "tmp/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
