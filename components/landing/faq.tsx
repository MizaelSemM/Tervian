import Link from "next/link";

const QUESTIONS = [
  {
    question: "Precisa de API do WhatsApp?",
    answer:
      "Não. O Tervian não envia mensagem por conta própria e não integra com WhatsApp Business API. Os botões abrem o WhatsApp ou o discador com o texto pronto para você conferir e enviar.",
  },
  {
    question: "Funciona no celular?",
    answer:
      "Sim. A interface é mobile-first e pode ser instalada na tela inicial como PWA. A fila do dia é a primeira coisa que aparece.",
  },
  {
    question: "O app cria cadências automáticas?",
    answer:
      "Não. Você escolhe a próxima data ao concluir uma tarefa ou fechar um negócio. O produto lembra o que foi combinado, não dispara mensagens sozinho.",
  },
  {
    question: "Consigo trazer minha base atual?",
    answer:
      "Sim. A importação de CSV mostra uma prévia das colunas, permite decidir o que fazer com duplicados e gera um relatório de linhas com erro.",
  },
  {
    question: "O que acontece com meus dados?",
    answer: (
      <>
        Eles ficam na conta da sua empresa, com isolamento entre contas e papéis de acesso. Você
        pode exportar em JSON e pedir a exclusão definitiva de um contato. Os detalhes estão na{" "}
        <Link href="/privacidade" className="text-primary underline-offset-4 hover:underline">
          política de privacidade
        </Link>
        .
      </>
    ),
  },
] as const;

/** FAQ com details nativo, acessível por teclado e sem JavaScript. */
export function Faq() {
  return (
    <section id="faq" className="border-b border-border" aria-labelledby="faq-titulo" data-reveal>
      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">FAQ</p>
        <h2 id="faq-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          Perguntas frequentes
        </h2>

        <div className="mt-10 border-t border-border">
          {QUESTIONS.map((item) => (
            <details key={item.question} className="group border-b border-border py-4">
              <summary className="cursor-pointer list-none text-base font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
