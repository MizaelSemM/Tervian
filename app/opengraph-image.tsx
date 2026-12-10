import { ImageResponse } from "next/og";

import { OG_IMAGE_ALT, SITE_NAME } from "@/lib/site";

export const alt = OG_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagem de compartilhamento gerada no build, sem fetch externo e sem fonte
 * remota. Cores e tipografia seguem a identidade "Pauta de campo".
 */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#F4F5F0",
        color: "#191D1B",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", width: 120, height: 6, backgroundColor: "#2447D8" }} />
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 68,
          fontWeight: 600,
          letterSpacing: -2,
          lineHeight: 1.05,
        }}
      >
        Quem chamar hoje, sem adivinhar.
      </div>

      <div style={{ display: "flex", fontSize: 26, color: "#5F665F" }}>
        CRM de follow-up para equipes de vendas
      </div>
    </div>,
    { ...size },
  );
}
