"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const regioes = [
  {
    id: "ribeirao-preto",
    nome: "Ribeirão Preto, SP",
    cultura: "Cana / Soja",
    severidade: "CRÍTICO" as Severity,
    umidade: "28%",
    umidadeTrend: "↓↓",
    temp: "34°C",
    tempTrend: "↑",
    acao: "Suspender plantio · acionar irrigação emergencial",
  },
  {
    id: "bauru",
    nome: "Bauru, SP",
    cultura: "Milho / Soja",
    severidade: "ATENÇÃO" as Severity,
    umidade: "41%",
    umidadeTrend: "↓",
    temp: "31°C",
    tempTrend: "↑",
    acao: "Adiar plantio · monitorar diariamente",
  },
  {
    id: "campinas",
    nome: "Campinas, SP",
    cultura: "Horticultura",
    severidade: "NORMAL" as Severity,
    umidade: "62%",
    umidadeTrend: "",
    temp: "27°C",
    tempTrend: "",
    acao: "Nenhuma ação necessária",
  },
  {
    id: "ponta-grossa",
    nome: "Ponta Grossa, PR",
    cultura: "Trigo / Soja",
    severidade: "ATENÇÃO" as Severity,
    umidade: "38%",
    umidadeTrend: "↓",
    temp: "29°C",
    tempTrend: "↑",
    acao: "Avaliar irrigação suplementar",
  },
  {
    id: "pelotas",
    nome: "Pelotas, RS",
    cultura: "Arroz",
    severidade: "NORMAL" as Severity,
    umidade: "71%",
    umidadeTrend: "",
    temp: "24°C",
    tempTrend: "",
    acao: "Condições favoráveis",
  },
  {
    id: "montes-claros",
    nome: "Montes Claros, MG",
    cultura: "Feijão / Milho",
    severidade: "CRÍTICO" as Severity,
    umidade: "22%",
    umidadeTrend: "↓↓",
    temp: "37°C",
    tempTrend: "↑↑",
    acao: "Acionar seguro rural",
  },
  {
    id: "londrina",
    nome: "Londrina, PR",
    cultura: "Soja",
    severidade: "NORMAL" as Severity,
    umidade: "58%",
    umidadeTrend: "",
    temp: "26°C",
    tempTrend: "",
    acao: "Plantio dentro do período ideal",
  },
  {
    id: "petrolina",
    nome: "Petrolina, PE",
    cultura: "Uva / Manga",
    severidade: "ATENÇÃO" as Severity,
    umidade: "35%",
    umidadeTrend: "↓",
    temp: "33°C",
    tempTrend: "↑",
    acao: "Monitorar irrigação e cobertura",
  },
];

const sevColor: Record<Severity, string> = {
  CRÍTICO: "var(--red)",
  ATENÇÃO: "var(--amber)",
  NORMAL: "var(--green)",
};

const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const riskData = [48, 55, 62, 71, 58, 44, 38, 52, 67, 74, 61, 55];

function riskColor(v: number) {
  if (v >= 70) return "var(--red)";
  if (v >= 55) return "var(--amber)";
  return "var(--green)";
}

export default function Dashboard() {
  const router = useRouter();
  const [filter, setFilter] = useState<"TODOS" | Severity>("TODOS");
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const filtered =
    filter === "TODOS" ? regioes : regioes.filter((r) => r.severidade === filter);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1100);
  }

  const chips: Array<{ label: string; value: "TODOS" | Severity; color: string }> = [
    { label: "Todos", value: "TODOS", color: "var(--cyan)" },
    { label: "Críticos", value: "CRÍTICO", color: "var(--red)" },
    { label: "Atenção", value: "ATENÇÃO", color: "var(--amber)" },
    { label: "Normal", value: "NORMAL", color: "var(--green)" },
  ];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Topbar />
      <Sidebar />

      {/* Main content */}
      <main
        className="fade-in dashboard-main"
        style={{
          marginLeft: 220,
          marginTop: 56,
          padding: "36px 32px",
          minHeight: "calc(100vh - 56px)",
        }}
      >
        {/* Page header */}
        <div
          className="dashboard-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 32,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "-0.02em",
                marginBottom: 6,
              }}
            >
              Visão Geral
            </h1>
            <p
              style={{
                fontSize: 13,
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              Protótipo demonstrativo · 8 regiões · dados simulados
            </p>
          </div>
          <button
            type="button"
            aria-busy={refreshing}
            onClick={handleRefresh}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--surf)",
              color: "var(--text)",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 150ms",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--cyan)";
              (e.currentTarget as HTMLElement).style.color = "var(--cyan)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.color = "var(--text)";
            }}
          >
            <span className={refreshing ? "spin-anim" : ""}>↻</span>
            Simular atualização
          </button>
        </div>

        {/* Summary cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 16,
            marginBottom: 36,
          }}
        >
          {[
            { label: "Monitoradas", value: "8", color: "var(--cyan)", filterVal: "TODOS" as const },
            { label: "Críticas",    value: "2",  color: "var(--red)",  filterVal: "CRÍTICO" as const },
            { label: "Atenção",     value: "3",  color: "var(--amber)",filterVal: "ATENÇÃO" as const },
            { label: "Normais",     value: "3",  color: "var(--green)",filterVal: "NORMAL" as const },
          ].map((card) => (
            <button
              type="button"
              aria-pressed={filter === card.filterVal}
              key={card.label}
              onClick={() => setFilter(card.filterVal)}
              style={{
                background: filter === card.filterVal ? "var(--surf2)" : "var(--surf)",
                borderTop: `1px solid ${filter === card.filterVal ? card.color : "var(--border)"}`,
                borderRight: `1px solid ${filter === card.filterVal ? card.color : "var(--border)"}`,
                borderBottom: `1px solid ${filter === card.filterVal ? card.color : "var(--border)"}`,
                borderLeft: `4px solid ${card.color}`,
                borderRadius: 12,
                padding: "20px 22px",
                cursor: "pointer",
                transition: "all 150ms",
                textAlign: "left",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = card.color;
                (e.currentTarget as HTMLElement).style.transform = "scale(1.01)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  filter === card.filterVal ? card.color : "var(--border)";
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              }}
            >
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 700,
                  color: card.color,
                  fontFamily: "DM Mono, monospace",
                  lineHeight: 1,
                  marginBottom: 6,
                }}
              >
                {card.value}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>
                {card.label}
              </div>
            </button>
          ))}
        </div>

        {/* Table section */}
        <div
          style={{
            background: "var(--surf)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            overflow: "hidden",
            marginBottom: 32,
          }}
        >
          {/* Table header */}
          <div
            style={{
              padding: "18px 24px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
              Regiões monitoradas
            </h2>
            <div className="filter-row" style={{ display: "flex", gap: 8 }}>
              {chips.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  aria-pressed={filter === chip.value}
                  onClick={() => setFilter(chip.value)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: 999,
                    border: `1px solid ${filter === chip.value ? chip.color : "var(--border)"}`,
                    background:
                      filter === chip.value
                        ? `${chip.color}18`
                        : "transparent",
                    color: filter === chip.value ? chip.color : "var(--muted)",
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 150ms",
                  }}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{
                    borderBottom: "1px solid var(--border)",
                    background: "var(--surf2)",
                  }}
                >
                  {["Região", "Cultura", "Risco", "Umidade", "Temperatura", "Recomendação"].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          padding: "10px 16px",
                          textAlign: "left",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--muted)",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr
                    key={r.id}
                    role="link"
                    tabIndex={0}
                    aria-label={`Abrir detalhes de ${r.nome}`}
                    onClick={() => router.push(`/dashboard/regiao/${r.id}`)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        router.push(`/dashboard/regiao/${r.id}`);
                      }
                    }}
                    onMouseEnter={() => setHoveredRow(r.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      borderBottom: "1px solid var(--border)",
                      cursor: "pointer",
                      background:
                        hoveredRow === r.id
                          ? "rgba(52,211,153,0.04)"
                          : "transparent",
                      transition: "background 120ms",
                      borderLeft: `3px solid ${sevColor[r.severidade]}`,
                    }}
                  >
                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      {r.nome}
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: 13,
                        color: "var(--muted)",
                      }}
                    >
                      {r.cultura}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          background: `${sevColor[r.severidade]}18`,
                          color: sevColor[r.severidade],
                          border: `1px solid ${sevColor[r.severidade]}40`,
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {r.severidade}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: 14,
                        fontFamily: "DM Mono, monospace",
                        color:
                          r.umidadeTrend === "↓↓"
                            ? "var(--red)"
                            : r.umidadeTrend === "↓"
                            ? "var(--amber)"
                            : "var(--green)",
                      }}
                    >
                      {r.umidade}{" "}
                      <span style={{ fontSize: 12 }}>{r.umidadeTrend}</span>
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: 14,
                        fontFamily: "DM Mono, monospace",
                        color:
                          r.tempTrend === "↑↑"
                            ? "var(--red)"
                            : r.tempTrend === "↑"
                            ? "var(--amber)"
                            : "var(--text)",
                      }}
                    >
                      {r.temp}{" "}
                      <span style={{ fontSize: 12 }}>{r.tempTrend}</span>
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: 13,
                        color: "var(--muted)",
                        maxWidth: 220,
                      }}
                    >
                      {r.acao}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bar chart */}
        <div
          style={{
            background: "var(--surf)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "24px",
          }}
        >
          <h2
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "var(--text)",
              marginBottom: 6,
            }}
          >
            Índice de risco médio — últimos 12 meses
          </h2>
          <p
            style={{
              fontSize: 12,
              color: "var(--muted)",
              marginBottom: 24,
              fontFamily: "DM Mono, monospace",
            }}
          >
            Escala 0–100 · Verde &lt; 55 · Âmbar 55–70 · Vermelho &gt; 70
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 10,
              height: 140,
            }}
          >
            {riskData.map((val, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  height: "100%",
                  justifyContent: "flex-end",
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    color: riskColor(val),
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {val}
                </span>
                <div
                  style={{
                    width: "100%",
                    height: `${(val / 100) * 110}px`,
                    background: riskColor(val),
                    borderRadius: "4px 4px 0 0",
                    opacity: 0.85,
                    transition: "opacity 150ms",
                    cursor: "default",
                    minHeight: 4,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "0.85";
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--muted)",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {meses[i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

