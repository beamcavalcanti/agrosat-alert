"use client";
import { useState } from "react";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

const regioesList = [
  { id: "ribeirao-preto", nome: "Ribeirão Preto, SP", cultura: "Cana / Soja" },
  { id: "bauru",          nome: "Bauru, SP",          cultura: "Milho / Soja" },
  { id: "campinas",       nome: "Campinas, SP",       cultura: "Horticultura" },
  { id: "ponta-grossa",   nome: "Ponta Grossa, PR",   cultura: "Trigo / Soja" },
  { id: "pelotas",        nome: "Pelotas, RS",        cultura: "Arroz" },
  { id: "montes-claros",  nome: "Montes Claros, MG",  cultura: "Feijão / Milho" },
  { id: "londrina",       nome: "Londrina, PR",       cultura: "Soja" },
  { id: "petrolina",      nome: "Petrolina, PE",      cultura: "Uva / Manga" },
];

const canais = ["Dashboard", "SMS", "WhatsApp", "E-mail"];
const frequencias = ["6h", "12h", "24h"];

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "var(--surf)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "24px 28px",
      }}
    >
      <div style={{ marginBottom: 20 }}>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 4,
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontSize: 13, color: "var(--muted)" }}>{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
}

export default function Config() {
  const [regioes, setRegioes] = useState<Record<string, boolean>>(
    Object.fromEntries(regioesList.map((r) => [r.id, true]))
  );
  const [canaisAtivos, setCanaisAtivos] = useState<Record<string, boolean>>({
    Dashboard: true,
    SMS: true,
    WhatsApp: true,
    "E-mail": true,
  });
  const [freq, setFreq] = useState("12h");
  const [umidadeLimite, setUmidadeLimite] = useState(30);
  const [tempLimite, setTempLimite] = useState(35);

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
          maxWidth: 900,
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
            Configurações
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Preferências de monitoramento e alertas
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Regiões Monitoradas */}
          <SectionCard
            title="Regiões Monitoradas"
            subtitle="Ative ou desative o monitoramento por região"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {regioesList.map((r) => (
                <button
                  type="button"
                  aria-pressed={regioes[r.id]}
                  key={r.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: "var(--surf2)",
                    border: "1px solid var(--border)",
                    transition: "background 150ms",
                    cursor: "pointer",
                    width: "100%",
                    textAlign: "left",
                  }}
                  onClick={() =>
                    setRegioes((prev) => ({ ...prev, [r.id]: !prev[r.id] }))
                  }
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(52,211,153,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--surf2)";
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: 2,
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
                      {r.cultura}
                    </div>
                  </div>
                  {/* Toggle */}
                  <div
                    style={{
                      width: 44,
                      height: 24,
                      borderRadius: 12,
                      background: regioes[r.id]
                        ? "var(--cyan)"
                        : "var(--border)",
                      position: "relative",
                      transition: "background 200ms",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: "white",
                        position: "absolute",
                        top: 3,
                        left: regioes[r.id] ? 23 : 3,
                        transition: "left 200ms",
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Canais de Alerta */}
          <SectionCard
            title="Canais de Alerta"
            subtitle="Escolha como receber notificações de alerta"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: 12,
              }}
            >
              {canais.map((canal) => (
                <button
                  type="button"
                  aria-pressed={canaisAtivos[canal]}
                  key={canal}
                  onClick={() =>
                    setCanaisAtivos((prev) => ({
                      ...prev,
                      [canal]: !prev[canal],
                    }))
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 8,
                    background: canaisAtivos[canal]
                      ? "rgba(52,211,153,0.08)"
                      : "var(--surf2)",
                    border: `1px solid ${canaisAtivos[canal] ? "var(--cyan)" : "var(--border)"}`,
                    cursor: "pointer",
                    transition: "all 150ms",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      border: `2px solid ${canaisAtivos[canal] ? "var(--cyan)" : "var(--muted)"}`,
                      background: canaisAtivos[canal]
                        ? "var(--cyan)"
                        : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 150ms",
                    }}
                  >
                    {canaisAtivos[canal] && (
                      <span style={{ color: "var(--dark)", fontSize: 11, fontWeight: 700 }}>
                        ✓
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: canaisAtivos[canal]
                        ? "var(--text)"
                        : "var(--muted)",
                    }}
                  >
                    {canal}
                  </span>
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Frequência de Atualização */}
          <SectionCard
            title="Frequência de Atualização"
            subtitle="Intervalo entre verificações de novos dados satelitais"
          >
            <div style={{ display: "flex", gap: 12 }}>
              {frequencias.map((f) => (
                <button
                  key={f}
                  onClick={() => setFreq(f)}
                  style={{
                    padding: "10px 24px",
                    borderRadius: 8,
                    border: `1px solid ${freq === f ? "var(--cyan)" : "var(--border)"}`,
                    background:
                      freq === f ? "rgba(52,211,153,0.1)" : "var(--surf2)",
                    color: freq === f ? "var(--cyan)" : "var(--muted)",
                    fontSize: 15,
                    fontWeight: freq === f ? 700 : 400,
                    fontFamily: "DM Mono, monospace",
                    cursor: "pointer",
                    transition: "all 150ms",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <p
              style={{
                fontSize: 12,
                color: "var(--muted)",
                marginTop: 12,
                fontFamily: "DM Mono, monospace",
              }}
            >
              Frequência atual: a cada {freq} · próxima verificação em{" "}
              {freq === "6h" ? "03:42" : freq === "12h" ? "09:42" : "21:42"}
            </p>
          </SectionCard>

          {/* Limites de Alerta */}
          <SectionCard
            title="Limites de Alerta"
            subtitle="Defina os limiares para disparo de alertas automáticos"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {/* Umidade crítica */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      Umidade Crítica
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginLeft: 8,
                      }}
                    >
                      — abaixo deste valor dispara alerta CRÍTICO
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: "var(--red)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {umidadeLimite}%
                  </span>
                </div>
                <input
                  aria-label="Limite de umidade crítica"
                  type="range"
                  min={10}
                  max={60}
                  value={umidadeLimite}
                  onChange={(e) => setUmidadeLimite(Number(e.target.value))}
                  style={{
                    width: "100%",
                    accentColor: "var(--red)",
                    cursor: "pointer",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: "var(--muted)",
                    fontFamily: "DM Mono, monospace",
                    marginTop: 4,
                  }}
                >
                  <span>10%</span>
                  <span>60%</span>
                </div>
              </div>

              {/* Temperatura crítica */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      Temperatura Crítica
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginLeft: 8,
                      }}
                    >
                      — acima deste valor dispara alerta de calor
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: "var(--amber)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {tempLimite}°C
                  </span>
                </div>
                <input
                  aria-label="Limite de temperatura crítica"
                  type="range"
                  min={25}
                  max={45}
                  value={tempLimite}
                  onChange={(e) => setTempLimite(Number(e.target.value))}
                  style={{
                    width: "100%",
                    accentColor: "var(--amber)",
                    cursor: "pointer",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: "var(--muted)",
                    fontFamily: "DM Mono, monospace",
                    marginTop: 4,
                  }}
                >
                  <span>25°C</span>
                  <span>45°C</span>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </main>
    </div>
  );
}

