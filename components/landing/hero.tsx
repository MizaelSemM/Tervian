import Link from "next/link";

import { TodayDemo } from "./today-demo";

/**
 * Hero da landing. Server Component puro: dois colunas no desktop (texto 5/12,
 * mockup 7/12), empilhado no celular. O slot da demo mantém altura fixa em
 * todos os breakpoints, sem layout shift quando a animação entra.
 */
export function Hero() {
  return (
    <section className="section wrap" aria-labelledby="hero-titulo" data-reveal>
      <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-start">
        <div className="col-span-12 lg:col-span-5">
          <p className="text-sm font-medium text-primary">CRM de follow-up</p>
          <h1 id="hero-titulo" className="hero-title mt-3">
            Quem chamar hoje, sem adivinhar.
          </h1>
          <p className="subtitle mt-5 max-w-[48ch]">
            Todo negócio aberto tem uma próxima ação com data e dono. O Tervian mantém isso à vista
            para o vendedor não perder o que já estava combinado.
          </p>
          <span className="inline-block mt-4 px-3 py-1.5 rounded-lg border border-border text-base font-medium text-muted-foreground">
            Instala no celular como app
          </span>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/cadastro" className="btn btn-solid-cobalto btn-hero">
              Criar conta
            </Link>
            <a href="#como-funciona" className="btn btn-outline-cobalto btn-hero">
              Ver como funciona
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 relative" data-demo-slot>
          <TodayDemo />
        </div>
      </div>
    </section>
  );
}
