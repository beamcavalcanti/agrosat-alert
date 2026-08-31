"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard",  href: "/dashboard" },
  { label: "Regiões",    href: "/dashboard/regioes" },
  { label: "Alertas",    href: "/dashboard/alertas" },
  { label: "Relatórios", href: "/dashboard/relatorios" },
  { label: "Config",     href: "/dashboard/config" },
];

function isActive(item: { label: string; href: string }, pathname: string | null) {
  if (item.label === "Dashboard") {
    return pathname === "/dashboard" || pathname === "/dashboard/";
  }
  if (item.label === "Regiões") {
    return (
      (pathname?.startsWith("/dashboard/regioes") ||
        pathname?.startsWith("/dashboard/regiao")) ??
      false
    );
  }
  return pathname?.startsWith(item.href) ?? false;
}

export default function Topbar() {
  const pathname = usePathname();

  return (
    <header
      className="app-topbar"
      style={{
        height: 56,
        background: "var(--dark)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        paddingLeft: 24,
        paddingRight: 24,
        gap: 32,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <Link
        className="app-brand"
        href="/"
        style={{
          fontWeight: 700,
          fontSize: 16,
          color: "var(--text)",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: 6,
          letterSpacing: "-0.02em",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            borderRadius: 6,
            background: "var(--cyan)",
            color: "var(--dark)",
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          A
        </span>
        AgroSat<span style={{ color: "var(--cyan)" }}>Alert</span>
        <span className="demo-label">DEMO</span>
      </Link>

      {/* Nav */}
      <nav className="app-primary-nav" aria-label="Navegação principal" style={{ display: "flex", gap: 4, flex: 1 }}>
        {navItems.map((item) => {
          const active = isActive(item, pathname);
          return (
            <Link
              key={item.label}
              href={item.href}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 500,
                color: active ? "var(--cyan)" : "var(--muted)",
                background: active ? "rgba(52,211,153,0.08)" : "transparent",
                textDecoration: "none",
                transition: "all 150ms",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.target as HTMLElement).style.color = "var(--text)";
                  (e.target as HTMLElement).style.background =
                    "rgba(255,255,255,0.04)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.target as HTMLElement).style.color = "var(--muted)";
                  (e.target as HTMLElement).style.background = "transparent";
                }
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Avatar */}
      <div
        className="app-avatar"
        aria-label="Perfil de demonstração"
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--cyan), #059669)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 13,
          color: "var(--dark)",
          flexShrink: 0,
        }}
      >
        B
      </div>
    </header>
  );
}

