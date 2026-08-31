"use client";
import Link from "next/link";


export default function SmsPage() {
  return (
    <div
      className="sms-page"
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        gap: 56,
        flexWrap: "wrap",
      }}
    >
      {/* iPhone mockup */}
      <div
        className="fade-in sms-phone"
        style={{
          width: 375,
          height: 812,
          borderRadius: 50,
          background: "#0d0d0d",
          boxShadow:
            "0 0 0 2px #2a2a2a, 0 0 0 4px #1a1a1a, 0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(52,211,153,0.06)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 150,
            height: 28,
            background: "#0d0d0d",
            borderRadius: "0 0 20px 20px",
            zIndex: 10,
          }}
        />

        {/* Status bar */}
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 24px 6px",
            background: "#111",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#fff",
              fontFamily: "DM Mono, monospace",
            }}
          >
            9:41
          </span>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "#fff" }}>▲▲▲</span>
            <span style={{ fontSize: 11, color: "#fff" }}>WiFi</span>
            <span style={{ fontSize: 11, color: "#fff" }}>▮▮▮</span>
          </div>
        </div>

        {/* Chat header */}
        <div
          style={{
            padding: "10px 16px 10px",
            background: "#111",
            borderBottom: "1px solid #222",
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--cyan), #059669)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 15,
              color: "#071410",
              flexShrink: 0,
            }}
          >
            A
          </div>
          <div>
            <div
              style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}
            >
              AgroSat Alert
            </div>
            <div
              style={{
                fontSize: 11,
                color: "var(--cyan)",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span
                className="pulse-dot"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--cyan)",
                  display: "inline-block",
                }}
              />
              online · alertas ativos
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            background: "#0d0d0d",
          }}
        >
          {/* Date separator */}
          <div
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "#555",
              margin: "4px 0 8px",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Hoje, 06:15
          </div>

          {/* Incoming: critical alert */}
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                maxWidth: "85%",
                background: "#1a1a1a",
                borderRadius: "16px 16px 16px 4px",
                padding: "14px 14px 12px",
                borderLeft: "3px solid var(--red)",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "var(--red)",
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  marginBottom: 8,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                🔴 ALERTA CRÍTICO · AGROSAT
              </div>
              <div
                style={{ fontSize: 13, color: "#eee", lineHeight: 1.6, marginBottom: 10 }}
              >
                <b>Região:</b> Ribeirão Preto, SP
                <br />
                <b>Déficit hídrico:</b> 62% ↑↑
                <br />
                <b>Duração:</b> 12 dias contínuos
                <br />
                <b>Cultura em risco:</b> Cana-de-açúcar
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--muted)",
                  marginBottom: 8,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Ações recomendadas:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {[
                  "✅ Suspender plantio",
                  "✅ Acionar irrigação",
                  "✅ Contatar seguro rural",
                ].map((a) => (
                  <div
                    key={a}
                    style={{
                      fontSize: 12,
                      color: "var(--green)",
                      background: "rgba(34,197,94,0.08)",
                      padding: "4px 8px",
                      borderRadius: 6,
                    }}
                  >
                    {a}
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 11,
                  color: "var(--cyan)",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                agrosat.app/alerta/rib
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: 10,
                  color: "#444",
                  marginTop: 6,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                06:15
              </div>
            </div>
          </div>

          {/* Outgoing */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div
              style={{
                maxWidth: "72%",
                background: "#1b3a2a",
                borderRadius: "16px 16px 4px 16px",
                padding: "11px 14px",
                border: "1px solid rgba(52,211,153,0.2)",
              }}
            >
              <div style={{ fontSize: 13, color: "#ddd", lineHeight: 1.5 }}>
                Entendido. Quando vem o próximo alerta?
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: 10,
                  color: "#558868",
                  marginTop: 5,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                06:17 ✓✓
              </div>
            </div>
          </div>

          {/* Incoming: next alert info */}
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                maxWidth: "80%",
                background: "#1a1a1a",
                borderRadius: "16px 16px 16px 4px",
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: 13, color: "#eee", lineHeight: 1.6 }}>
                Próximo alerta amanhã às 06h. Monitoramento ativo 24h.
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: 10,
                  color: "#444",
                  marginTop: 6,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                06:17
              </div>
            </div>
          </div>

          {/* Date separator */}
          <div
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "#555",
              margin: "8px 0",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Hoje, 06:15 · D+1
          </div>

          {/* Incoming: amber update */}
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                maxWidth: "85%",
                background: "#1a1a1a",
                borderRadius: "16px 16px 16px 4px",
                padding: "14px 14px 12px",
                borderLeft: "3px solid var(--amber)",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "var(--amber)",
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  marginBottom: 8,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                📊 ATUALIZAÇÃO D+1 · AGROSAT
              </div>
              <div style={{ fontSize: 13, color: "#eee", lineHeight: 1.65 }}>
                <b>Umidade:</b>{" "}
                <span style={{ color: "var(--red)", fontFamily: "DM Mono, monospace" }}>
                  26%
                </span>{" "}
                (piorou)
                <br />
                <b>Temperatura:</b>{" "}
                <span style={{ color: "var(--amber)", fontFamily: "DM Mono, monospace" }}>
                  35°C
                </span>{" "}
                ↑
                <br />
                <b>Status:</b>{" "}
                <span style={{ color: "var(--red)" }}>Crítico persistente</span>
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: 10,
                  color: "#444",
                  marginTop: 8,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                06:15
              </div>
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div
          style={{
            padding: "10px 12px 24px",
            background: "#111",
            borderTop: "1px solid #222",
            display: "flex",
            gap: 8,
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              flex: 1,
              background: "#1e1e1e",
              border: "1px solid #333",
              borderRadius: 22,
              padding: "10px 16px",
              fontSize: 13,
              color: "#555",
            }}
          >
            Responder...
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "var(--cyan)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "default",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "var(--dark)", fontWeight: 700, fontSize: 16 }}>
              ↑
            </span>
          </div>
        </div>
      </div>

      {/* Info panel */}
      <div
        className="fade-in sms-info"
        style={{
          maxWidth: 400,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Back button */}
        <Link
          href="/dashboard"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "9px 18px",
            borderRadius: 8,
            border: "1px solid var(--border)",
            background: "var(--surf)",
            color: "var(--muted)",
            fontSize: 14,
            fontWeight: 500,
            textDecoration: "none",
            alignSelf: "flex-start",
            transition: "all 150ms",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = "var(--cyan)";
            el.style.borderColor = "var(--cyan)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = "var(--muted)";
            el.style.borderColor = "var(--border)";
          }}
        >
          ← Voltar ao Dashboard
        </Link>

        {/* Title */}
        <div>
          <h1
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.025em",
              marginBottom: 10,
            }}
          >
            Canal SMS do agricultor
          </h1>
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7 }}>
            Demonstração de alertas simplificados para envio direto ao produtor
            via SMS. O canal foi pensado para funcionar sem internet ou
            smartphone, com linguagem acessível e ações práticas.
          </p>
        </div>

        {/* Info cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            {
              icon: "📡",
              title: "Cobertura total",
              desc: "Funciona em qualquer celular, inclusive sem smartphone ou internet.",
              color: "var(--cyan)",
            },
            {
              icon: "✏️",
              title: "Linguagem simples",
              desc: "Mensagens adaptadas para agricultores familiares com informações essenciais.",
              color: "var(--green)",
            },
            {
              icon: "🕕",
              title: "Fluxo de atualização",
              desc: "No produto proposto, os alertas seriam consolidados diariamente a partir de dados processados.",
              color: "var(--amber)",
            },
            {
              icon: "⚠️",
              title: "Integração planejada",
              desc: "Uma evolução futura poderia encaminhar situações críticas a serviços e órgãos parceiros.",
              color: "var(--red)",
            },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: "var(--surf)",
                border: "1px solid var(--border)",
                borderLeft: `4px solid ${card.color}`,
                borderRadius: 12,
                padding: "16px 18px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
                transition: "transform 150ms",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateX(3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateX(0)";
              }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{card.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: 4,
                  }}
                >
                  {card.title}
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.55 }}>
                  {card.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

