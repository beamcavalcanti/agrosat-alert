"use client";
import { useState } from "react";
import Link from "next/link";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const cidades = [
  { id: "ribeirao-preto", nome: "Ribeirão Preto", uf: "SP", sev: "CRÍTICO" as Severity, cx: 280, cy: 278 },
  { id: "montes-claros",  nome: "Montes Claros",  uf: "MG", sev: "CRÍTICO" as Severity, cx: 327, cy: 235 },
  { id: "petrolina",      nome: "Petrolina",      uf: "PE", sev: "ATENÇÃO" as Severity, cx: 372, cy: 148 },
  { id: "bauru",          nome: "Bauru",          uf: "SP", sev: "ATENÇÃO" as Severity, cx: 268, cy: 290 },
  { id: "ponta-grossa",   nome: "Ponta Grossa",   uf: "PR", sev: "ATENÇÃO" as Severity, cx: 254, cy: 322 },
  { id: "campinas",       nome: "Campinas",       uf: "SP", sev: "NORMAL"  as Severity, cx: 287, cy: 301 },
  { id: "londrina",       nome: "Londrina",       uf: "PR", sev: "NORMAL"  as Severity, cx: 248, cy: 305 },
  { id: "pelotas",        nome: "Pelotas",        uf: "RS", sev: "NORMAL"  as Severity, cx: 232, cy: 385 },
];

const sevColor: Record<Severity, string> = {
  CRÍTICO: "#ef4444",
  ATENÇÃO: "#f59e0b",
  NORMAL:  "#22c55e",
};

const brazilPath =
  "M 135,22 L 200,18 L 237,11 L 248,55 L 282,66 L 310,82 L 370,100 " +
  "L 429,133 L 395,199 L 372,276 L 339,309 L 305,320 L 271,331 " +
  "L 248,386 L 226,430 L 200,430 L 186,395 L 172,370 L 188,340 " +
  "L 172,310 L 164,282 L 170,250 L 162,230 L 158,200 L 148,176 " +
  "L 120,156 L 100,152 L 68,130 L 34,99 L 44,62 L 70,28 L 110,18 Z";

export default function Mapa() {
  const [hovered, setHovered] = useState<string | null>(null);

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
            Mapa de Risco
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Simulação visual de NDMI · cenários demonstrativos
          </p>
        </div>

        <div
          className="responsive-two-column"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Map container */}
          <div
            style={{
              background: "var(--surf)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: 24,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: "var(--muted)",
                  fontFamily: "DM Mono, monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Brasil · Regiões Monitoradas
              </span>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                }}
              >
                {(
                  [
                    { color: "#ef4444", label: "Crítico" },
                    { color: "#f59e0b", label: "Atenção" },
                    { color: "#22c55e", label: "Normal" },
                  ] as const
                ).map((l) => (
                  <div
                    key={l.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 12,
                      color: "var(--muted)",
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: l.color,
                      }}
                    />
                    {l.label}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "var(--dark)",
                borderRadius: 10,
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                padding: "16px 0",
              }}
            >
              <svg
                viewBox="0 0 450 445"
                style={{ width: "100%", maxWidth: 480, height: "auto" }}
              >
                {/* Brazil fill */}
                <path
                  d={brazilPath}
                  fill="#112119"
                  stroke="#1e3d2a"
                  strokeWidth="1.5"
                />

                {/* Risk heatmap blobs */}
                <ellipse cx={303} cy={260} rx={55} ry={45} fill="rgba(239,68,68,0.18)" />
                <ellipse cx={327} cy={230} rx={42} ry={38} fill="rgba(239,68,68,0.22)" />
                <ellipse cx={370} cy={148} rx={30} ry={25} fill="rgba(245,158,11,0.2)" />
                <ellipse cx={258} cy={310} rx={28} ry={22} fill="rgba(245,158,11,0.18)" />
                <ellipse cx={265} cy={300} rx={22} ry={18} fill="rgba(34,197,94,0.15)" />
                <ellipse cx={232} cy={383} rx={18} ry={15} fill="rgba(34,197,94,0.2)" />

                {/* City markers */}
                {cidades.map((c) => {
                  const color = sevColor[c.sev];
                  const isHov = hovered === c.id;
                  return (
                    <Link key={c.id} href={`/dashboard/regiao/${c.id}`}>
                      <g
                        style={{ cursor: "pointer" }}
                        onMouseEnter={() => setHovered(c.id)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        {/* Pulse ring */}
                        <circle
                          cx={c.cx}
                          cy={c.cy}
                          r={isHov ? 14 : 10}
                          fill={color}
                          opacity={0.15}
                          style={{ transition: "r 150ms" }}
                        />
                        {/* Dot */}
                        <circle
                          cx={c.cx}
                          cy={c.cy}
                          r={5}
                          fill={color}
                          stroke="rgba(7,20,16,0.7)"
                          strokeWidth={1.5}
                        />
                        {/* Label */}
                        <text
                          x={c.cx}
                          y={c.cy - 14}
                          textAnchor="middle"
                          fill={isHov ? color : "#6b8f78"}
                          fontSize={isHov ? 11 : 9}
                          fontFamily="DM Mono, monospace"
                          style={{ transition: "font-size 150ms, fill 150ms", userSelect: "none" }}
                        >
                          {c.nome}, {c.uf}
                        </text>
                      </g>
                    </Link>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Region list */}
          <div
            style={{
              background: "var(--surf)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <h2
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                Status por Região
              </h2>
            </div>
            <div style={{ padding: "8px 0" }}>
              {cidades.map((c) => {
                const color = sevColor[c.sev];
                return (
                  <Link
                    key={c.id}
                    href={`/dashboard/regiao/${c.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "10px 20px",
                        borderLeft: `3px solid ${hovered === c.id ? color : "transparent"}`,
                        background:
                          hovered === c.id
                            ? "rgba(52,211,153,0.04)"
                            : "transparent",
                        transition: "all 150ms",
                        cursor: "pointer",
                      }}
                      onMouseEnter={() => setHovered(c.id)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: "var(--text)",
                            marginBottom: 2,
                          }}
                        >
                          {c.nome}, {c.uf}
                        </div>
                      </div>
                      <span
                        style={{
                          padding: "3px 8px",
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
                        {c.sev}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

