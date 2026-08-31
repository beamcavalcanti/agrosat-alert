"use client";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";

const specs = [
  { label: "Resolução espacial",   value: "10–60 m",         desc: "Bandas RGB, NIR a 10m · SWIR a 20m · Atmosféricas a 60m" },
  { label: "Revisita nominal",    value: "a cada 5 dias",   desc: "No Equador, com a constelação Sentinel-2B e Sentinel-2C" },
  { label: "Bandas espectrais",    value: "13 bandas",       desc: "Do visível ao SWIR · 443nm a 2190nm" },
  { label: "Largura de varredura", value: "290 km",          desc: "Imagem de alta largura por órbita" },
  { label: "Altitude orbital",     value: "786 km",          desc: "Órbita heliossincrona" },
  { label: "Lançamentos",          value: "2015 · 2017 · 2024", desc: "Sentinel-2A, Sentinel-2B e Sentinel-2C" },
];

const bandas = [
  { banda: "B02", nome: "Azul",              lambda: "490nm", uso: "Aerossóis, profundidade oceânica" },
  { banda: "B03", nome: "Verde",             lambda: "560nm", uso: "Vigor da vegetação" },
  { banda: "B04", nome: "Vermelho",          lambda: "665nm", uso: "Clorofila, NDVI" },
  { banda: "B08", nome: "Infravermelho",     lambda: "842nm", uso: "NDVI, biomassa" },
  { banda: "B11", nome: "SWIR 1",            lambda: "1610nm",uso: "Umidade da vegetação, NDMI" },
  { banda: "B12", nome: "SWIR 2",            lambda: "2190nm",uso: "Conteúdo de água nas plantas" },
];

export default function Satelites() {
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
            Satélites
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Infraestrutura de sensoriamento remoto · Copernicus / ESA
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Hero card */}
          <div
            className="satellite-hero-grid"
            style={{
              background: "var(--surf)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1fr 300px",
            }}
          >
            {/* Left */}
            <div style={{ padding: "32px 36px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 14px",
                  borderRadius: 999,
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  marginBottom: 20,
                }}
              >
                <span
                  className="pulse-dot"
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--green)",
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--green)",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  Fonte de referência do protótipo
                </span>
              </div>

              <h2
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: 8,
                  letterSpacing: "-0.02em",
                }}
              >
                Copernicus Sentinel-2
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 1.7,
                  maxWidth: 480,
                  marginBottom: 24,
                }}
              >
                Missão do Programa Copernicus da Agência Espacial Europeia (ESA).
                A constelação usa satélites em órbita polar e fornece
                imagens multiespectrais de alta resolução usadas para monitoramento
                agrícola, florestal e de recursos hídricos.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[
                  { label: "Programa", value: "Copernicus · ESA" },
                  { label: "Dados", value: "Gratuitos e abertos" },
                  { label: "Cobertura BR", value: "a cada 5 dias" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 8,
                      background: "var(--surf2)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: "var(--muted)",
                        fontFamily: "DM Mono, monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: 2,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--cyan)",
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — satellite visual */}
            <div
              className="satellite-visual"
              style={{
                background: "var(--dark)",
                borderLeft: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                minHeight: 260,
              }}
            >
              {/* Stars background */}
              {[
                [15, 20], [70, 35], [25, 60], [85, 15], [50, 80],
                [10, 75], [90, 55], [40, 10], [60, 50], [30, 40],
              ].map(([x, y], i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 2,
                    height: 2,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.5)",
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                />
              ))}

              {/* Satellite SVG */}
              <svg width="160" height="160" viewBox="0 0 160 160">
                {/* Main body */}
                <rect x="55" y="60" width="50" height="40" rx="4" fill="#1e3d2a" stroke="#34d399" strokeWidth="1.5" />
                {/* Solar panels left */}
                <rect x="5" y="68" width="45" height="24" rx="3" fill="#112119" stroke="#1e3d2a" strokeWidth="1.5" />
                <line x1="5" y1="74" x2="50" y2="74" stroke="#1e3d2a" strokeWidth="1" />
                <line x1="5" y1="80" x2="50" y2="80" stroke="#1e3d2a" strokeWidth="1" />
                <line x1="5" y1="86" x2="50" y2="86" stroke="#1e3d2a" strokeWidth="1" />
                {/* Solar panels right */}
                <rect x="110" y="68" width="45" height="24" rx="3" fill="#112119" stroke="#1e3d2a" strokeWidth="1.5" />
                <line x1="110" y1="74" x2="155" y2="74" stroke="#1e3d2a" strokeWidth="1" />
                <line x1="110" y1="80" x2="155" y2="80" stroke="#1e3d2a" strokeWidth="1" />
                <line x1="110" y1="86" x2="155" y2="86" stroke="#1e3d2a" strokeWidth="1" />
                {/* Connector arms */}
                <rect x="50" y="75" width="5" height="10" fill="#1e3d2a" />
                <rect x="105" y="75" width="5" height="10" fill="#1e3d2a" />
                {/* Camera/sensor */}
                <rect x="72" y="98" width="16" height="10" rx="2" fill="#34d399" opacity="0.8" />
                {/* Antenna */}
                <line x1="80" y1="60" x2="80" y2="45" stroke="#34d399" strokeWidth="1.5" />
                <circle cx="80" cy="43" r="4" fill="none" stroke="#34d399" strokeWidth="1.5" />
                {/* Panel shimmer */}
                <rect x="8" y="70" width="12" height="20" rx="2" fill="#34d399" opacity="0.08" />
                <rect x="113" y="70" width="12" height="20" rx="2" fill="#34d399" opacity="0.08" />
                {/* Scan beam */}
                <line x1="80" y1="108" x2="60" y2="145" stroke="#34d399" strokeWidth="0.8" strokeDasharray="4,3" opacity="0.4" />
                <line x1="80" y1="108" x2="100" y2="145" stroke="#34d399" strokeWidth="0.8" strokeDasharray="4,3" opacity="0.4" />
              </svg>
            </div>
          </div>

          {/* Specs grid */}
          <div
            style={{
              background: "var(--surf)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "24px 28px",
            }}
          >
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "var(--text)",
                marginBottom: 20,
              }}
            >
              Especificações Técnicas
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 14,
              }}
            >
              {specs.map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "var(--surf2)",
                    borderRadius: 10,
                    padding: "14px 16px",
                    border: "1px solid var(--border)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--cyan)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: 6,
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "var(--cyan)",
                      fontFamily: "DM Mono, monospace",
                      marginBottom: 4,
                    }}
                  >
                    {s.value}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}>
                    {s.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NDVI / NDMI explanation */}
          <div
            className="responsive-two-column"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
            }}
          >
            {[
              {
                sigla: "NDVI",
                titulo: "Índice de Vegetação por Diferença Normalizada",
                cor: "var(--green)",
                formula: "(NIR − Red) / (NIR + Red)",
                desc: "Mede a densidade e saúde da vegetação. Valores de 0.2 a 0.8 indicam vegetação saudável. Queda brusca indica seca, praga ou doença. O AgroSat Alert monitora variações de NDVI para detectar estresse precoce nas lavouras.",
                range: [
                  { label: "< 0.2", desc: "Solo exposto / seco" },
                  { label: "0.2–0.4", desc: "Vegetação esparsa / estressada" },
                  { label: "0.4–0.6", desc: "Vegetação moderada" },
                  { label: "> 0.6", desc: "Vegetação densa / saudável" },
                ],
              },
              {
                sigla: "NDMI",
                titulo: "Índice de Umidade por Diferença Normalizada",
                cor: "var(--cyan)",
                formula: "(NIR − SWIR) / (NIR + SWIR)",
                desc: "Indica variações no conteúdo de água da vegetação combinando infravermelho próximo e SWIR. No protótipo, as faixas são ilustrativas; uma aplicação real exigiria calibração por cultura, região e período.",
                range: [
                  { label: "< -0.3", desc: "Muito baixa no cenário" },
                  { label: "-0.3–0.0", desc: "Baixa no cenário" },
                  { label: "0.0–0.3", desc: "Intermediária no cenário" },
                  { label: "> 0.3", desc: "Mais alta no cenário" },
                ],
              },
            ].map((idx) => (
              <div
                key={idx.sigla}
                style={{
                  background: "var(--surf)",
                  border: "1px solid var(--border)",
                  borderLeft: `4px solid ${idx.cor}`,
                  borderRadius: 14,
                  padding: "24px 26px",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                  <span
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      color: idx.cor,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {idx.sigla}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                      background: "var(--surf2)",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    {idx.formula}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--muted)",
                    marginBottom: 10,
                  }}
                >
                  {idx.titulo}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--muted)",
                    lineHeight: 1.7,
                    marginBottom: 18,
                  }}
                >
                  {idx.desc}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {idx.range.map((r) => (
                    <div
                      key={r.label}
                      style={{
                        display: "flex",
                        gap: 10,
                        fontSize: 12,
                        padding: "6px 10px",
                        background: "var(--surf2)",
                        borderRadius: 6,
                      }}
                    >
                      <span
                        style={{
                          color: idx.cor,
                          fontFamily: "DM Mono, monospace",
                          fontWeight: 700,
                          minWidth: 72,
                        }}
                      >
                        {r.label}
                      </span>
                      <span style={{ color: "var(--muted)" }}>{r.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

