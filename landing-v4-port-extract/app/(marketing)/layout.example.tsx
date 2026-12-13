// EXEMPLO: adapte o layout.tsx existente. Mantenha o metadata e o que já existe nele.
import "./landing.css";
import { LpHeader } from "@/components/landing/lp-header";
import { LpFooter } from "@/components/landing/lp-footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lp-root">
      <a className="lp-skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <LpHeader />
      <main id="conteudo">{children}</main>
      <LpFooter />
    </div>
  );
}
