"use client";

import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";

// Pega erros do layout raiz e da primeira renderização, antes de o autocapture
// do PostHog carregar. Erros em rotas filhas são pegos por capture_exceptions.
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    // global-error precisa incluir as tags html e body
    <html lang="pt-BR">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
