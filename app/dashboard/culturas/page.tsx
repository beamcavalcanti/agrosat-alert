"use client";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const culturas = [
  {
    nome: "Cana-de-açúcar",
    emoji: "🎋",
    regioes: 1,
    regioesList: "Ribeirão Preto, SP",
    riscoMedio: "CRÍTICO" as Severity,
    umidadeMedia: "28%",
    area: "142.000 ha",
  },
  {
    nome: "Soja",
    emoji: "🌿",
    regioes: 4,
    regioesList: "Ribeirão Preto, Bauru, Ponta Grossa, Londrina",
    riscoMedio: "ATENÇÃO" as Severity,
    umidadeMedia: "42%",
    area: "519.000 ha",
  },
  {
    nome: "Milho",
    emoji: "🌽",
    regioes: 2,
    regioesList: "Bauru, SP · Montes Claros, MG",
    riscoMedio: "CRÍTICO" as Severity,
    umidadeMedia: "32%",
    area: "165.000 ha",
  },
  {
    nome: "Trigo",
    emoji: "🌾",
    regioes: 1,
    regioesList: "Ponta Grossa, PR",
    riscoMedio: "ATENÇÃO" as Severity,
    umidadeMedia: "38%",
    area: "98.000 ha",
  },
  {
    nome: "Arroz",
    emoji: "🍚",
    regioes: 1,
    regioesList: "Pelotas, RS",
    riscoMedio: "NORMAL" as Severity,
    umidadeMedia: "71%",
    area: "115.000 ha",
  },
  {
    nome: "Feijão",
    emoji: "🫘",
    regioes: 1,
    regioesList: "Montes Claros, MG",
    riscoMedio: "CRÍTICO" as Severity,
    umidadeMedia: "22%",
    area: "89.000 ha",
  },
  {
    nome: "Horticultura",
    emoji: "🥬",
    regioes: 1,
    regioesList: "Campinas, SP",
    riscoMedio: "NORMAL" as Severity,
    umidadeMedia: "62%",
    area: "32.000 ha",
  },
  {
    nome: "Uva / Manga",
    emoji: "🍇",
    regioes: 1,
    regioesList: "Petrolina, PE",
    riscoMedio: "ATENÇÃO" as Severity,
    umidadeMedia: "35%",
    area: "67.000 ha",
  },
];

const sevColor: Record<Severity, string> = {
  CRÍTICO: "var(--red)",
  ATENÇÃO: "var(--amber)",
  NORMAL:  "var(--green)",
};

export default function Culturas() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Topbar />
      <Sidebar />

      <main
        className="fade-in dashboard-main"
        style={{
          marginLeft: 220,
          marginTop: 56,
          padding: "36px 32px",
          minHeight: "calc(100vh - 56px)",
        }}
      >
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            Culturas Monitoradas
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            8 culturas · Safra 2025/2026 · cenários demonstrativos
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 18,
          }}
        >
          {culturas.map((c) => {
            const color = sevColor[c.riscoMedio];
            return (
              <div
                key={c.nome}
                style={{
                  background: "var(--surf)",
                  border: "1px solid var(--border)",
                  borderTop: `3px solid ${color}`,
                  borderRadius: 14,
                  padding: "22px 24px",
                  transition: "transform 180ms, background 150ms",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-2px)";
                  el.style.background = "var(--surf2)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(0)";
                  el.style.background = "var(--surf)";
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 28 }}>{c.emoji}</span>
                    <div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: "var(--text)",
                          marginBottom: 2,
                        }}
                      >
                        {c.nome}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--muted)",
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {c.regioes} {c.regioes === 1 ? "região" : "regiões"}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      background: `${color}18`,
                      color: color,
                      border: `1px solid ${color}40`,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {c.riscoMedio}
                  </span>
                </div>

                {/* Stats row */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      background: "var(--surf2)",
                      borderRadius: 8,
                      padding: "10px 12px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: "var(--muted)",
                        fontFamily: "DM Mono, monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: 4,
                      }}
                    >
                      Umidade Média
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: color,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {c.umidadeMedia}
                    </div>
                  </div>
                  <div
                    style={{
                      background: "var(--surf2)",
                      borderRadius: 8,
                      padding: "10px 12px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: "var(--muted)",
                        fontFamily: "DM Mono, monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: 4,
                      }}
                    >
                      Área Total
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "var(--text)",
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {c.area}
                    </div>
                  </div>
                </div>

                {/* Regions */}
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    fontFamily: "DM Mono, monospace",
                    padding: "8px 10px",
                    background: "var(--surf2)",
                    borderRadius: 6,
                    lineHeight: 1.5,
                  }}
                >
                  📍 {c.regioesList}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

