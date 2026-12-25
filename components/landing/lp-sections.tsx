"use client";

import { useEffect, type CSSProperties } from "react";

type CssVars = CSSProperties & { [key: `--${string}`]: string };

export function LpSections() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".lp-reveal, .lp-scroll-reveal"),
    );
    if (elements.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealAll = () => elements.forEach((el) => el.classList.add("visible"));

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px 10% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      revealAll();
      observer.disconnect();
    };
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;

    const stopScroll = () => {
      if (rafId === null) return;
      cancelAnimationFrame(rafId);
      rafId = null;
    };

    const easeInOutQuart = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    const scrollToY = (targetY: number) => {
      stopScroll();
      const startY = window.scrollY;
      const distance = targetY - startY;
      if (reduceMotion.matches || Math.abs(distance) < 2) {
        window.scrollTo(0, targetY);
        return;
      }
      const duration = Math.min(2400, Math.max(1150, Math.abs(distance) * 0.95));
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + distance * easeInOutQuart(progress));
        rafId = progress < 1 ? requestAnimationFrame(step) : null;
      };
      rafId = requestAnimationFrame(step);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.classList.contains("lp-skip")) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const destination = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!destination) return;
      event.preventDefault();
      window.history.pushState(null, "", hash);
      const top = destination.getBoundingClientRect().top + window.scrollY;
      scrollToY(Math.max(0, top));
    };

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", stopScroll, { passive: true });
    window.addEventListener("touchstart", stopScroll, { passive: true });
    window.addEventListener("keydown", stopScroll);
    reduceMotion.addEventListener("change", stopScroll);
    return () => {
      stopScroll();
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", stopScroll);
      window.removeEventListener("touchstart", stopScroll);
      window.removeEventListener("keydown", stopScroll);
      reduceMotion.removeEventListener("change", stopScroll);
    };
  }, []);

  return (
    <>
      {/* Hero section */}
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
            <p className="lp-k lp-hero-kicker">CRM de follow-up</p>
            <h1 className="lp-hero-headline">Quem chamar hoje, sem adivinhar.</h1>
            <p
              className="lp-mut lp-title-in"
              style={
                {
                  "--lp-title-i": "2",
                  fontSize: "22px",
                  margin: "28px 0 40px",
                  maxWidth: "560px",
                } as CssVars
              }
            >
              Todo negócio aberto tem uma próxima ação com data e dono. O Tervian não deixa isso se
              perder.
            </p>
            <div className="lp-hero-cta" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="/cadastro" className="lp-b lp-p">
                Criar conta
              </a>
              <a href="#como" className="lp-b lp-o">
                Ver como funciona
              </a>
            </div>
          </div>

          <div
            className="lp-pn lp-hero-card"
            data-lp="hero-timeline"
            style={{ padding: "36px 36px 8px" }}
          >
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
          <p
            className="lp-k lp-reveal lp-reveal-kicker"
            style={{ "--lp-i": "0", color: "#F4F5F0" } as CssVars}
          >
            O problema
          </p>
          <h2
            className="lp-reveal lp-reveal-wipe-left"
            style={{ "--lp-i": "0.5", maxWidth: "980px" } as CssVars}
          >
            O lead esfria porque ninguém lembrou de chamar de novo.
          </h2>
          <p
            className="lp-mut lp-reveal lp-reveal-unblur"
            style={
              {
                "--lp-i": "0.5",
                fontSize: "20px",
                margin: "20px 0 64px",
                maxWidth: "640px",
              } as CssVars
            }
          >
            Quase nunca é falta de interesse. É o combinado que ficou só na cabeça de alguém.
          </p>
          <p
            className="lp-reveal lp-reveal-kicker"
            style={
              {
                "--lp-i": "0",
                fontWeight: "700",
                fontSize: "20px",
                color: "#F4F5F0",
              } as CssVars
            }
          >
            Sem próxima ação
          </p>
          <div className="lp-tl" data-lp="problem-timeline">
            <div
              className="lp-tc lp-ok lp-reveal lp-reveal-drop"
              style={{ "--lp-i": "0" } as CssVars}
            >
              <b>Dia 0</b>
              <small>Lead chega</small>
            </div>
            <div
              className="lp-tc lp-ok lp-reveal lp-reveal-drop"
              style={{ "--lp-i": "1" } as CssVars}
            >
              <b>Dia 1</b>
              <small>Primeira conversa</small>
            </div>
            <div
              className="lp-tc lp-bad lp-reveal lp-reveal-drop"
              style={{ "--lp-i": "2" } as CssVars}
            >
              <b>Dia 3</b>
              <small>Ninguém lembrou</small>
            </div>
            <div
              className="lp-tc lp-bad lp-reveal lp-reveal-drop"
              style={{ "--lp-i": "3" } as CssVars}
            >
              <b>Dia 7</b>
              <small>Silêncio</small>
            </div>
            <div
              className="lp-tc lp-bad lp-reveal lp-reveal-drop"
              style={{ "--lp-i": "4" } as CssVars}
            >
              <b>Dia 10</b>
              <small>Lead esfriou</small>
            </div>
          </div>
          <div
            className="lp-divider lp-reveal lp-reveal-line"
            style={{ "--lp-i": "0" } as CssVars}
          />
          <p
            className="lp-reveal lp-reveal-kicker-right"
            style={
              {
                "--lp-i": "0.5",
                fontWeight: "700",
                fontSize: "20px",
                color: "#F4F5F0",
                marginTop: "56px",
              } as CssVars
            }
          >
            Com próxima ação
          </p>
          <div className="lp-tl" data-lp="problem-timeline">
            <div
              className="lp-tc lp-ok lp-reveal lp-reveal-pop"
              style={{ "--lp-i": "0" } as CssVars}
            >
              <b>Dia 0</b>
              <small>Lead chega</small>
            </div>
            <div
              className="lp-tc lp-ok lp-reveal lp-reveal-pop"
              style={{ "--lp-i": "1" } as CssVars}
            >
              <b>Dia 1</b>
              <small>Primeira conversa</small>
            </div>
            <div
              className="lp-tc lp-nx lp-reveal lp-reveal-pop"
              style={{ "--lp-i": "2" } as CssVars}
            >
              <b>Dia 3</b>
              <small>Retorno com data e dono</small>
            </div>
            <div
              className="lp-tc lp-ft lp-reveal lp-reveal-pop"
              style={{ "--lp-i": "3" } as CssVars}
            >
              <b>Dia 7</b>
              <small>Proposta</small>
            </div>
            <div
              className="lp-tc lp-ft lp-reveal lp-reveal-pop"
              style={{ "--lp-i": "4" } as CssVars}
            >
              <b>Dia 10</b>
              <small>Fechamento</small>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s" id="como">
        <div className="lp-w">
          <p className="lp-k lp-reveal lp-reveal-kicker" style={{ "--lp-i": "0" } as CssVars}>
            Como funciona
          </p>
          <h2 className="lp-reveal lp-reveal-zoom-title" style={{ "--lp-i": "1" } as CssVars}>
            Três passos, sem planilha paralela.
          </h2>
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
              <div
                className="lp-big lp-reveal lp-reveal-pop"
                data-lp="how-num"
                style={{ "--lp-i": "0" } as CssVars}
              >
                1
              </div>
              <h3
                className="lp-reveal lp-reveal-kicker"
                style={{ "--lp-i": "0.5", margin: "24px 0 12px" } as CssVars}
              >
                O lead entra
              </h3>
              <p className="lp-mut lp-reveal" style={{ "--lp-i": "1" } as CssVars}>
                Manual, por CSV ou pelo formulário público. Vira contato, negócio e uma primeira
                tarefa com data e responsável.
              </p>
            </div>
            <div>
              <div
                className="lp-big lp-reveal lp-reveal-scale"
                data-lp="how-num"
                style={{ "--lp-i": "0.5" } as CssVars}
              >
                2
              </div>
              <h3
                className="lp-reveal lp-reveal-zoom-title"
                style={{ "--lp-i": "1", margin: "24px 0 12px" } as CssVars}
              >
                Você vê quem chamar
              </h3>
              <p
                className="lp-mut lp-reveal lp-reveal-unblur"
                style={{ "--lp-i": "1.5" } as CssVars}
              >
                A fila do dia mostra atrasadas primeiro. O vendedor abre o app e já sabe por onde
                começar.
              </p>
            </div>
            <div>
              <div
                className="lp-big lp-reveal lp-reveal-pop"
                data-lp="how-num"
                style={{ "--lp-i": "1" } as CssVars}
              >
                3
              </div>
              <h3
                className="lp-reveal lp-reveal-kicker-right"
                style={{ "--lp-i": "1.5", margin: "24px 0 12px" } as CssVars}
              >
                Concluir pede o próximo passo
              </h3>
              <p className="lp-mut lp-reveal" style={{ "--lp-i": "2" } as CssVars}>
                Ao registrar o resultado, você escolhe a nova data ou fecha o negócio como ganho ou
                perdido.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-s" id="recursos" style={{ borderTop: "1px solid var(--lp-line)" }}>
        <div className="lp-w">
          <p className="lp-k lp-reveal lp-reveal-kicker" style={{ "--lp-i": "0" } as CssVars}>
            Recursos
          </p>
          <h2
            className="lp-reveal lp-reveal-unblur"
            style={{ "--lp-i": "1", marginBottom: "56px" } as CssVars}
          >
            O que já dá para usar.
          </h2>
          <div
            className="lp-rw lp-reveal lp-reveal-left"
            data-lp="feature-row"
            style={{ "--lp-i": "0" } as CssVars}
          >
            <h3>Fila do dia</h3>
            <p className="lp-mut">
              Atrasadas primeiro, ações de hoje e concluídas. WhatsApp e ligação saem direto da
              linha.
            </p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-right"
            data-lp="feature-row"
            style={{ "--lp-i": "1" } as CssVars}
          >
            <h3>Funil</h3>
            <p className="lp-mut">
              Kanban ou lista, com etapas, valor, responsável e dias sem atividade.
            </p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-left"
            data-lp="feature-row"
            style={{ "--lp-i": "2" } as CssVars}
          >
            <h3>Mensagens prontas</h3>
            <p className="lp-mut">
              Modelos com nome, empresa e vendedor preenchidos. Você revisa e envia no seu WhatsApp.
            </p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-right"
            data-lp="feature-row"
            style={{ "--lp-i": "3" } as CssVars}
          >
            <h3>Importação de CSV</h3>
            <p className="lp-mut">
              Prévia das colunas, decisão sobre duplicados e relatório de erros antes de salvar.
            </p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-left"
            data-lp="feature-row"
            style={{ "--lp-i": "4" } as CssVars}
          >
            <h3>Formulário público</h3>
            <p className="lp-mut">
              Link próprio com QR code. O lead entra na fila do dia assim que é enviado.
            </p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-right"
            data-lp="feature-row"
            style={{ "--lp-i": "5" } as CssVars}
          >
            <h3>
              Painel do gestor
              <span className="lp-tag">Admin</span>
            </h3>
            <p className="lp-mut">Funil, negócios parados, conversão e motivos de perda.</p>
          </div>
          <div
            className="lp-rw lp-reveal lp-reveal-left"
            data-lp="feature-row"
            style={{ "--lp-i": "6", borderBottom: "1px solid var(--lp-line)" } as CssVars}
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
          <h2
            className="lp-reveal lp-reveal-wipe-right"
            style={{ "--lp-i": "0", marginBottom: "56px" } as CssVars}
          >
            Para quem vende e para quem coordena.
          </h2>
          <div
            className="lp-g2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
            }}
          >
            <div
              className="lp-pn lp-pn-enhanced lp-reveal lp-reveal-tilt-left"
              style={{ "--lp-i": "0" } as CssVars}
            >
              <h3>Vendedor</h3>
              <p className="lp-mut" style={{ marginTop: "8px" }}>
                Vê só as próprias tarefas e negócios.
              </p>
              <ul className="lp-stagger lp-stagger-left">
                <li>Fila do dia, atrasadas primeiro</li>
                <li>WhatsApp, ligação e mensagem pronta</li>
                <li>Histórico da conversa no contato</li>
              </ul>
            </div>
            <div
              className="lp-pn lp-pn-enhanced lp-reveal lp-reveal-tilt-right"
              style={{ "--lp-i": "1", borderColor: "var(--lp-pri)", borderWidth: "2px" } as CssVars}
            >
              <h3>Gestor</h3>
              <p className="lp-mut" style={{ marginTop: "8px" }}>
                Vê a equipe inteira.
              </p>
              <ul className="lp-stagger lp-stagger-right">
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
          <p className="lp-k lp-reveal lp-reveal-kicker-right" style={{ "--lp-i": "0" } as CssVars}>
            Preços
          </p>
          <h2 className="lp-reveal lp-reveal-drop" style={{ "--lp-i": "1" } as CssVars}>
            Planos e condições.
          </h2>
          <p
            className="lp-mut lp-reveal lp-reveal-left"
            style={
              {
                "--lp-i": "2",
                fontSize: "20px",
                margin: "16px 0 32px",
                maxWidth: "560px",
              } as CssVars
            }
          >
            Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
            real.
          </p>
          <a
            href="/precos"
            className="lp-b lp-o lp-reveal lp-reveal-pop"
            style={{ "--lp-i": "3" } as CssVars}
          >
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
          <h3
            className="lp-reveal lp-reveal-left"
            style={{ "--lp-i": "0", fontSize: "clamp(26px,3vw,36px)" } as CssVars}
          >
            Toda ação tem data.
          </h3>
          <h3
            className="lp-reveal lp-reveal-pop"
            style={{ "--lp-i": "1", fontSize: "clamp(26px,3vw,36px)" } as CssVars}
          >
            Todo negócio tem dono.
          </h3>
          <h3
            className="lp-reveal lp-reveal-right"
            style={{ "--lp-i": "2", fontSize: "clamp(26px,3vw,36px)" } as CssVars}
          >
            Todo resultado fica registrado.
          </h3>
        </div>
      </section>

      <section className="lp-s" id="faq">
        <div className="lp-w" style={{ maxWidth: "860px" }}>
          <h2
            className="lp-reveal lp-reveal-zoom-title"
            style={{ "--lp-i": "0", marginBottom: "40px" } as CssVars}
          >
            Perguntas frequentes
          </h2>
          <details className="lp-reveal lp-reveal-left" style={{ "--lp-i": "0" } as CssVars}>
            <summary>Precisa de API do WhatsApp?</summary>
            <p>
              Não. Os botões abrem o WhatsApp com a conversa pronta, e você envia pelo seu aparelho.
            </p>
          </details>
          <details className="lp-reveal lp-reveal-right" style={{ "--lp-i": "1" } as CssVars}>
            <summary>Funciona no celular?</summary>
            <p>Sim. O app pode ser instalado na tela inicial do celular.</p>
          </details>
          <details className="lp-reveal lp-reveal-left" style={{ "--lp-i": "2" } as CssVars}>
            <summary>O Tervian envia mensagens sozinho?</summary>
            <p>Não. Ele lembra quem chamar e prepara o texto. O envio é sempre seu.</p>
          </details>
          <details
            className="lp-reveal lp-reveal-right"
            style={{ "--lp-i": "3", borderBottom: "1px solid var(--lp-line)" } as CssVars}
          >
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
          <h2
            className="lp-reveal lp-reveal-title"
            style={{ "--lp-i": "0", maxWidth: "760px" } as CssVars}
          >
            Comece pela próxima ação.
          </h2>
          <p
            className="lp-mut lp-reveal lp-reveal-kicker-right"
            style={
              {
                "--lp-i": "0.5",
                fontSize: "21px",
                margin: "20px 0 40px",
                maxWidth: "560px",
              } as CssVars
            }
          >
            Abra o app e veja quem chamar hoje. O que ficou combinado fica anotado, com data e dono.
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <a
              href="/cadastro"
              className="lp-b lp-reveal lp-reveal-left"
              style={
                {
                  "--lp-i": "1",
                  background: "#F4F5F0",
                  color: "#191D1B",
                  padding: "14px 28px",
                  fontSize: "16px",
                } as CssVars
              }
            >
              Criar conta
            </a>
            <a
              href="/login"
              className="lp-b lp-reveal lp-reveal-right"
              style={
                {
                  "--lp-i": "1.5",
                  border: "1px solid #F4F5F0",
                  color: "#F4F5F0",
                  padding: "14px 28px",
                  fontSize: "16px",
                } as CssVars
              }
            >
              Já tenho conta
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
