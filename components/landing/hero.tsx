import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

import { TodayDemo } from "./today-demo";

/**
 * Hero da landing. Server Component puro. O bloco da direita tem altura fixa
 * reservada para a demo animada, sem mudar o layout. O texto equivalente fica
 * fora do `aria-hidden` da animação.
 */
export function Hero() {
  return (
    <section className="border-b border-border" aria-labelledby="hero-titulo" data-reveal>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-medium text-primary">CRM de follow-up</p>
          <h1
            id="hero-titulo"
            className="font-brand mt-3 text-[38px] leading-[1.05] font-semibold sm:text-[56px] lg:text-[64px]"
          >
            Quem chamar hoje, sem adivinhar.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Todo negócio aberto tem uma próxima ação com data e dono. O Tervian mantém isso à vista
            para o vendedor não perder o que já estava combinado.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cadastro" className={buttonVariants({ className: "h-11 px-5" })}>
              Criar conta
            </Link>
            <a
              href="#como-funciona"
              className={buttonVariants({ variant: "outline", className: "h-11 px-5" })}
            >
              Ver como funciona
            </a>
          </div>
        </div>

        <div
          data-demo-slot
          className="h-[360px] border border-border bg-card p-4 sm:h-[420px] sm:p-5"
        >
          <p className="sr-only">
            Na tela Hoje, as tarefas atrasadas aparecem primeiro com trilha vermelha e as de hoje
            com trilha cobalto. Cada linha mostra o contato, a ação e os botões de WhatsApp, ligar,
            mensagem e concluir. Ao concluir, o vendedor escolhe a próxima data e a linha sai da
            fila.
          </p>
          <TodayDemo />
        </div>
      </div>
    </section>
  );
}
