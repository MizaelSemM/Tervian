"use client";

import * as Sentry from "@sentry/nextjs";
import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";

/**
 * Captura erros do layout raiz/primeira render (tarefa 022 + PostHog), antes
 * do autocapture do PostHog carregar. Rotas filhas são cobertas pelo SDK e por
 * `capture_exceptions`. Precisa incluir `<html>` e `<body>`: substitui o layout.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
    posthog.captureException(error);
  }, [error]);

  return (
    <html lang="pt-BR">
      <body>
        {/* O App Router não expõe status code para erros; 0 renderiza a página genérica. */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
