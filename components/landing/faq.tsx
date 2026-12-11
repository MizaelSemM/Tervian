/**
 * FAQ da landing v4: <details> nativo, coluna única de 800px alinhada ao
 * contêiner, pergunta a 20px, ícone +/− por CSS, foco visível.
 */
const QUESTIONS = [
  {
    question: "Precisa de API do WhatsApp?",
    answer:
      "Não. Os botões abrem o WhatsApp com a conversa pronta, e você envia pelo seu aparelho.",
  },
  {
    question: "Funciona no celular?",
    answer: "Sim. O app pode ser instalado na tela inicial do celular.",
  },
  {
    question: "O Tervian envia mensagens sozinho?",
    answer: "Não. Ele lembra quem chamar e prepara o texto. O envio é sempre seu.",
  },
  {
    question: "O que acontece com os dados dos meus clientes?",
    answer:
      "Cada empresa vê só os próprios dados. É possível exportar tudo e pedir a exclusão de um contato.",
  },
] as const;

/**
 * FAQ com details nativo, acessível por teclado e sem JavaScript.
 */
export function Faq() {
  return (
    <section id="faq" className="lp-s lp-root" aria-labelledby="faq-titulo" data-reveal>
      <div className="lp-w">
        <div className="lp-faq-wrap">
          <h2 id="faq-titulo" className="lp-h2 lp-faq-title">
            Perguntas frequentes
          </h2>

          <div className="lp-details-list">
            {QUESTIONS.map((item) => (
              <details
                key={item.question}
                className="lp-detail"
                style={
                  item.question === "O que acontece com os dados dos meus clientes?"
                    ? { borderBottom: "1px solid var(--lp-line)" }
                    : undefined
                }
              >
                <summary className="lp-summary">
                  <span className="lp-summary-text">{item.question}</span>
                </summary>
                <p className="lp-detail-p">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
