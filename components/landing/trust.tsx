import Link from "next/link";
import { FileText, Shield, User } from "lucide-react";

const ITEMS = [
  {
    title: "Isolamento por empresa",
    icon: <Shield className="w-10 h-10" aria-hidden />,
    text: "Contatos, negócios e tarefas pertencem a uma empresa. Um vendedor não vê a carteira de outra empresa, nem de outro colega da mesma conta.",
  },
  {
    title: "Papéis de acesso",
    icon: <User className="w-10 h-10" aria-hidden />,
    text: "Administrador e vendedor têm permissões diferentes. Ações de gestão e exclusão definitiva ficam com o administrador.",
  },
  {
    title: "LGPD: exportação e exclusão",
    icon: <FileText className="w-10 h-10" aria-hidden />,
    text: "Você pode exportar os dados da conta em JSON e pedir a exclusão definitiva de um contato. As regras estão nos termos e na política de privacidade.",
  },
] as const;

/**
 * Confiança sem prometer certificação que não existe. Links para os documentos
 * legais; nada de selos ou conformidades inventadas.
 */
export function Trust() {
  return (
    <section id="confianca" className="section wrap" aria-labelledby="confianca-titulo" data-reveal>
      <div className="wrap">
        <p className="text-sm font-medium text-primary mb-2">Confiança</p>
        <h2 id="confianca-titulo" className="section-title mb-10">
          Cada empresa cuida dos seus dados
        </h2>

        <ul className="grid gap-8 md:grid-cols-3">
          {ITEMS.map((item) => (
            <li key={item.title} className="border-t-2 border-tinta pt-8" data-reveal>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.text}
                {item.title === "LGPD: exportação e exclusão" ? (
                  <span className="ml-1">
                    <Link
                      href="/termos"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      termos
                    </Link>{" "}
                    e{" "}
                    <Link
                      href="/privacidade"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      privacidade
                    </Link>
                  </span>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
