"use client";

import { useEffect } from "react";

/**
 * Reveal sem esconder conteúdo no SSR: o CSS deixa tudo visível por padrão e este
 * componente só marca `data-reveal-pending` nos elementos ABAIXO da viewport.
 * Os que já estão visíveis no carregamento recebem `data-reveal-visible`
 * imediatamente, sem animar. Com `prefers-reduced-motion: reduce` não há observer.
 */
export function RevealController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          delete node.dataset.revealPending;
          node.dataset.revealVisible = "true";
          observer.unobserve(node);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
    );

    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        node.dataset.revealVisible = "true";
        continue;
      }
      node.dataset.revealPending = "true";
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
