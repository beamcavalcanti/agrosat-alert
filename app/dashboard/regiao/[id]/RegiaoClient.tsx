"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Topbar from "../../../components/Topbar";
import Sidebar from "../../../components/Sidebar";

type Severity = "CRÍTICO" | "ATENÇÃO" | "NORMAL";

const regiaoData: Record<
  string,
  {
    nome: string;
    uf: string;
    cultura: string;
    area: string;
    safra: string;
    severidade: Severity;
    umidade: string;
    umidadeTrend: string;
    temp: string;
    tempTrend: string;
    precipitacao: string;
    precTrend: string;
    deficit: string;
    deficitTrend: string;
    alertBanner: string;
    alertSub: string;
    acoes: string[];
    historico: Array<{ data: string; tipo: string; severidade: Severity }>;
    forecast: number[];
  }
> = {
  "ribeirao-preto": {
    nome: "Ribeirão Preto",
    uf: "SP",
    cultura: "Cana-de-açúcar / Soja",
    area: "142.000 ha",
    safra: "2025/2026",
    severidade: "CRÍTICO",
    umidade: "28%",
    umidadeTrend: "↓↓",
    temp: "34°C",
    tempTrend: "↑",
    precipitacao: "2mm",
    precTrend: "↓↓",
    deficit: "62%",
    deficitTrend: "↑↑",
    alertBanner: "ALERTA CRÍTICO ATIVO · Ribeirão Preto, SP",
    alertSub:
      "Cenário de déficit hídrico indicado por NDMI. Risco demonstrativo para cana-de-açúcar.",
    acoes: [
      "Suspender plantio imediatamente",
      "Acionar irrigação de emergência",
      "Contatar seguro rural (Proagro)",
      "Monitorar cultura a cada 48h",
    ],
    historico: [
      { data: "Jun/25", tipo: "Seca severa", severidade: "CRÍTICO" },
      { data: "Mai/25", tipo: "Atenção hídrica", severidade: "ATENÇÃO" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Alerta calor", severidade: "ATENÇÃO" },
      { data: "Jan/25", tipo: "Seca moderada", severidade: "ATENÇÃO" },
    ],
    forecast: [28, 26, 24, 22, 24, 27, 29, 31, 33, 34, 32, 30, 28, 27],
  },
  "bauru": {
    nome: "Bauru",
    uf: "SP",
    cultura: "Milho / Soja",
    area: "76.000 ha",
    safra: "2025/2026",
    severidade: "ATENÇÃO",
    umidade: "41%",
    umidadeTrend: "↓",
    temp: "31°C",
    tempTrend: "↑",
    precipitacao: "12mm",
    precTrend: "↓",
    deficit: "38%",
    deficitTrend: "↑",
    alertBanner: "ALERTA DE ATENÇÃO · Bauru, SP",
    alertSub:
      "Umidade abaixo do ideal para milho. Monitorar evolução nos próximos 7 dias.",
    acoes: [
      "Adiar plantio por 72h",
      "Monitorar umidade diariamente",
      "Avaliar irrigação suplementar",
      "Acompanhar previsão de chuva",
    ],
    historico: [
      { data: "Jun/25", tipo: "Atenção hídrica", severidade: "ATENÇÃO" },
      { data: "Mai/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Jan/25", tipo: "Normal", severidade: "NORMAL" },
    ],
    forecast: [41, 39, 37, 36, 37, 39, 41, 42, 43, 41, 40, 39, 38, 37],
  },
  "campinas": {
    nome: "Campinas",
    uf: "SP",
    cultura: "Horticultura",
    area: "32.000 ha",
    safra: "2025/2026",
    severidade: "NORMAL",
    umidade: "62%",
    umidadeTrend: "",
    temp: "27°C",
    tempTrend: "",
    precipitacao: "28mm",
    precTrend: "",
    deficit: "12%",
    deficitTrend: "",
    alertBanner: "STATUS NORMAL · Campinas, SP",
    alertSub: "Condições ideais para horticultura. Nenhuma ação necessária.",
    acoes: [
      "Manter calendário de plantio",
      "Monitoramento de rotina",
      "Verificar pragas sazonais",
      "Acompanhar previsão semanal",
    ],
    historico: [
      { data: "Jun/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mai/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Atenção calor", severidade: "ATENÇÃO" },
      { data: "Jan/25", tipo: "Normal", severidade: "NORMAL" },
    ],
    forecast: [62, 64, 65, 63, 62, 61, 63, 65, 64, 62, 63, 64, 65, 63],
  },
  "ponta-grossa": {
    nome: "Ponta Grossa",
    uf: "PR",
    cultura: "Trigo / Soja",
    area: "98.000 ha",
    safra: "2025/2026",
    severidade: "ATENÇÃO",
    umidade: "38%",
    umidadeTrend: "↓",
    temp: "29°C",
    tempTrend: "↑",
    precipitacao: "9mm",
    precTrend: "↓",
    deficit: "41%",
    deficitTrend: "↑",
    alertBanner: "ALERTA DE ATENÇÃO · Ponta Grossa, PR",
    alertSub: "Déficit hídrico moderado. Avaliar necessidade de irrigação suplementar.",
    acoes: [
      "Avaliar irrigação suplementar",
      "Monitorar trigo emergente",
      "Checar previsão de chuva 7 dias",
      "Adiar adubação de cobertura",
    ],
    historico: [
      { data: "Jun/25", tipo: "Atenção", severidade: "ATENÇÃO" },
      { data: "Mai/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Jan/25", tipo: "Atenção", severidade: "ATENÇÃO" },
    ],
    forecast: [38, 36, 35, 34, 35, 37, 39, 40, 39, 38, 37, 36, 35, 36],
  },
  "pelotas": {
    nome: "Pelotas",
    uf: "RS",
    cultura: "Arroz",
    area: "115.000 ha",
    safra: "2025/2026",
    severidade: "NORMAL",
    umidade: "71%",
    umidadeTrend: "",
    temp: "24°C",
    tempTrend: "",
    precipitacao: "35mm",
    precTrend: "",
    deficit: "8%",
    deficitTrend: "",
    alertBanner: "STATUS NORMAL · Pelotas, RS",
    alertSub: "Condições favoráveis para orizicultura. Safra dentro do cronograma.",
    acoes: [
      "Manter nível d'água nas lavouras",
      "Monitoramento de rotina",
      "Verificar brusone do arroz",
      "Registrar dados de crescimento",
    ],
    historico: [
      { data: "Jun/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mai/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Jan/25", tipo: "Normal", severidade: "NORMAL" },
    ],
    forecast: [71, 72, 71, 73, 72, 70, 71, 72, 73, 71, 70, 72, 71, 70],
  },
  "montes-claros": {
    nome: "Montes Claros",
    uf: "MG",
    cultura: "Feijão / Milho",
    area: "89.000 ha",
    safra: "2025/2026",
    severidade: "CRÍTICO",
    umidade: "22%",
    umidadeTrend: "↓↓",
    temp: "37°C",
    tempTrend: "↑↑",
    precipitacao: "0mm",
    precTrend: "↓↓",
    deficit: "78%",
    deficitTrend: "↑↑",
    alertBanner: "ALERTA CRÍTICO ATIVO · Montes Claros, MG",
    alertSub:
      "Umidade crítica detectada. Risco imediato de perda total da safra de feijão.",
    acoes: [
      "Acionar seguro rural urgente",
      "Suspender todo plantio",
      "Irrigação de emergência",
      "Contatar EMATER-MG",
    ],
    historico: [
      { data: "Jun/25", tipo: "Seca extrema", severidade: "CRÍTICO" },
      { data: "Mai/25", tipo: "Seca severa", severidade: "CRÍTICO" },
      { data: "Abr/25", tipo: "Atenção", severidade: "ATENÇÃO" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Jan/25", tipo: "Atenção calor", severidade: "ATENÇÃO" },
    ],
    forecast: [22, 20, 19, 18, 19, 21, 23, 25, 26, 25, 24, 23, 22, 21],
  },
  "londrina": {
    nome: "Londrina",
    uf: "PR",
    cultura: "Soja",
    area: "203.000 ha",
    safra: "2025/2026",
    severidade: "NORMAL",
    umidade: "58%",
    umidadeTrend: "",
    temp: "26°C",
    tempTrend: "",
    precipitacao: "22mm",
    precTrend: "",
    deficit: "15%",
    deficitTrend: "",
    alertBanner: "STATUS NORMAL · Londrina, PR",
    alertSub: "Plantio dentro do período ideal. Condições favoráveis para soja.",
    acoes: [
      "Manter calendário de plantio",
      "Monitorar incidência de ferrugem",
      "Checar adubação de base",
      "Monitoramento de rotina",
    ],
    historico: [
      { data: "Jun/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mai/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Atenção", severidade: "ATENÇÃO" },
      { data: "Fev/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Jan/25", tipo: "Normal", severidade: "NORMAL" },
    ],
    forecast: [58, 59, 60, 59, 58, 57, 58, 60, 61, 60, 59, 58, 57, 58],
  },
  "petrolina": {
    nome: "Petrolina",
    uf: "PE",
    cultura: "Uva / Manga",
    area: "67.000 ha",
    safra: "2025/2026",
    severidade: "ATENÇÃO",
    umidade: "35%",
    umidadeTrend: "↓",
    temp: "33°C",
    tempTrend: "↑",
    precipitacao: "4mm",
    precTrend: "↓",
    deficit: "52%",
    deficitTrend: "↑",
    alertBanner: "ALERTA DE ATENÇÃO · Petrolina, PE",
    alertSub: "Monitorar irrigação intensamente. Risco de estresse hídrico em uva.",
    acoes: [
      "Intensificar monitoramento de irrigação",
      "Instalar cobertura protetora",
      "Checar gotejamento nas parreiras",
      "Adiar poda de formação",
    ],
    historico: [
      { data: "Jun/25", tipo: "Atenção", severidade: "ATENÇÃO" },
      { data: "Mai/25", tipo: "Atenção", severidade: "ATENÇÃO" },
      { data: "Abr/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Mar/25", tipo: "Normal", severidade: "NORMAL" },
      { data: "Fev/25", tipo: "Atenção calor", severidade: "ATENÇÃO" },
      { data: "Jan/25", tipo: "Crítico", severidade: "CRÍTICO" },
    ],
    forecast: [35, 33, 32, 31, 32, 34, 35, 36, 35, 34, 33, 32, 33, 34],
  },
};

const sevColor: Record<Severity, string> = {
  CRÍTICO: "var(--red)",
  ATENÇÃO: "var(--amber)",
  NORMAL: "var(--green)",
};

export default function RegiaoClient({ id }: { id: string }) {
  const router = useRouter();
  const d = regiaoData[id] ?? regiaoData["ribeirao-preto"];
  const sevC = sevColor[d.severidade];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Topbar />
      <Sidebar />

      <main
        className="fade-in dashboard-main"
        style={{
          marginLeft: 220,
          marginTop: 56,
          padding: "32px 32px 48px",
          minHeight: "calc(100vh - 56px)",
        }}
      >
        {/* Breadcrumb */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 24,
            fontSize: 14,
            color: "var(--muted)",
          }}
        >
          <Link
            href="/dashboard"
            style={{ color: "var(--cyan)", textDecoration: "none", fontWeight: 500 }}
          >
            ← Dashboard
          </Link>
          <span>/</span>
          <Link
            href="/dashboard/regioes"
            style={{ color: "var(--cyan)", textDecoration: "none", fontWeight: 500 }}
          >
            Regiões
          </Link>
          <span>/</span>
          <span style={{ color: "var(--text)", fontWeight: 500 }}>
            {d.nome}, {d.uf}
          </span>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              margin: "0 0 6px",
            }}
          >
            {d.nome}, {d.uf}
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
              fontSize: 13,
            }}
          >
            {d.cultura} · {d.area} · safra {d.safra} · dados simulados
          </p>
        </div>

        {/* Alert Banner */}
        <div
          style={{
            background: `${sevC}12`,
            border: `1px solid ${sevC}50`,
            borderLeft: `4px solid ${sevC}`,
            borderRadius: 12,
            padding: "18px 24px",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: sevC,
                marginBottom: 4,
                letterSpacing: "0.02em",
              }}
            >
              {d.severidade === "CRÍTICO" ? "🔴" : d.severidade === "ATENÇÃO" ? "🟡" : "🟢"}{" "}
              {d.alertBanner}
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>{d.alertSub}</div>
          </div>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              border: `1px solid ${sevC}60`,
              background: `${sevC}14`,
              color: sevC,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Protocolo demonstrativo
          </span>
        </div>

        {/* Two-column layout */}
        <div
          className="responsive-two-column"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 360px",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Metric cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                {
                  label: "Umidade do Solo", value: d.umidade, trend: d.umidadeTrend, icon: "💧",
                  trendColor: d.umidadeTrend === "↓↓" ? "var(--red)" : d.umidadeTrend === "↓" ? "var(--amber)" : "var(--green)",
                },
                {
                  label: "Temperatura", value: d.temp, trend: d.tempTrend, icon: "🌡",
                  trendColor: d.tempTrend === "↑↑" ? "var(--red)" : d.tempTrend === "↑" ? "var(--amber)" : "var(--text)",
                },
                {
                  label: "Precipitação 14d", value: d.precipitacao, trend: d.precTrend, icon: "🌧",
                  trendColor: d.precTrend === "↓↓" ? "var(--red)" : d.precTrend === "↓" ? "var(--amber)" : "var(--green)",
                },
                {
                  label: "Déficit Hídrico", value: d.deficit, trend: d.deficitTrend, icon: "📉",
                  trendColor: d.deficitTrend === "↑↑" ? "var(--red)" : d.deficitTrend === "↑" ? "var(--amber)" : "var(--green)",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    background: "var(--surf)", border: "1px solid var(--border)",
                    borderRadius: 12, padding: "18px 20px", transition: "transform 150ms",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10, fontFamily: "DM Mono, monospace", letterSpacing: "0.05em", textTransform: "uppercase" as const }}>
                    {m.icon} {m.label}
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: m.trendColor, fontFamily: "DM Mono, monospace", letterSpacing: "-0.02em", lineHeight: 1 }}>
                    {m.value} <span style={{ fontSize: 18 }}>{m.trend}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Forecast chart */}
            <div style={{ background: "var(--surf)", border: "1px solid var(--border)", borderRadius: 14, padding: "22px 24px" }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>
                Previsão de umidade do solo — próximos 14 dias
              </h3>
              <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 20, fontFamily: "DM Mono, monospace" }}>
                Linha vermelha = threshold crítico 30%
              </p>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120, position: "relative" }}>
                <div style={{ position: "absolute", bottom: `${30}px`, left: 0, right: 0, height: 1, borderTop: "2px dashed var(--red)", opacity: 0.6, zIndex: 2 }}>
                  <span style={{ position: "absolute", right: 0, top: -14, fontSize: 10, color: "var(--red)", fontFamily: "DM Mono, monospace" }}>30%</span>
                </div>
                {d.forecast.map((val, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%", justifyContent: "flex-end", zIndex: 1 }}>
                    <div
                      style={{ width: "100%", height: `${Math.min(val, 100)}px`, background: val < 30 ? "var(--red)" : val < 45 ? "var(--amber)" : "var(--cyan)", borderRadius: "3px 3px 0 0", opacity: 0.8, minHeight: 4, transition: "opacity 150ms" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
                    />
                    <span style={{ fontSize: 9, color: "var(--muted)", fontFamily: "DM Mono, monospace" }}>D+{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendation */}
            <div style={{ background: "var(--surf)", border: "1px solid var(--border)", borderLeft: "4px solid var(--cyan)", borderRadius: 14, padding: "22px 24px" }}>
              <div style={{ fontSize: 12, color: "var(--cyan)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const, fontFamily: "DM Mono, monospace", marginBottom: 16 }}>
                ✦ Recomendação demonstrativa
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {d.acoes.map((acao, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "var(--surf2)", borderRadius: 8, fontSize: 14, color: "var(--text)", transition: "background 150ms", cursor: "default" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(52,211,153,0.06)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--surf2)"; }}
                  >
                    <span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(52,211,153,0.15)", color: "var(--cyan)", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "DM Mono, monospace" }}>
                      {i + 1}
                    </span>
                    {acao}
                  </div>
                ))}
              </div>
            </div>

            {/* Cultura card */}
            <div style={{ background: "var(--surf)", border: "1px solid var(--border)", borderRadius: 14, padding: "22px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {[
                { label: "Cultura principal", value: d.cultura, color: "var(--text)", mono: false },
                { label: "Área monitorada", value: d.area, color: "var(--cyan)", mono: true },
                { label: "Safra", value: d.safra, color: "var(--text)", mono: false },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6, fontFamily: "DM Mono, monospace", textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: item.color, fontFamily: item.mono ? "DM Mono, monospace" : undefined }}>
                    {item.value}
                  </div>
                </div>
              ))}
              <div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6, fontFamily: "DM Mono, monospace", textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>
                  Status
                </div>
                <span style={{ padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700, background: `${sevC}18`, color: sevC, border: `1px solid ${sevC}40`, fontFamily: "DM Mono, monospace" }}>
                  {d.severidade}
                </span>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Mini map */}
            <div style={{ background: "var(--surf)", border: "1px solid var(--border)", borderRadius: 14, padding: "16px", overflow: "hidden" }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10, fontFamily: "DM Mono, monospace", textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>
                Simulação visual de NDMI · Sentinel-2
              </div>
              <div style={{ width: "100%", height: 220, borderRadius: 10, overflow: "hidden", position: "relative", background: "var(--dark)" }}>
                {[
                  { top: "10%", left: "5%",  w: "35%", h: "40%", color: "rgba(239,68,68,0.55)"  },
                  { top: "20%", left: "35%", w: "25%", h: "30%", color: "rgba(245,158,11,0.45)" },
                  { top: "50%", left: "10%", w: "30%", h: "35%", color: "rgba(239,68,68,0.45)"  },
                  { top: "40%", left: "55%", w: "40%", h: "50%", color: "rgba(34,197,94,0.35)"  },
                  { top: "5%",  left: "60%", w: "30%", h: "30%", color: "rgba(52,211,153,0.3)"  },
                ].map((zone, i) => (
                  <div key={i} style={{ position: "absolute", top: zone.top, left: zone.left, width: zone.w, height: zone.h, background: zone.color, borderRadius: 8, filter: "blur(8px)" }} />
                ))}
                <div style={{ position: "absolute", bottom: 10, right: 10, display: "flex", gap: 8, background: "rgba(7,20,16,0.85)", padding: "6px 10px", borderRadius: 6 }}>
                  {[{ color: "var(--red)", label: "Crítico" }, { color: "var(--amber)", label: "Atenção" }, { color: "var(--green)", label: "Normal" }].map((l) => (
                    <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9, color: "var(--muted)", fontFamily: "DM Mono, monospace" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
                      {l.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Historical alerts */}
            <div style={{ background: "var(--surf)", border: "1px solid var(--border)", borderRadius: 14, padding: "20px" }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 14 }}>
                Histórico de alertas · 6 meses
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {d.historico.map((h) => (
                  <div
                    key={h.data}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: "var(--surf2)", transition: "background 150ms", cursor: "default" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--surf2)"; }}
                  >
                    <div>
                      <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "DM Mono, monospace", marginBottom: 2 }}>{h.data}</div>
                      <div style={{ fontSize: 13, color: "var(--text)" }}>{h.tipo}</div>
                    </div>
                    <span style={{ padding: "3px 8px", borderRadius: 5, fontSize: 10, fontWeight: 700, background: `${sevColor[h.severidade]}18`, color: sevColor[h.severidade], border: `1px solid ${sevColor[h.severidade]}35`, fontFamily: "DM Mono, monospace" }}>
                      {h.severidade}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SMS CTA */}
            <button
              onClick={() => router.push("/sms")}
              style={{ width: "100%", padding: "16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surf)", color: "var(--text)", fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 150ms", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--cyan)"; el.style.color = "var(--cyan)"; el.style.background = "rgba(52,211,153,0.06)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.color = "var(--text)"; el.style.background = "var(--surf)"; }}
            >
              📱 Ver alerta no celular do agricultor →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

