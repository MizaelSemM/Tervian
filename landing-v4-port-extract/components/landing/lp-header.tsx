export function LpHeader() {
  return (
    <header
      className="lp-w lp-hd"
      style={{ height: "72px", display: "flex", alignItems: "center", gap: "32px" }}
    >
      {/* eslint-disable @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className="lp-lg"
        style={{ fontSize: "28px", fontWeight: "800", fontStretch: "115%" }}
      >
        Tervian<span style={{ color: "var(--lp-pri)" }}>.</span>
      </a>
      <nav
        className="lp-nav"
        style={{ display: "flex", gap: "28px", marginLeft: "24px", color: "var(--lp-mut)" }}
      >
        <a href="#como">Como funciona</a>
        <a href="#recursos">Recursos</a>
        <a href="/precos">Preços</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div
        className="lp-hr"
        style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "20px" }}
      >
        <details className="lp-mm">
          <summary>Menu</summary>
          <div className="lp-mmp">
            <a href="#como">Como funciona</a>
            <a href="#recursos">Recursos</a>
            <a href="/precos">Preços</a>
            <a href="#faq">FAQ</a>
            <a href="/login">Entrar</a>
          </div>
        </details>
        <a href="/login" className="lp-ent" style={{ fontWeight: "600" }}>
          Entrar
        </a>
        <a
          href="/cadastro"
          className="lp-b lp-p"
          style={{ height: "44px", padding: "0 20px", fontSize: "16px" }}
        >
          Criar conta
        </a>
      </div>
    </header>
  );
}
