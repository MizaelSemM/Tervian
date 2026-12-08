import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

// Proxy do PostHog para a região de NEXT_PUBLIC_POSTHOG_HOST (us ou eu).
const posthogApiHost = new URL(process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com")
  .hostname;
const posthogAssetHost = posthogApiHost.replace(".i.posthog.com", "-assets.i.posthog.com");

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: `https://${posthogAssetHost}/static/:path*`,
      },
      {
        source: "/ingest/array/:path*",
        destination: `https://${posthogAssetHost}/array/:path*`,
      },
      {
        source: "/ingest/:path*",
        destination: `https://${posthogApiHost}/:path*`,
      },
    ];
  },
  // Necessário para as requisições do PostHog com barra final.
  skipTrailingSlashRedirect: true,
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
