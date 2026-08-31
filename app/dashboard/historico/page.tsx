"use client";
import { useState } from "react";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const alertas = [
  { mes: "Jan/26", regiao: "Montes Claros, MG",  tipo: "Seca extrema",         severidade: "CRÍTICO" as Severity, resultado: "Seguro rural acionado" },
  { mes: "Jan/26", regiao: "Ribeirão Preto, SP",  tipo: "Déficit hídrico",       severidade: "CRÍTICO" as Severity, resultado: "Proagro acionado" },
  { mes: "Jan/26", regiao: "Petrolina, PE",        tipo: "Estresse hídrico",      severidade: "ATENÇÃO" as Severity, resultado: "Irrigação reajustada" },
  { mes: "Fev/26", regiao: "Bauru, SP",            tipo: "Déficit leve",          severidade: "ATENÇÃO" as Severity, resultado: "Monitoramento intensificado" },
  { mes: "Fev/26", regiao: "Ponta Grossa, PR",     tipo: "Frente fria",           severidade: "ATENÇÃO" as Severity, resultado: "Cobertura protetora aplicada" },
  { mes: "Mar/26", regiao: "Campinas, SP",          tipo: "Normal",                severidade: "NORMAL"  as Severity, resultado: "Sem ocorrências" },
  { mes: "Mar/26", regiao: "Londrina, PR",          tipo: "Ferrugem asiática",     severidade: "ATENÇÃO" as Severity, resultado: "Fungicida aplicado" },
  { mes: "Mar/26", regiao: "Pelotas, RS",           tipo: "Normal",                severidade: "NORMAL"  as Severity, resultado: "Sem ocorrências" },
  { mes: "Abr/26", regiao: "Ponta Grossa, PR",     tipo: "Geada leve",            severidade: "ATENÇÃO" as Severity, resultado: "Prejuízo mínimo" },
  { mes: "Abr/26", regiao: "Montes Claros, MG",    tipo: "Seca severa",           severidade: "CRÍTICO" as Severity, resultado: "EMATER-MG acionada" },
  { mes: "Mai/26", regiao: "Montes Claros, MG",    tipo: "Seca severa",           severidade: "CRÍTICO" as Severity, resultado: "Seguro ativado" },
  { mes: "Mai/26", regiao: "Ribeirão Preto, SP",   tipo: "Déficit hídrico",       severidade: "ATENÇÃO" as Severity, resultado: "Em monitoramento" },
  { mes: "Jun/26", regiao: "Montes Claros, MG",    tipo: "Seca extrema",          severidade: "CRÍTICO" as Severity, resultado: "Ativo — em andamento" },
  { mes: "Jun/26", regiao: "Ribeirão Preto, SP",   tipo: "Déficit crítico",       severidade: "CRÍTICO" as Severity, resultado: "Ativo — emergencial" },
  { mes: "Jun/26", regiao: "Bauru, SP",             tipo: "Déficit hídrico",       severidade: "ATENÇÃO" as Severity, resultado: "Ativo" },
  { mes: "Jun/26", regiao: "Ponta Grossa, PR",     tipo: "Atenção hídrica",       severidade: "ATENÇÃO" as Severity, resultado: "Ativo" },
  { mes: "Jun/26", regiao: "Petrolina, PE",         tipo: "Estresse hídrico",      severidade: "ATENÇÃO" as Severity, resultado: "Ativo" },
];

const sevColor: Record<Severity, string> = {
  CRÍTICO: "var(--red)",
  ATENÇÃO: "var(--amber)",
  NORMAL:  "var(--green)",
};

const meses = ["Jan/26", "Fev/26", "Mar/26", "Abr/26", "Mai/26", "Jun/26"];

export default function Historico() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [filterMes, setFilterMes] = useState<string>("TODOS");

  const filtered =
    filterMes === "TODOS" ? alertas : alertas.filter((a) => a.mes === filterMes);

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
        <div style={{ marginBottom: 28 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            Histórico de Alertas
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Janeiro – Junho 2026 · {alertas.length} eventos registrados
          </p>
        </div>

        {/* Filter chips */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {["TODOS", ...meses].map((m) => (
            <button
              key={m}
              onClick={() => setFilterMes(m)}
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                border: `1px solid ${filterMes === m ? "var(--cyan)" : "var(--border)"}`,
                background: filterMes === m ? "rgba(52,211,153,0.1)" : "transparent",
                color: filterMes === m ? "var(--cyan)" : "var(--muted)",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "DM Mono, monospace",
                cursor: "pointer",
                transition: "all 150ms",
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Table */}
        <div
          style={{
            background: "var(--surf)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{
                    borderBottom: "1px solid var(--border)",
                    background: "var(--surf2)",
                  }}
                >
                  {["Mês", "Região", "Tipo de Alerta", "Severidade", "Resultado"].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          padding: "10px 18px",
                          textAlign: "left",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--muted)",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          fontFamily: "DM Mono, monospace",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => {
                  const color = sevColor[a.severidade];
                  return (
                    <tr
                      key={i}
                      onMouseEnter={() => setHoveredRow(i)}
                      onMouseLeave={() => setHoveredRow(null)}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background:
                          hoveredRow === i
                            ? "rgba(52,211,153,0.03)"
                            : "transparent",
                        transition: "background 120ms",
                        borderLeft: `3px solid ${color}`,
                      }}
                    >
                      <td
                        style={{
                          padding: "12px 18px",
                          fontSize: 13,
                          color: "var(--muted)",
                          fontFamily: "DM Mono, monospace",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {a.mes}
                      </td>
                      <td
                        style={{
                          padding: "12px 18px",
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--text)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {a.regiao}
                      </td>
                      <td
                        style={{
                          padding: "12px 18px",
                          fontSize: 13,
                          color: "var(--muted)",
                        }}
                      >
                        {a.tipo}
                      </td>
                      <td style={{ padding: "12px 18px" }}>
                        <span
                          style={{
                            padding: "3px 9px",
                            borderRadius: 5,
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.06em",
                            background: `${color}18`,
                            color: color,
                            border: `1px solid ${color}40`,
                            fontFamily: "DM Mono, monospace",
                          }}
                        >
                          {a.severidade}
                        </span>
                      </td>
                      <td
                        style={{
                          padding: "12px 18px",
                          fontSize: 13,
                          color:
                            a.resultado.startsWith("Ativo")
                              ? color
                              : "var(--muted)",
                          fontWeight: a.resultado.startsWith("Ativo") ? 600 : 400,
                        }}
                      >
                        {a.resultado}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

