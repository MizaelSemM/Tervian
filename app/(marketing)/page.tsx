import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "CRM de follow-up para equipes de vendas",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

/**
 * Landing pública (tarefa 023). Esta é a etapa 2: rotas, moldura e conteúdo
 * mínimo. As seções completas entram na etapa 3 e a demo animada na etapa 4.
 * Server Component puro, sem banco, sem sessão e sem `lib/env.ts`.
 */
export default function LandingPage() {
  return (
    <>
      <section className="border-b border-border" aria-labelledby="hero-titulo">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-medium text-primary">CRM de follow-up</p>
            <h1
              id="hero-titulo"
              className="font-brand mt-3 text-[38px] leading-[1.05] font-semibold sm:text-[56px] lg:text-[64px]"
            >
              Quem chamar hoje, sem adivinhar.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Todo negócio aberto tem uma próxima ação com data e dono. O Tervian mantém isso à
              vista para o vendedor não perder o que já estava combinado.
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

          <div className="border border-border bg-card p-5 text-sm text-muted-foreground">
            A demonstração da tela &quot;Hoje&quot; entra aqui na etapa 4. Por enquanto, o texto
            acima já diz o que o produto faz.
          </div>
        </div>
      </section>

      <section id="como-funciona" className="border-b border-border" aria-labelledby="como-titulo">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="como-titulo" className="font-brand text-2xl font-semibold sm:text-3xl">
            Como funciona
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Do lead novo à próxima ação, sem planilha paralela.
          </p>
        </div>
      </section>

      <section id="recursos" className="border-b border-border" aria-labelledby="recursos-titulo">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="recursos-titulo" className="font-brand text-2xl font-semibold sm:text-3xl">
            Recursos
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Ferramentas para a rotina diária de quem vende e de quem coordena.
          </p>
        </div>
      </section>

      <section id="precos" className="border-b border-border" aria-labelledby="precos-titulo">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="precos-titulo" className="font-brand text-2xl font-semibold sm:text-3xl">
            Preços
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Os planos e condições serão publicados em breve.
          </p>
          <Link
            href="/precos"
            className={buttonVariants({ variant: "link", className: "mt-3 px-0" })}
          >
            Ver página de planos
          </Link>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-titulo">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="faq-titulo" className="font-brand text-2xl font-semibold sm:text-3xl">
            Perguntas frequentes
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Respostas sobre WhatsApp, celular e dados.
          </p>
        </div>
      </section>
    </>
  );
}
