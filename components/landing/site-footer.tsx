import Link from "next/link";

import { copyrightYear } from "@/lib/site";

/**
 * Rodapé da landing v4: mesmo contêiner da página, palavra-marca própria,
 * ano dinâmico, links de termos/privacidade e e-mail de contato só se
 * NEXT_PUBLIC_CONTACT_EMAIL existir.
 */
export async function SiteFooter() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const year = await copyrightYear();

  return (
    <footer className="lp-footer lp-root lp-s">
      <div className="lp-w lp-footer-inner">
        <div className="lp-footer-brand">
          <b className="lp-footer-brand-name">
            Tervian
            <span className="lp-dot" />
          </b>
          <span className="lp-footer-year">© {year}</span>
        </div>

        <nav aria-label="Rodapé" className="lp-footer-nav">
          <Link
            href="/termos"
            className="lp-footer-link"
            style={{ marginLeft: "auto", padding: "12px 0" }}
          >
            Termos de uso
          </Link>
          <Link href="/privacidade" className="lp-footer-link" style={{ padding: "12px 0" }}>
            Privacidade
          </Link>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="lp-footer-link"
              style={{ padding: "12px 0" }}
            >
              {contactEmail}
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
