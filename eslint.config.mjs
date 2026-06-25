import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Church copy is full of apostrophes ("God's", "Women's") — don't force
      // HTML-entity escaping inside JSX text.
      "react/no-unescaped-entities": "off",
      // useGSAP manages its own dependency model; treat dep hints as warnings.
      "react-hooks/exhaustive-deps": "warn",
      // Deliberate client-mount pattern (e.g. Sunday "LIVE" badge) — keeps SSR
      // markup deterministic and avoids hydration mismatch.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
