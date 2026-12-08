"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";

/** Captura erros de render do App Router (tarefa 022). */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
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
