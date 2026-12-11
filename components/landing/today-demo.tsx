"use client";

import React, { useEffect, useRef, useState } from "react";

const ROWS_BASE = [
  {
    title: "Ligar para Ana Silva",
    when: "Atrasada, há 2 dias",
    tone: "bad",
    value: "R$ 4.200",
  },
  {
    title: "Proposta para Loja Central",
    when: "Hoje, 14h",
    tone: "pri",
    value: "R$ 1.800",
  },
  {
    title: "WhatsApp com Paulo Mendes",
    when: "Hoje, 16h",
    tone: "line",
    value: "—",
  },
  {
    title: "Reunião com Maria Costa",
    when: "Amanhã, 09h",
    tone: "pri",
    value: "R$ 3.500",
  },
] as const;

const ROW_SWAP = {
  title: "Follow-up Comercial",
  when: "Amanhã, 11h",
  tone: "line",
  value: "R$ 600",
} as const;

/**
 * Mockup da tela "Hoje" dentro de uma moldura com borda de 1px.
 * Só roda quando está na viewport e com a aba visível. Anima apenas
 * transform/opacity: uma tarefa nova entra, um chip de data aparece e uma
 * linha é trocada — sem jamais deixar lacuna visível nos slots da fila.
 * Com prefers-reduced-motion: reduce não há observer, nem timer, nem
 * transição; o estado final (toda a fila preenchida) é mostrado estático.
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
    const timer = window.setInterval(() => setStep((c) => (c + 1) % 4), 2400);
    return () => window.clearInterval(timer);
  }, [running]);

  const chipAt = [
    null,
    { index: 3, text: "Nova tarefa" },
    { index: 0, text: "Próxima data: amanhã" },
    null,
  ][step];
  const swapIndex = step === 3 ? 0 : -1;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-demo-running={running ? "true" : "false"}
      data-demo-step={String(step)}
      className="lp-today-frame lp-root"
    >
      <div className="lp-today-bar">
        <span className="lp-today-date">Hoje</span>
        <div className="lp-today-summary">
          <span className="lp-today-sum-item">
            <span className="lp-today-sum-badge lp-badge-bad">1</span>
            Atrasadas
          </span>
          <span className="lp-today-sum-item">
            <span className="lp-today-sum-badge lp-badge-pri">2</span>
            Hoje
          </span>
          <span className="lp-today-sum-item">
            <span className="lp-today-sum-badge lp-badge-line">0</span>
            Concluídas hoje
          </span>
        </div>
      </div>

      <div className={`lp-today-list ${running ? "lp-today-entering" : ""}`}>
        {[...ROWS_BASE].map((row, i) => {
          const showingSwap = swapIndex === i;
          const rowContent = showingSwap ? ROW_SWAP : row;
          return (
            <div
              key={i}
              className="lp-today-row-wrap"
              style={{ "--i": String(i) } as React.CSSProperties}
            >
              <TodayRow
                key="static"
                content={rowContent}
                tone={rowContent.tone}
                highlight={chipAt && chipAt.index === i ? { text: chipAt.text } : null}
                className="lp-today-row lp-row-enter"
              />
            </div>
          );
        })}
      </div>

      <div className="lp-today-actions">
        <span className="lp-today-chip lp-chip-outline">WhatsApp</span>
        <span className="lp-today-chip lp-chip-outline">Ligar</span>
        <span className="lp-today-chip lp-chip-outline">Mensagem</span>
        <span className="lp-today-chip lp-chip-pri">Concluir</span>
      </div>
    </div>
  );
}

function TodayRow({
  content,
  tone,
  highlight,
  className,
}: {
  content: { title: string; when: string; value: string };
  tone: "bad" | "pri" | "line";
  highlight: { text: string } | null;
  className?: string;
}) {
  const toneClass = tone === "bad" ? "lp-row-bad" : tone === "pri" ? "lp-row-pri" : "lp-row-line";
  return (
    <div className={`lp-today-row-inner ${toneClass} ${className ?? ""}`}>
      <div className="lp-today-row-body">
        <div className="lp-today-row-main">
          <p className="lp-today-row-title">{content.title}</p>
          {highlight && <span className="lp-today-chip lp-chip-pri">{highlight.text}</span>}
        </div>
        <p className="lp-today-row-when">{content.when}</p>
      </div>
      <span className="lp-today-row-value">{content.value}</span>
    </div>
  );
}
