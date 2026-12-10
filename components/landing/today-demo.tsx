"use client";

import { useEffect, useRef, useState } from "react";

const ROWS = [
  {
    title: "Ligar para Ana",
    when: "Atrasada, desde ontem",
    tone: "border-destructive",
    index: "1",
  },
  { title: "Mensagem para Loja Central", when: "Hoje, 14h", tone: "border-primary", index: "2" },
  { title: "WhatsApp com Paulo", when: "Hoje, 16h", tone: "border-border", index: "3" },
] as const;

/**
 * Demo animada da tela Hoje. Só roda quando está na viewport e com a aba
 * visível. Com `prefers-reduced-motion: reduce` não há observer nem timer:
 * o estado mostrado é o final, estático. A animação usa só transform/opacity.
 * O conteúdo equivalente para leitores de tela fica no Hero, fora do aria-hidden.
 */
export function TodayDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = rootRef.current;
    if (!node) return;

    let inViewport = false;
    let tabVisible = !document.hidden;
    const sync = () => setRunning(inViewport && tabVisible);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      sync();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % 4), 2400);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-demo-running={running ? "true" : "false"}
      data-demo-step={String(step)}
      className="flex h-full flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="font-brand text-lg font-semibold">Hoje</span>
        <span className="text-muted-foreground tnum text-xs">3 ações</span>
      </div>

      <div className="relative flex flex-1 flex-col justify-center gap-4">
        <div className="demo-first flex gap-3 border-l-4 border-destructive pl-3">
          <div className="flex-1">
            <p className="text-sm font-medium">{ROWS[0].title}</p>
            <p className="text-muted-foreground text-xs">{ROWS[0].when}</p>
          </div>
          <span className="text-muted-foreground tnum text-xs">{ROWS[0].index}</span>
        </div>

        <div className="demo-chip absolute right-0 top-0 border border-primary bg-card px-2 py-1 text-xs text-primary">
          Próxima data: amanhã
        </div>

        {ROWS.slice(1).map((row) => (
          <div key={row.title} className={`flex gap-3 border-l-4 ${row.tone} pl-3`}>
            <div className="flex-1">
              <p className="text-sm font-medium">{row.title}</p>
              <p className="text-muted-foreground text-xs">{row.when}</p>
            </div>
            <span className="text-muted-foreground tnum text-xs">{row.index}</span>
          </div>
        ))}

        <div className="demo-extra flex gap-3 border-l-4 border-primary pl-3">
          <div className="flex-1">
            <p className="text-sm font-medium">Novo lead: Loja Central</p>
            <p className="text-muted-foreground text-xs">Entrou agora, com primeira ação</p>
          </div>
          <span className="text-muted-foreground tnum text-xs">4</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border pt-3 text-xs">
        <span className="border border-border px-2 py-1">WhatsApp</span>
        <span className="border border-border px-2 py-1">Ligar</span>
        <span className="border border-border px-2 py-1">Mensagem</span>
        <span className="bg-primary px-2 py-1 text-primary-foreground">Concluir</span>
      </div>
    </div>
  );
}
