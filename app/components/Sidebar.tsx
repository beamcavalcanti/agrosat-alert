"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "Visão Geral",    href: "/dashboard",            icon: "⊞" },
  { label: "Mapa de Risco",  href: "/dashboard/mapa",       icon: "◉" },
  { label: "Alertas Ativos", href: "/dashboard/alertas",    icon: "⚠" },
  { label: "Culturas",       href: "/dashboard/culturas",   icon: "🌾" },
  { label: "Histórico",      href: "/dashboard/historico",  icon: "📅" },
  { label: "Satélites",      href: "/dashboard/satelites",  icon: "🛰" },
  { label: "Configurações",  href: "/dashboard/config",     icon: "⚙" },
];

function isActive(item: { label: string; href: string }, pathname: string | null) {
  if (item.label === "Visão Geral") {
    return pathname === "/dashboard" || pathname === "/dashboard/";
  }
  return pathname?.startsWith(item.href) ?? false;
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="app-sidebar"
      aria-label="Navegação do painel"
      style={{
        width: 220,
        background: "var(--dark)",
        borderRight: "1px solid var(--border)",
        paddingTop: 20,
        paddingBottom: 20,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        position: "fixed",
        top: 56,
        left: 0,
        bottom: 0,
        overflowY: "auto",
        zIndex: 40,
      }}
    >
      {items.map((item) => {
        const active = isActive(item, pathname);
        return (
          <Link
            className="sidebar-link"
            key={item.label}
            href={item.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 20px",
              fontSize: 14,
              fontWeight: active ? 600 : 400,
              color: active ? "var(--cyan)" : "var(--muted)",
              background: active ? "rgba(52,211,153,0.08)" : "transparent",
              textDecoration: "none",
              borderLeft: active
                ? "3px solid var(--cyan)"
                : "3px solid transparent",
              transition: "all 150ms",
            }}
            onMouseEnter={(e) => {
              if (!active) {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--text)";
                el.style.background = "rgba(255,255,255,0.04)";
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--muted)";
                el.style.background = "transparent";
              }
            }}
          >
            <span className="sidebar-icon" aria-hidden="true" style={{ fontSize: 15, width: 18, textAlign: "center" }}>
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </aside>
  );
}

