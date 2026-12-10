"use client";

import { useEffect, useRef, useState } from "react";

const ROWS_BASE = [
  {
    title: "Ligar para Ana Silva",
    when: "Atrasada — há 2 dias",
    tone: "border-destructive",
    value: "R$ 4.200",
  },
  {
    title: "Proposta para Loja Central",
    when: "Hoje · 14h",
    tone: "border-primary",
    value: "R$ 1.800",
  },
  {
    title: "WhatsApp com Paulo Mendes",
    when: "Hoje · 16h",
    tone: "border-border",
    value: "—",
  },
  {
    title: "Reunião com Maria Costa",
    when: "Amanhã · 09h",
    tone: "border-primary",
    value: "R$ 3.500",
  },
];

const ROW_AFTER_SWAP = {
  title: "Follow-up Comercial",
  when: "Amanhã · 11h",
  tone: "border-border",
  value: "R$ 600",
};

/**
 * Mockup da tela "Hoje" dentro de uma moldura com borda de 1px. Só roda quando
 * está na viewport e com a aba visível. Anima apenas transform/opacity:
 * uma tarefa nova entra, um chip de data aparece e uma linha é trocada — sem
 * jamais deixar lacuna visível nos slots da fila. Com
 * prefers-reduced-motion: reduce não há observer, nem timer, nem transição;
 * o estado final (toda a fila preenchida) é mostrado estático.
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

  const stepConf = [
    { chip: null, chipText: null, swap: null },
    { chip: 3, chipText: "Nova tarefa", swap: null },
    { chip: 0, chipText: "Próxima data: amanhã", swap: null },
    { chip: null, chipText: null, swap: 0 },
  ][step];

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-demo-running={running ? "true" : "false"}
      data-demo-step={String(step)}
      className="flex h-full flex-col border border-border bg-card"
    >
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">Hoje</span>
          <span className="text-xs font-medium tnum text-muted-foreground">3 ações</span>
        </div>
      </div>

      <div className="border-t border-border px-4 py-2">
        <div className="flex flex-wrap gap-4 text-[11px] font-medium tnum text-muted-foreground">
          <div className="flex items-center gap-1">
            <span className="mr-1">Atrasadas</span>
            <span className="text-foreground">1</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-1">Hoje</span>
            <span className="text-foreground">2</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-1">Concluídas hoje</span>
            <span className="text-foreground">0</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-4 py-2">
        <div className="flex h-full flex-col gap-2">
          {[...ROWS_BASE].map((row, i) => {
            const content = stepConf.swap === i ? ROW_AFTER_SWAP : row;
            return (
              <div key={i} className="relative h-[56px]">
                <Row
                  key="static"
                  content={content}
                  tone={content.tone}
                  highlight={
                    stepConf.chip === i && stepConf.chipText
                      ? { text: stepConf.chipText }
                      : null
                  }
                  className="opacity-100 translate-y-0 transition-all duration-300 ease-out"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border px-4 py-2">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="border border-border rounded-lg px-2 py-1">WhatsApp</span>
          <span className="border border-border rounded-lg px-2 py-1">Ligar</span>
          <span className="border border-border rounded-lg px-2 py-1">Mensagem</span>
          <span className="bg-primary px-2 py-1 rounded-lg text-primary-foreground">Concluir</span>
        </div>
      </div>
    </div>
  );
}

function Row({
  content,
  tone,
  highlight,
  className,
}: {
  content: { title: string; when: string; value: string };
  tone: string;
  highlight: { text: string } | null;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 border-l-4 pl-3 pr-2 ${tone} ${className ?? ""}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="text-sm font-medium text-foreground truncate">{content.title}</p>
          {highlight && <span className="demo-chip">{highlight.text}</span>}
        </div>
        <p className="text-xs text-muted-foreground">{content.when}</p>
      </div>
      <span className="text-xs font-medium tnum text-foreground whitespace-nowrap">
        {content.value}
      </span>
    </div>
  );
}
