import Link from "next/link";

/** Confiança sem prometer certificação que não existe. */
export function Trust() {
  return (
    <section
      id="confianca"
      className="border-b border-border"
      aria-labelledby="confianca-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Confiança</p>
        <h2 id="confianca-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          Cada empresa cuida dos seus dados
        </h2>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          <li className="border-t border-border pt-4">
            <h3 className="text-base font-semibold">Isolamento por conta</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Contatos, negócios e tarefas pertencem a uma empresa. Um vendedor não vê a carteira de
              outra empresa, nem de outro colega.
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <h3 className="text-base font-semibold">Papéis definidos</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Administrador e vendedor têm permissões diferentes. Ações de gestão e exclusão
              definitiva ficam com o administrador.
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <h3 className="text-base font-semibold">LGPD na prática</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              É possível exportar os dados em JSON e pedir a exclusão definitiva de um contato. As
              regras estão em{" "}
              <Link href="/termos" className="text-primary underline-offset-4 hover:underline">
                termos
              </Link>{" "}
              e{" "}
              <Link href="/privacidade" className="text-primary underline-offset-4 hover:underline">
                privacidade
              </Link>
              .
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
