/**
 * Para quem vende e para quem coordena da landing v4: 2 painéis.
 * O gestor fica em tinta e seus itens só-de-admin são marcados com a etiqueta
 * "Admin".
 */
export function Audience() {
  return (
    <section className="lp-s lp-root" aria-labelledby="audience-titulo" data-reveal>
      <div className="lp-w">
        <h2 id="audience-titulo" className="lp-h2 lp-mb-56">
          Para quem vende e para quem coordena.
        </h2>

        <div className="lp-g2">
          <div className="lp-pn">
            <h3 className="lp-h3">Vendedor</h3>
            <p className="lp-mut lp-mt-8">Vê só as próprias tarefas e negócios.</p>
            <ul className="lp-list">
              <li>Fila do dia, atrasadas primeiro</li>
              <li>WhatsApp, ligação e mensagem pronta</li>
              <li>Histórico da conversa no contato</li>
            </ul>
          </div>
          <div className="lp-pn lp-pn-admin">
            <h3 className="lp-h3">Gestor</h3>
            <p className="lp-mut lp-mt-8">Vê a equipe inteira.</p>
            <ul className="lp-list">
              <li>
                Painel, parados e conversão <span className="lp-tag">Admin</span>
              </li>
              <li>
                Reatribuir carteira em lote <span className="lp-tag">Admin</span>
              </li>
              <li>
                Exportação CSV e etapas do funil <span className="lp-tag">Admin</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
