"use client";
import Link from "next/link";

const aiSteps = [
  {
    number: "01",
    title: "Dados espaciais",
    description:
      "Imagens do Sentinel-2 oferecem bandas espectrais para observar a vegetação e a presença de umidade.",
  },
  {
    number: "02",
    title: "Contexto agrícola",
    description:
      "O cenário combina NDMI, clima, cultura plantada, localização e histórico regional.",
  },
  {
    number: "03",
    title: "Análise por IA",
    description:
      "Um modelo conceitual identifica padrões, estima a severidade e prioriza as áreas que exigem atenção.",
  },
  {
    number: "04",
    title: "Ação acessível",
    description:
      "O resultado vira alerta visual, recomendação preventiva e mensagem que poderia chegar por SMS.",
  },
];

const insights = [
  {
    number: "01",
    title: "Tendência de umidade",
    description:
      "A queda contínua do NDMI pode sinalizar estresse hídrico antes de sintomas visíveis na lavoura.",
    color: "var(--cyan)",
  },
  {
    number: "02",
    title: "Priorização regional",
    description:
      "Áreas classificadas como críticas devem receber inspeção e recursos antes das regiões estáveis.",
    color: "var(--red)",
  },
  {
    number: "03",
    title: "Risco combinado",
    description:
      "Baixa umidade associada a temperaturas elevadas aumenta a probabilidade de perdas agrícolas.",
    color: "var(--amber)",
  },
  {
    number: "04",
    title: "Ação antecipada",
    description:
      "Alertas preventivos apoiam o planejamento da irrigação e uma resposta mais rápida do produtor.",
    color: "#a78bfa",
  },
];

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Hero */}
      <section
        className="fade-in"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px 60px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 500,
            background:
              "radial-gradient(ellipse, rgba(52,211,153,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 999,
            border: "1px solid var(--border)",
            background: "var(--surf)",
            fontSize: 11,
            color: "var(--cyan)",
            fontWeight: 500,
            marginBottom: 36,
            fontFamily: "DM Mono, monospace",
            letterSpacing: "0.06em",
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
          PROTÓTIPO FUNCIONAL · DADOS SIMULADOS
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(56px, 9vw, 100px)",
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: "var(--text)",
            marginBottom: 28,
          }}
        >
          AgroSat{" "}
          <span style={{ color: "var(--cyan)" }}>Alert</span>
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: "clamp(20px, 2.5vw, 26px)",
            fontWeight: 300,
            color: "var(--text)",
            maxWidth: 640,
            lineHeight: 1.45,
            marginBottom: 18,
          }}
        >
          Inteligência espacial para a agricultura familiar brasileira
        </p>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 16,
            color: "var(--muted)",
            maxWidth: 520,
            lineHeight: 1.75,
            marginBottom: 52,
          }}
        >
          Demonstra como dados do programa Copernicus podem apoiar a antecipação
          de riscos de seca, enchente e pragas na agricultura familiar.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link
            href="/dashboard"
            style={{
              padding: "15px 36px",
              borderRadius: 10,
              background: "var(--cyan)",
              color: "var(--dark)",
              fontWeight: 700,
              fontSize: 16,
              textDecoration: "none",
              transition: "all 150ms",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.opacity = "0.88";
              el.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.opacity = "1";
              el.style.transform = "scale(1)";
            }}
          >
            Acessar Dashboard →
          </Link>
          <Link
            href="/sms"
            style={{
              padding: "15px 36px",
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: "var(--surf)",
              color: "var(--text)",
              fontWeight: 500,
              fontSize: 16,
              textDecoration: "none",
              transition: "all 150ms",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--cyan)";
              el.style.color = "var(--cyan)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border)";
              el.style.color = "var(--text)";
            }}
          >
            📱 Ver canal SMS
          </Link>
        </div>

        <p className="prototype-note">
          Projeto acadêmico FIAP · cenários e indicadores demonstrativos
        </p>
      </section>

      {/* Problema e solução */}
      <section
        style={{
          padding: "72px 24px",
          borderTop: "1px solid var(--border)",
          background: "rgba(255,255,255,0.012)",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {[
            {
              eyebrow: "O PROBLEMA",
              title: "Informação existe, mas nem sempre chega de forma útil ao campo.",
              description:
                "Pequenos produtores são especialmente vulneráveis a secas, excesso de água e mudanças rápidas do clima. Dados espaciais podem ajudar, mas sua leitura costuma exigir conhecimento técnico e conectividade.",
              color: "var(--red)",
            },
            {
              eyebrow: "A SOLUÇÃO PROPOSTA",
              title: "Transformar sinais do espaço em decisões simples e antecipadas.",
              description:
                "O AgroSat organiza indicadores agrícolas por região e severidade, demonstra recomendações geradas por IA e prevê alertas por SMS para ampliar o acesso em áreas com internet limitada.",
              color: "var(--cyan)",
            },
          ].map((item) => (
            <article
              key={item.eyebrow}
              style={{
                padding: "34px",
                border: "1px solid var(--border)",
                borderRadius: 16,
                background: "var(--surf)",
                borderTop: `3px solid ${item.color}`,
              }}
            >
              <div
                style={{
                  color: item.color,
                  fontSize: 11,
                  fontFamily: "DM Mono, monospace",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: 18,
                }}
              >
                {item.eyebrow}
              </div>
              <h2
                style={{
                  fontSize: "clamp(22px, 3vw, 30px)",
                  lineHeight: 1.25,
                  letterSpacing: "-0.025em",
                  marginBottom: 18,
                }}
              >
                {item.title}
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: 15 }}>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Conexão com IA */}
      <section style={{ padding: "84px 24px" }}>
        <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ maxWidth: 720, marginBottom: 42 }}>
            <div
              style={{
                color: "var(--cyan)",
                fontSize: 11,
                fontFamily: "DM Mono, monospace",
                fontWeight: 700,
                letterSpacing: "0.12em",
                marginBottom: 14,
              }}
            >
              CONEXÃO COM INTELIGÊNCIA ARTIFICIAL
            </div>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 48px)",
                letterSpacing: "-0.035em",
                lineHeight: 1.12,
                marginBottom: 18,
              }}
            >
              Do pixel do satélite à recomendação no campo
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.75 }}>
              A IA é apresentada como uma evolução projetada do protótipo: ela
              cruzaria sinais ambientais e contexto agrícola para converter dados
              complexos em uma classificação de risco compreensível.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {aiSteps.map((step) => (
              <article
                key={step.number}
                style={{
                  padding: "28px 24px",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  background: "var(--surf)",
                }}
              >
                <div
                  style={{
                    color: "var(--cyan)",
                    fontFamily: "DM Mono, monospace",
                    fontSize: 13,
                    marginBottom: 28,
                  }}
                >
                  {step.number}
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>{step.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <p
            style={{
              marginTop: 20,
              padding: "14px 18px",
              borderRadius: 10,
              border: "1px solid var(--border)",
              color: "var(--muted)",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "var(--text)" }}>Escopo acadêmico:</strong>{" "}
            nesta versão, os resultados são simulados para validar a experiência e
            a aplicabilidade da proposta. Não há um modelo de IA treinado em produção.
          </p>
        </div>
      </section>

      {/* Quatro insights */}
      <section
        style={{
          padding: "84px 24px",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          background: "rgba(52,211,153,0.025)",
        }}
      >
        <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 24,
              alignItems: "end",
              flexWrap: "wrap",
              marginBottom: 38,
            }}
          >
            <div>
              <div
                style={{
                  color: "var(--cyan)",
                  fontSize: 11,
                  fontFamily: "DM Mono, monospace",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: 14,
                }}
              >
                QUATRO INSIGHTS
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 5vw, 48px)",
                  letterSpacing: "-0.035em",
                  lineHeight: 1.12,
                }}
              >
                O que a análise permite perceber
              </h2>
            </div>
            <span
              style={{
                color: "var(--muted)",
                fontSize: 12,
                fontFamily: "DM Mono, monospace",
              }}
            >
              CENÁRIOS DEMONSTRATIVOS
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {insights.map((insight) => (
              <article
                key={insight.number}
                style={{
                  padding: "28px 24px",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  background: "var(--bg)",
                  borderLeft: `3px solid ${insight.color}`,
                }}
              >
                <div
                  style={{
                    color: insight.color,
                    fontFamily: "DM Mono, monospace",
                    fontSize: 12,
                    marginBottom: 22,
                  }}
                >
                  INSIGHT {insight.number}
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>{insight.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>
                  {insight.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inovação e ODS */}
      <section style={{ padding: "84px 24px" }}>
        <div
          style={{
            width: "100%",
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 36,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                color: "var(--cyan)",
                fontSize: 11,
                fontFamily: "DM Mono, monospace",
                fontWeight: 700,
                letterSpacing: "0.12em",
                marginBottom: 14,
              }}
            >
              INOVAÇÃO E IMPACTO
            </div>
            <h2
              style={{
                fontSize: "clamp(30px, 5vw, 44px)",
                letterSpacing: "-0.035em",
                lineHeight: 1.15,
                marginBottom: 18,
              }}
            >
              Tecnologia espacial com alcance social
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 15 }}>
              A proposta conecta sensoriamento remoto, IA e comunicação de baixa
              conectividade. O diferencial não está apenas em detectar riscos, mas
              em traduzir a análise para pequenos produtores por uma interface clara
              e por um canal de SMS demonstrativo.
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: 12,
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
                marginBottom: 16,
              }}
            >
              OBJETIVOS DE DESENVOLVIMENTO SUSTENTÁVEL
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                ["ODS 2", "Agricultura sustentável"],
                ["ODS 8", "Crescimento econômico"],
                ["ODS 9", "Inovação e infraestrutura"],
                ["ODS 13", "Ação climática"],
              ].map(([number, label]) => (
                <div
                  key={number}
                  style={{
                    flex: "1 1 200px",
                    padding: "17px 18px",
                    border: "1px solid var(--border)",
                    borderRadius: 10,
                    background: "var(--surf)",
                  }}
                >
                  <strong style={{ color: "var(--cyan)", marginRight: 8 }}>
                    {number}
                  </strong>
                  <span style={{ color: "var(--muted)", fontSize: 13 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          padding: "0 24px 72px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
            width: "100%",
            maxWidth: 900,
          }}
        >
          {[
            {
              value: "8",
              label: "regiões demonstrativas no painel",
              color: "var(--cyan)",
            },
            {
              value: "3",
              label: "níveis de severidade para priorização",
              color: "var(--amber)",
            },
            {
              value: "14 dias",
              label: "de horizonte no cenário de previsão",
              color: "var(--red)",
            },
          ].map((stat) => (
            <div
              key={stat.value}
              style={{
                background: "var(--surf)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                padding: "28px 26px",
                borderLeft: `4px solid ${stat.color}`,
                transition: "transform 200ms",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
              }}
            >
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: stat.color,
                  fontFamily: "DM Mono, monospace",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  marginBottom: 12,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "20px 24px",
          textAlign: "center",
          borderTop: "1px solid var(--border)",
          color: "var(--muted)",
          fontSize: 13,
        }}
      >
        © 2026 AgroSat Alert
      </footer>
    </main>
  );
}

