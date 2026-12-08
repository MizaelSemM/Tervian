import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/**
 * Sentry (tarefa 022): sobe sourcemaps e mantém stack traces legíveis.
 * O token fica só no CI/Vercel em `SENTRY_AUTH_TOKEN` — nunca no repositório.
 */
export default withSentryConfig(nextConfig, {
  org: "tervian-2n",
  project: "tervian",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
});
