"use client";

import { useEffect, useState } from "react";

import { LANDING_LINKS } from "./landing-links";

/**
 * Item ativo do header conforme a seção visível. É o único lugar com estado
 * de navegação; o restante do header continua Server Component.
 */
export function ActiveSectionNav({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = LANDING_LINKS.map((link) =>
      document.querySelector<HTMLElement>(link.href),
    ).filter((node): node is HTMLElement => node !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Navegação da landing" className={className}>
      {LANDING_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          aria-current={active === link.href ? "location" : undefined}
          className={`text-sm font-medium transition-colors hover:text-foreground ${
            active === link.href ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
