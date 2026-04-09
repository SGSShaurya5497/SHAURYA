"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { label: "Overview",   href: "/dashboard",            icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  )},
  { label: "Catalog",    href: "/dashboard/catalog",    icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  )},
  { label: "Visualizer", href: "/dashboard/visualizer", icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/>
    </svg>
  )},
  { label: "Analytics",  href: "/dashboard/analytics",  icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M3 20h18M9 20V12M12 20V8M15 20V4M6 20v-4"/>
    </svg>
  )},
  { label: "Widget",     href: "/dashboard/widget",     icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M16 18l6-6-6-6M8 6L2 12l6 6"/>
    </svg>
  )},
  { label: "Billing",    href: "/dashboard/billing",    icon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>
    </svg>
  )},
];

export default function Sidebar() {
  const pathname = usePathname();
  const router   = useRouter();

  const signOut = () => {
    localStorage.removeItem("tessella_api_key");
    router.push("/login");
  };

  return (
    <aside
      style={{
        width: 220, flexShrink: 0, background: "var(--bg-1)",
        borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column", height: "100%",
      }}
    >
      {/* Logo */}
      <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <polygon points="12,2 22,19 2,19"/>
          </svg>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>
            Tessella
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "10px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.08em", padding: "8px 10px 4px", textTransform: "uppercase" }}>
          Menu
        </p>
        {NAV.map(({ label, href, icon }) => {
          const active = href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 10px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                textDecoration: "none",
                color: active ? "#fff" : "var(--text-3)",
                background: active ? "rgba(255,255,255,0.07)" : "transparent",
                border: `1px solid ${active ? "rgba(255,255,255,0.1)" : "transparent"}`,
                transition: "all 0.15s ease",
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.color = "var(--text-2)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.color = "var(--text-3)";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span style={{ opacity: active ? 1 : 0.5 }}>{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: 10, borderTop: "1px solid var(--border)" }}>
        <button
          onClick={signOut}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            width: "100%", padding: "8px 10px", borderRadius: 8,
            fontSize: 13, fontWeight: 500, fontFamily: "var(--font)",
            color: "var(--text-3)", background: "transparent", border: "none",
            cursor: "pointer", textAlign: "left",
            transition: "all 0.15s ease",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = "#f87171";
            e.currentTarget.style.background = "rgba(239,68,68,0.06)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = "var(--text-3)";
            e.currentTarget.style.background = "transparent";
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
          </svg>
          Sign out
        </button>
      </div>
    </aside>
  );
}
