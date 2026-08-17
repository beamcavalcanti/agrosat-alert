"use client";
import Link from "next/link";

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
          COPERNICUS SENTINEL-2 · DADOS AO VIVO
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
          Antecipa riscos de seca, enchente e praga com 7–14 dias de
          antecedência usando dados satelitais gratuitos do programa Copernicus
          da ESA.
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
              value: "3,9 mi",
              label: "estabelecimentos de agricultura familiar no Brasil",
              color: "var(--cyan)",
            },
            {
              value: "R$ 287bi",
              label: "em perdas agrícolas nos últimos 10 anos",
              color: "var(--amber)",
            },
            {
              value: "95%",
              label: "dos produtores familiares sem sistema de irrigação",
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
