"use cache";

export async function LpFooter() {
  const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <footer
      className="lp-w"
      style={{
        minHeight: "96px",
        paddingTop: "16px",
        paddingBottom: "16px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "8px 24px",
        color: "var(--lp-mut)",
      }}
    >
      <b style={{ color: "var(--lp-fg)", fontSize: "20px", fontStretch: "115%" }}>
        Tervian<span style={{ color: "var(--lp-pri)" }}>.</span>
      </b>
      <span>© {new Date().getFullYear()}</span>
      <nav style={{ marginLeft: "auto", display: "flex", flexWrap: "wrap", gap: "0 24px" }}>
        {contact ? (
          <a href={"mailto:" + contact} style={{ padding: "12px 0" }}>
            {contact}
          </a>
        ) : null}
        <a href="/termos" style={{ padding: "12px 0" }}>
          Termos de uso
        </a>
        <a href="/privacidade" style={{ padding: "12px 0" }}>
          Privacidade
        </a>
      </nav>
    </footer>
  );
}
