import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroSat Alert — Alertas Climáticos para Agricultura Familiar",
  description:
    "Protótipo acadêmico de monitoramento climático para a agricultura familiar, com cenários demonstrativos baseados em sensoriamento remoto.",
  metadataBase: new URL("https://beamcavalcanti.github.io/agrosat-alert/"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://beamcavalcanti.github.io/agrosat-alert/",
    siteName: "AgroSat Alert",
    title: "AgroSat Alert — Monitoramento climático para agricultura familiar",
    description:
      "Explore um protótipo funcional com alertas, regiões e indicadores climáticos demonstrativos.",
    images: [
      {
        url: "https://beamcavalcanti.github.io/agrosat-alert/og.png",
        width: 1200,
        height: 630,
        alt: "AgroSat Alert — monitoramento climático para agricultura familiar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgroSat Alert — Monitoramento climático para agricultura familiar",
    description:
      "Protótipo funcional com alertas, regiões e indicadores climáticos demonstrativos.",
    images: ["https://beamcavalcanti.github.io/agrosat-alert/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

