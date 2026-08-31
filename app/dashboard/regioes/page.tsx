"use client";
import Link from "next/link";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const regioes = [
  { id: "ribeirao-preto", nome: "Ribeirão Preto", uf: "SP", cultura: "Cana / Soja",     severidade: "CRÍTICO" as Severity, umidade: "28%", umidadeTrend: "↓↓" },
  { id: "bauru",          nome: "Bauru",          uf: "SP", cultura: "Milho / Soja",    severidade: "ATENÇÃO" as Severity, umidade: "41%", umidadeTrend: "↓" },
  { id: "campinas",       nome: "Campinas",       uf: "SP", cultura: "Horticultura",    severidade: "NORMAL"  as Severity, umidade: "62%", umidadeTrend: "" },
  { id: "ponta-grossa",   nome: "Ponta Grossa",   uf: "PR", cultura: "Trigo / Soja",   severidade: "ATENÇÃO" as Severity, umidade: "38%", umidadeTrend: "↓" },
  { id: "pelotas",        nome: "Pelotas",        uf: "RS", cultura: "Arroz",           severidade: "NORMAL"  as Severity, umidade: "71%", umidadeTrend: "" },
  { id: "montes-claros",  nome: "Montes Claros",  uf: "MG", cultura: "Feijão / Milho", severidade: "CRÍTICO" as Severity, umidade: "22%", umidadeTrend: "↓↓" },
  { id: "londrina",       nome: "Londrina",       uf: "PR", cultura: "Soja",            severidade: "NORMAL"  as Severity, umidade: "58%", umidadeTrend: "" },
  { id: "petrolina",      nome: "Petrolina",      uf: "PE", cultura: "Uva / Manga",    severidade: "ATENÇÃO" as Severity, umidade: "35%", umidadeTrend: "↓" },
];

const sevColor: Record<Severity, string> = {
  CRÍTICO: "var(--red)",
  ATENÇÃO: "var(--amber)",
  NORMAL:  "var(--green)",
};

export default function Regioes() {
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
            Regiões Monitoradas
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            8 regiões demonstrativas · dados simulados para o protótipo
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {regioes.map((r) => {
            const c = sevColor[r.severidade];
            return (
              <Link
                key={r.id}
                href={`/dashboard/regiao/${r.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "var(--surf)",
                    border: "1px solid var(--border)",
                    borderLeft: `4px solid ${c}`,
                    borderRadius: 14,
                    padding: "22px 24px",
                    cursor: "pointer",
                    transition: "all 180ms",
                    height: "100%",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(-3px)";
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
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 17,
                          fontWeight: 700,
                          color: "var(--text)",
                          marginBottom: 4,
                        }}
                      >
                        {r.nome}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--muted)",
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {r.uf} · {r.cultura}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        background: `${c}18`,
                        color: c,
                        border: `1px solid ${c}40`,
                        fontFamily: "DM Mono, monospace",
                        flexShrink: 0,
                      }}
                    >
                      {r.severidade}
                    </span>
                  </div>

                  {/* Metrics row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--muted)",
                          fontFamily: "DM Mono, monospace",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: 4,
                        }}
                      >
                        Umidade do Solo
                      </div>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 700,
                          fontFamily: "DM Mono, monospace",
                          color: c,
                          lineHeight: 1,
                        }}
                      >
                        {r.umidade}
                        {r.umidadeTrend && (
                          <span style={{ fontSize: 16, marginLeft: 4 }}>
                            {r.umidadeTrend}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 18,
                        color: "var(--muted)",
                        marginBottom: 2,
                      }}
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}

