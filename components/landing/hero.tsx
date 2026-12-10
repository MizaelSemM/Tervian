import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

/**
 * Hero da landing (etapa 3). Server Component puro. O bloco da direita já tem
 * altura reservada: a demo animada da etapa 4 entra dentro dele, sem mudar o
 * layout. O texto equivalente fica fora do `aria-hidden` da animação.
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
          <div aria-hidden className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-brand text-lg font-semibold">Hoje</span>
              <span className="text-xs text-muted-foreground tnum">3 ações</span>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-4">
              <div className="flex gap-3 border-l-4 border-destructive pl-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">Ligar para Ana</p>
                  <p className="text-xs text-muted-foreground">Atrasada, desde ontem</p>
                </div>
                <span className="tnum text-xs text-muted-foreground">1</span>
              </div>
              <div className="flex gap-3 border-l-4 border-primary pl-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">Mensagem para Loja Central</p>
                  <p className="text-xs text-muted-foreground">Hoje, 14h</p>
                </div>
                <span className="tnum text-xs text-muted-foreground">2</span>
              </div>
              <div className="flex gap-3 border-l-4 border-border pl-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">WhatsApp com Paulo</p>
                  <p className="text-xs text-muted-foreground">Hoje, 16h</p>
                </div>
                <span className="tnum text-xs text-muted-foreground">3</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border pt-3 text-xs">
              <span className="border border-border px-2 py-1">WhatsApp</span>
              <span className="border border-border px-2 py-1">Ligar</span>
              <span className="border border-border px-2 py-1">Mensagem</span>
              <span className="bg-primary px-2 py-1 text-primary-foreground">Concluir</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
