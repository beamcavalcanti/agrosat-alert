"use client";
import Link from "next/link";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO";

const criticos = [
  {
    id: "montes-claros",
    regiao: "Montes Claros, MG",
    titulo: "Seca extrema · déficit hídrico 78%",
    sub: "Cenário de baixa umidade indicado por NDMI. Risco demonstrativo para a safra de feijão.",
    recomendacao: "Acionar seguro rural urgente · Suspender todo plantio · Contatar EMATER-MG",
    timestamp: "Hoje · 06:15",
    severidade: "CRÍTICO" as Severity,
  },
  {
    id: "ribeirao-preto",
    regiao: "Ribeirão Preto, SP",
    titulo: "Déficit hídrico severo · umidade 28%",
    sub: "Risco imediato para cana-de-açúcar. Tendência de queda acentuada nos próximos 7 dias.",
    recomendacao: "Suspender plantio imediatamente · Acionar irrigação emergencial · Contatar Proagro",
    timestamp: "Hoje · 06:40",
    severidade: "CRÍTICO" as Severity,
  },
];

const atencao = [
  {
    id: "bauru",
    regiao: "Bauru, SP",
    titulo: "Umidade abaixo do ideal · milho em risco",
    sub: "Umidade 41%, abaixo do ideal para desenvolvimento do milho. Monitorar evolução nos próximos 7 dias.",
    recomendacao: "Adiar plantio por 72h · Monitorar diariamente · Avaliar irrigação suplementar",
    timestamp: "Hoje · 07:05",
    severidade: "ATENÇÃO" as Severity,
  },
  {
    id: "ponta-grossa",
    regiao: "Ponta Grossa, PR",
    titulo: "Déficit hídrico moderado · trigo e soja",
    sub: "Déficit hídrico moderado detectado. Avaliar necessidade de irrigação suplementar imediata.",
    recomendacao: "Avaliar irrigação suplementar · Checar previsão 7 dias · Adiar adubação de cobertura",
    timestamp: "Hoje · 07:22",
    severidade: "ATENÇÃO" as Severity,
  },
  {
    id: "petrolina",
    regiao: "Petrolina, PE",
    titulo: "Estresse hídrico em uva · irrigação crítica",
    sub: "Monitoramento de irrigação intenso necessário. Risco de estresse hídrico em parreiras de uva.",
    recomendacao: "Intensificar monitoramento · Checar gotejamento nas parreiras · Adiar poda de formação",
    timestamp: "Hoje · 07:48",
    severidade: "ATENÇÃO" as Severity,
  },
];

const sevColor = { CRÍTICO: "var(--red)", ATENÇÃO: "var(--amber)" };

function AlertCard({
  alert,
}: {
  alert: (typeof criticos)[0];
}) {
  const c = sevColor[alert.severidade];
  return (
    <div
      style={{
        background: "var(--surf)",
        border: "1px solid var(--border)",
        borderLeft: `4px solid ${c}`,
        borderRadius: 12,
        padding: "20px 24px",
        transition: "background 150ms",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "var(--surf2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "var(--surf)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 10,
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              padding: "3px 9px",
              borderRadius: 5,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.06em",
              background: `${c}18`,
              color: c,
              border: `1px solid ${c}40`,
              fontFamily: "DM Mono, monospace",
            }}
          >
            {alert.severidade}
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--text)",
            }}
          >
            {alert.regiao}
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            color: "var(--muted)",
            fontFamily: "DM Mono, monospace",
          }}
        >
          {alert.timestamp}
        </span>
      </div>

      <div
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: c,
          marginBottom: 6,
        }}
      >
        {alert.titulo}
      </div>
      <div
        style={{
          fontSize: 13,
          color: "var(--muted)",
          lineHeight: 1.6,
          marginBottom: 14,
        }}
      >
        {alert.sub}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: "var(--muted)",
            fontFamily: "DM Mono, monospace",
            padding: "8px 12px",
            background: "var(--surf2)",
            borderRadius: 8,
            flex: 1,
          }}
        >
          <span style={{ color: "var(--cyan)", marginRight: 6 }}>✦</span>
          {alert.recomendacao}
        </div>
        <Link
          href={`/dashboard/regiao/${alert.id}`}
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: c,
            textDecoration: "none",
            padding: "8px 14px",
            border: `1px solid ${c}40`,
            borderRadius: 8,
            background: `${c}10`,
            transition: "background 150ms",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${c}20`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${c}10`;
          }}
        >
          Ver Região →
        </Link>
      </div>
    </div>
  );
}

export default function Alertas() {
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 32,
            flexWrap: "wrap",
            gap: 12,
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
              Alertas Ativos
            </h1>
            <p
              style={{
                fontSize: 13,
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              Cenários demonstrativos · dados simulados a partir de índices Sentinel-2
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--red)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "var(--red)",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                2 Críticos
              </span>
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                background: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--amber)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "var(--amber)",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                3 Atenção
              </span>
            </div>
          </div>
        </div>

        {/* Críticos */}
        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "var(--red)",
                display: "inline-block",
              }}
            />
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "var(--red)",
                letterSpacing: "0.01em",
              }}
            >
              Críticos
            </h2>
            <span
              style={{
                fontSize: 12,
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              — requerem ação imediata
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {criticos.map((a) => (
              <AlertCard key={a.id} alert={a} />
            ))}
          </div>
        </div>

        {/* Atenção */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "var(--amber)",
                display: "inline-block",
              }}
            />
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "var(--amber)",
                letterSpacing: "0.01em",
              }}
            >
              Em Atenção
            </h2>
            <span
              style={{
                fontSize: 12,
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              — monitoramento intensificado
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {atencao.map((a) => (
              <AlertCard key={a.id} alert={a} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

