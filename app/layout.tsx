import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroSat Alert — Alertas Climáticos para Agricultura Familiar",
  description:
    "Plataforma de alertas climáticos baseada em dados satelitais Copernicus para a agricultura familiar brasileira.",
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
