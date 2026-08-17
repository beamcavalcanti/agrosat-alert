"use client";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

const relatorios = [
  {
    icon: "📊",
    titulo: "Relatório Mensal — Junho 2026",
    descricao:
      "Análise completa das condições climáticas e riscos agrícolas para junho de 2026. Inclui índices de umidade, temperaturas máximas e déficit hídrico para as 8 regiões monitoradas. 2 alertas críticos e 3 em atenção registrados no período.",
    periodo: "Jun/2026",
    regioes: "8 regiões",
    paginas: "24 págs.",
    cor: "var(--cyan)",
  },
  {
    icon: "🌿",
    titulo: "Análise de Safra 2025/2026",
    descricao:
      "Avaliação abrangente dos impactos climáticos na produção de grãos, horticultura e frutas nas regiões monitoradas durante a safra 2025/2026. Comparativo com a safra anterior e projeções de perda e ganho por cultura.",
    periodo: "Jul/2025 – Jun/2026",
    regioes: "8 regiões",
    paginas: "48 págs.",
    cor: "var(--green)",
  },
  {
    icon: "📅",
    titulo: "Histórico Climático Regional",
    descricao:
      "Comparativo histórico dos últimos 5 anos de alertas, eventos climáticos extremos e seu impacto na agricultura familiar das regiões cobertas pelo AgroSat Alert. Dados extraídos do arquivo Copernicus Sentinel-2.",
    periodo: "2021 – 2026",
    regioes: "8 regiões",
    paginas: "62 págs.",
    cor: "var(--amber)",
  },
];

export default function Relatorios() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Topbar />
      <Sidebar />

      <main
        className="fade-in"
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
            Relatórios
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Relatórios gerados automaticamente com dados Sentinel-2
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: 24,
          }}
        >
          {relatorios.map((r) => (
            <div
              key={r.titulo}
              style={{
                background: "var(--surf)",
                border: "1px solid var(--border)",
                borderTop: `3px solid ${r.cor}`,
                borderRadius: 14,
                padding: "28px 28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 0,
                transition: "transform 180ms",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
              }}
            >
              {/* Icon + Title */}
              <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${r.cor}15`,
                    border: `1px solid ${r.cor}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "var(--text)",
                      lineHeight: 1.3,
                      marginBottom: 4,
                    }}
                  >
                    {r.titulo}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    {[r.periodo, r.regioes, r.paginas].map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: 11,
                          color: "var(--muted)",
                          fontFamily: "DM Mono, monospace",
                          padding: "2px 8px",
                          borderRadius: 4,
                          background: "var(--surf2)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 1.7,
                  flex: 1,
                  marginBottom: 24,
                }}
              >
                {r.descricao}
              </p>

              {/* Download button */}
              <button
                disabled
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: 8,
                  border: `1px solid var(--border)`,
                  background: "var(--surf2)",
                  color: "var(--muted)",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  opacity: 0.7,
                }}
              >
                ⬇ Baixar PDF
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "DM Mono, monospace",
                    fontWeight: 400,
                    color: "var(--muted)",
                    opacity: 0.7,
                  }}
                >
                  (em breve)
                </span>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
