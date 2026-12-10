/**
 * O buraco do follow-up (etapa 3b). Bloco tinta, texto papel: comparação visual
 * entre a planilha caótica (sem data nem dono) e a fila do Hoje (com data e
 * dono). Sem listas de texto — tudo em mockups de HTML/CSS.
 */
export function Problem() {
  return (
    <section
      id="problema"
      className="section wrap bg-tinta text-papel"
      aria-labelledby="problema-titulo"
      data-reveal
    >
      <div className="wrap">
        <p className="text-sm font-medium text-background mb-2">O problema</p>
        <h2 id="problema-titulo" className="section-title mt-2">
          O lead esfria porque ninguém lembrou de chamar de novo.
        </h2>
        <p className="text-papel-soft body mt-4 max-w-[56ch]">
          Quase nunca é falta de interesse. É o combinado que ficou só na cabeça de alguém — a
          próxima ação some sem data nem dono.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          <Planilha />
          <Fila />
        </div>
      </div>
    </section>
  );
}

const COLUMNS = ["Contato", "Telefone", "Próxima ação", "Dono?"];

function Planilha() {
  const rows = [
    ["Ana Silva", "11 9999-0001", "ontem 15h", ""],
    ["Loja Central", "—", "", "João"],
    ["Paulo Mendes", "11 9888-2222", "—", ""],
    ["Maria Costa", "11 9777-3333", "amanhã 10h", ""],
  ];

  return (
    <div className="rounded-lg border border-tinta/30 bg-papel/5 p-3">
      <h3 className="text-lg font-semibold text-tinta">Antes</h3>
      <p className="sr-only">
        Sem dono nem data: planilha com células vazias, linhas sem preenchimento e um dono apenas em
        uma linha.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="text-tinta text-xs border-collapse w-full">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  className="px-3 py-2 text-left font-semibold text-tinta-soft border-b border-tinta/30"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className={r === 2 ? "line-through" : ""}>
                {row.map((cell, c) => (
                  <td key={c} className="px-3 py-2 border-b border-tinta/30 whitespace-nowrap">
                    {cell === "" ? <span className="text-tinta-soft">—</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Fila() {
  const rows = [
    {
      title: "Ligar para Ana Silva",
      when: "Atrasada — 2 dias",
      tone: "border-destructive",
      owner: "—",
    },
    {
      title: "Proposta para Loja Central",
      when: "Hoje · 14h",
      tone: "border-primary",
      owner: "João",
    },
    { title: "WhatsApp com Paulo Mendes", when: "Hoje · 16h", tone: "border-border", owner: "—" },
    {
      title: "Reunião com Maria Costa",
      when: "Amanhã · 09h",
      tone: "border-primary",
      owner: "Maria",
    },
  ];

  return (
    <div className="rounded-lg border border-tinta/30 bg-papel/5 p-3">
      <h3 className="text-lg font-semibold text-tinta">Depois</h3>
      <p className="sr-only">
        Cada ação com data e responsável: atrasadas primeiro, dono em cada linha.
      </p>
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-tinta">Hoje</span>
          <span className="text-xs font-medium tnum text-tinta-soft">
            Atrasadas <span className="ml-1">1</span> · Hoje <span className="ml-1">2</span>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          {rows.map((row) => (
            <div
              key={row.title}
              className={`flex items-center gap-3 border-l-4 pl-3 pr-2 py-2.5 border-b border-tinta/30 last:border-0 ${row.tone}`}
            >
              <p className="text-sm font-medium text-foreground truncate">{row.title}</p>
              <p className="text-xs text-muted-foreground">{row.when}</p>
              <span className="text-xs tnum text-tinta-soft whitespace-nowrap">{row.owner}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
