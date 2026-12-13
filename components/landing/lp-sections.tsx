export function LpSections() {
  return (
    <>
      <section className="lp-s" style={{ paddingTop: "72px" }}>
        <div
          className="lp-w lp-hero"
          style={{
            display: "grid",
            gridTemplateColumns: "1.25fr 1fr",
            gap: "72px",
            alignItems: "center",
          }}
        >
          <div>
            <p className="lp-k">CRM de follow-up</p>
            <h1>Quem chamar hoje, sem adivinhar.</h1>
            <p
              className="lp-mut"
              style={{ fontSize: "22px", margin: "28px 0 40px", maxWidth: "560px" }}
            >
              Todo negócio aberto tem uma próxima ação com data e dono. O Tervian não deixa isso se
              perder.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="/cadastro" className="lp-b lp-p">
                Criar conta
              </a>
              <a href="#como" className="lp-b lp-o">
                Ver como funciona
              </a>
            </div>
          </div>
          <div className="lp-pn" data-lp="hero-timeline" style={{ padding: "36px 36px 8px" }}>
            <p className="lp-mut" style={{ fontSize: "15px", marginBottom: "28px" }}>
              Exemplo: o caminho de um lead
            </p>
            <div className="lp-st lp-d" data-lp="tl-node" data-lp-state="done">
              <div className="lp-nd">✓</div>
              <b>Lead chega</b>
              <small>Dia 0, o contato já nasce com tarefa</small>
            </div>
            <div className="lp-st lp-d" data-lp="tl-node" data-lp-state="done">
              <div className="lp-nd">✓</div>
              <b>Primeira conversa</b>
              <small>Dia 1, resultado registrado</small>
            </div>
            <div className="lp-st lp-n" data-lp="tl-node" data-lp-state="next">
              <div className="lp-nd"></div>
              <b>Retorno combinado</b>
              <small>Dia 3, próxima ação com data e dono</small>
            </div>
            <div className="lp-st" data-lp="tl-node" data-lp-state="future">
              <div className="lp-nd"></div>
              <b>Proposta</b>
              <small>Dia 7</small>
            </div>
            <div className="lp-st" data-lp="tl-node" data-lp-state="future">
              <div className="lp-nd"></div>
              <b>Fechamento</b>
              <small>Ganho ou perdido, com motivo</small>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s lp-ink" data-lp="problem">
        <div className="lp-w">
          <p className="lp-k" style={{ color: "#F4F5F0" }}>
            O problema
          </p>
          <h2 style={{ maxWidth: "980px" }}>
            O lead esfria porque ninguém lembrou de chamar de novo.
          </h2>
          <p
            className="lp-mut"
            style={{ fontSize: "20px", margin: "20px 0 64px", maxWidth: "640px" }}
          >
            Quase nunca é falta de interesse. É o combinado que ficou só na cabeça de alguém.
          </p>
          <p style={{ fontWeight: "700", fontSize: "20px", color: "#F4F5F0" }}>Sem próxima ação</p>
          <div className="lp-tl" data-lp="problem-timeline">
            <div className="lp-tc lp-ok">
              <b>Dia 0</b>
              <small>Lead chega</small>
            </div>
            <div className="lp-tc lp-ok">
              <b>Dia 1</b>
              <small>Primeira conversa</small>
            </div>
            <div className="lp-tc lp-bad">
              <b>Dia 3</b>
              <small>Ninguém lembrou</small>
            </div>
            <div className="lp-tc lp-bad">
              <b>Dia 7</b>
              <small>Silêncio</small>
            </div>
            <div className="lp-tc lp-bad">
              <b>Dia 10</b>
              <small>Lead esfriou</small>
            </div>
          </div>
          <p style={{ fontWeight: "700", fontSize: "20px", color: "#F4F5F0", marginTop: "56px" }}>
            Com próxima ação
          </p>
          <div className="lp-tl" data-lp="problem-timeline">
            <div className="lp-tc lp-ok">
              <b>Dia 0</b>
              <small>Lead chega</small>
            </div>
            <div className="lp-tc lp-ok">
              <b>Dia 1</b>
              <small>Primeira conversa</small>
            </div>
            <div className="lp-tc lp-nx">
              <b>Dia 3</b>
              <small>Retorno com data e dono</small>
            </div>
            <div className="lp-tc lp-ft">
              <b>Dia 7</b>
              <small>Proposta</small>
            </div>
            <div className="lp-tc lp-ft">
              <b>Dia 10</b>
              <small>Fechamento</small>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s" id="como">
        <div className="lp-w">
          <p className="lp-k">Como funciona</p>
          <h2>Três passos, sem planilha paralela.</h2>
          <div
            className="lp-g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "56px",
              marginTop: "72px",
            }}
          >
            <div>
              <div className="lp-big" data-lp="how-num">
                1
              </div>
              <h3 style={{ margin: "24px 0 12px" }}>O lead entra</h3>
              <p className="lp-mut">
                Manual, por CSV ou pelo formulário público. Vira contato, negócio e uma primeira
                tarefa com data e responsável.
              </p>
            </div>
            <div>
              <div className="lp-big" data-lp="how-num">
                2
              </div>
              <h3 style={{ margin: "24px 0 12px" }}>Você vê quem chamar</h3>
              <p className="lp-mut">
                A fila do dia mostra atrasadas primeiro. O vendedor abre o app e já sabe por onde
                começar.
              </p>
            </div>
            <div>
              <div className="lp-big" data-lp="how-num">
                3
              </div>
              <h3 style={{ margin: "24px 0 12px" }}>Concluir pede o próximo passo</h3>
              <p className="lp-mut">
                Ao registrar o resultado, você escolhe a nova data ou fecha o negócio como ganho ou
                perdido.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s" id="recursos" style={{ borderTop: "1px solid var(--lp-line)" }}>
        <div className="lp-w">
          <p className="lp-k">Recursos</p>
          <h2 style={{ marginBottom: "56px" }}>O que já dá para usar.</h2>
          <div className="lp-rw" data-lp="feature-row">
            <h3>Fila do dia</h3>
            <p className="lp-mut">
              Atrasadas primeiro, ações de hoje e concluídas. WhatsApp e ligação saem direto da
              linha.
            </p>
          </div>
          <div className="lp-rw" data-lp="feature-row">
            <h3>Funil</h3>
            <p className="lp-mut">
              Kanban ou lista, com etapas, valor, responsável e dias sem atividade.
            </p>
          </div>
          <div className="lp-rw" data-lp="feature-row">
            <h3>Mensagens prontas</h3>
            <p className="lp-mut">
              Modelos com nome, empresa e vendedor preenchidos. Você revisa e envia no seu WhatsApp.
            </p>
          </div>
          <div className="lp-rw" data-lp="feature-row">
            <h3>Importação de CSV</h3>
            <p className="lp-mut">
              Prévia das colunas, decisão sobre duplicados e relatório de erros antes de salvar.
            </p>
          </div>
          <div className="lp-rw" data-lp="feature-row">
            <h3>Formulário público</h3>
            <p className="lp-mut">
              Link próprio com QR code. O lead entra na fila do dia assim que é enviado.
            </p>
          </div>
          <div className="lp-rw" data-lp="feature-row">
            <h3>
              Painel do gestor
              <span className="lp-tag" data-lp="feature-admin">
                Admin
              </span>
            </h3>
            <p className="lp-mut">Funil, negócios parados, conversão e motivos de perda.</p>
          </div>
          <div
            className="lp-rw"
            data-lp="feature-row"
            style={{ borderBottom: "1px solid var(--lp-line)" }}
          >
            <h3>Desfazer e app no celular</h3>
            <p className="lp-mut">
              Concluiu errado? Desfaça. O app instala na tela inicial do celular.
            </p>
          </div>
        </div>
      </section>

      <section className="lp-s" style={{ paddingTop: "0" }}>
        <div className="lp-w">
          <h2 style={{ marginBottom: "56px" }}>Para quem vende e para quem coordena.</h2>
          <div
            className="lp-g2"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}
          >
            <div className="lp-pn">
              <h3>Vendedor</h3>
              <p className="lp-mut" style={{ marginTop: "8px" }}>
                Vê só as próprias tarefas e negócios.
              </p>
              <ul>
                <li>Fila do dia, atrasadas primeiro</li>
                <li>WhatsApp, ligação e mensagem pronta</li>
                <li>Histórico da conversa no contato</li>
              </ul>
            </div>
            <div className="lp-pn" style={{ borderColor: "var(--lp-pri)", borderWidth: "2px" }}>
              <h3>Gestor</h3>
              <p className="lp-mut" style={{ marginTop: "8px" }}>
                Vê a equipe inteira.
              </p>
              <ul>
                <li>
                  Painel, parados e conversão<span className="lp-tag">Admin</span>
                </li>
                <li>
                  Reatribuir carteira em lote<span className="lp-tag">Admin</span>
                </li>
                <li>
                  Exportação CSV e etapas do funil<span className="lp-tag">Admin</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s" id="precos" style={{ paddingTop: "0" }}>
        <div className="lp-w">
          <p className="lp-k">Preços</p>
          <h2>Planos e condições.</h2>
          <p
            className="lp-mut"
            style={{ fontSize: "20px", margin: "16px 0 32px", maxWidth: "560px" }}
          >
            Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
            real.
          </p>
          <a href="/precos" className="lp-b lp-o">
            Ver planos
          </a>
        </div>
      </section>

      <section
        className="lp-s"
        data-lp="band"
        style={{ background: "var(--lp-pri)", color: "var(--lp-on)" }}
      >
        <div
          className="lp-w lp-g3"
          style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "48px" }}
        >
          <h3 style={{ fontSize: "clamp(26px,3vw,36px)" }}>Toda ação tem data.</h3>
          <h3 style={{ fontSize: "clamp(26px,3vw,36px)" }}>Todo negócio tem dono.</h3>
          <h3 style={{ fontSize: "clamp(26px,3vw,36px)" }}>Todo resultado fica registrado.</h3>
        </div>
      </section>

      <section className="lp-s" id="faq">
        <div className="lp-w" style={{ maxWidth: "860px" }}>
          <h2 style={{ marginBottom: "40px" }}>Perguntas frequentes</h2>
          <details>
            <summary>Precisa de API do WhatsApp?</summary>
            <p>
              Não. Os botões abrem o WhatsApp com a conversa pronta, e você envia pelo seu aparelho.
            </p>
          </details>
          <details>
            <summary>Funciona no celular?</summary>
            <p>Sim. O app pode ser instalado na tela inicial do celular.</p>
          </details>
          <details>
            <summary>O Tervian envia mensagens sozinho?</summary>
            <p>Não. Ele lembra quem chamar e prepara o texto. O envio é sempre seu.</p>
          </details>
          <details style={{ borderBottom: "1px solid var(--lp-line)" }}>
            <summary>O que acontece com os dados dos meus clientes?</summary>
            <p>
              Cada empresa vê só os próprios dados. É possível exportar tudo e pedir a exclusão de
              um contato.
            </p>
          </details>
        </div>
      </section>

      <section className="lp-s lp-ink" data-lp="final-cta">
        <div className="lp-w">
          <h2 style={{ maxWidth: "760px" }}>Comece pela próxima ação.</h2>
          <p
            className="lp-mut"
            style={{ fontSize: "21px", margin: "20px 0 40px", maxWidth: "560px" }}
          >
            Abra o app e veja quem chamar hoje. O que ficou combinado fica anotado, com data e dono.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              href="/cadastro"
              className="lp-b"
              style={{ background: "#F4F5F0", color: "#191D1B" }}
            >
              Criar conta
            </a>
            <a href="/login" className="lp-b" style={{ borderColor: "#F4F5F0", color: "#F4F5F0" }}>
              Já tenho conta
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
