"use client";

const STATS = [
  { label: "Total Visualizations", value: "1,284", change: "+12%", up: true },
  { label: "API Calls (this month)", value: "386", change: "+8%",  up: true },
  { label: "Active Slabs",          value: "24",   change: "0",    up: true },
  { label: "Widget Opens",          value: "2,047", change: "+31%", up: true },
];

const ACTIVITY = [
  { slab: "Calacatta Oro",  room: "Living Room",   status: "success", time: "2m ago" },
  { slab: "Nero Marquina",  room: "Bathroom",      status: "success", time: "14m ago" },
  { slab: "Bianco Statua",  room: "Kitchen",       status: "error",   time: "1h ago" },
  { slab: "Travertine Mix", room: "Bedroom",       status: "success", time: "2h ago" },
  { slab: "Verde Alpi",     room: "Entrance Hall", status: "success", time: "3h ago" },
];

export default function OverviewPage() {
  return (
    <div style={{ padding: "32px 32px", overflowY: "auto", height: "100%" }}>

      {/* Header */}
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
          Overview
        </h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 32 }}>
        {STATS.map(({ label, value, change, up }, i) => (
          <div
            key={label}
            className={`glass glass-hover animate-fade-up delay-${i + 1}`}
            style={{ borderRadius: 12, padding: "18px 20px" }}
          >
            <p style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>
              {label}
            </p>
            <p style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1 }}>
              {value}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8 }}>
              <span style={{ fontSize: 11, color: up ? "#22c55e" : "#f87171", fontWeight: 600 }}>
                {change}
              </span>
              <span style={{ fontSize: 11, color: "var(--text-3)" }}>vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Activity table */}
      <div
        className="animate-fade-up delay-4"
        style={{
          borderRadius: 12, border: "1px solid var(--border)",
          overflow: "hidden",
        }}
      >
        <div style={{
          padding: "14px 20px", borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Recent Visualizations</p>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>Last 24 hours</span>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Slab", "Room", "Status", "Time"].map(h => (
                <th key={h} style={{
                  padding: "10px 20px", textAlign: "left",
                  fontSize: 11, fontWeight: 600, color: "var(--text-3)",
                  letterSpacing: "0.05em", textTransform: "uppercase",
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ACTIVITY.map(({ slab, room, status, time }, i) => (
              <tr
                key={i}
                style={{
                  borderBottom: i < ACTIVITY.length - 1 ? "1px solid var(--border)" : "none",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "13px 20px", fontSize: 13, color: "#fff", fontWeight: 500 }}>{slab}</td>
                <td style={{ padding: "13px 20px", fontSize: 13, color: "var(--text-2)" }}>{room}</td>
                <td style={{ padding: "13px 20px" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 5,
                    fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 99,
                    background: status === "success" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                    color: status === "success" ? "#22c55e" : "#f87171",
                    border: `1px solid ${status === "success" ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`,
                  }}>
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
                    {status === "success" ? "Done" : "Failed"}
                  </span>
                </td>
                <td style={{ padding: "13px 20px", fontSize: 12, color: "var(--text-3)", fontFamily: "var(--mono)" }}>{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick links */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 16 }}>
        {[
          { label: "Upload slabs", href: "/dashboard/catalog", desc: "Add to your catalog" },
          { label: "Visualizer",   href: "/dashboard/visualizer", desc: "Try room AI render" },
          { label: "Get widget",   href: "/dashboard/widget",  desc: "Embed on your site" },
        ].map(({ label, href, desc }) => (
          <a
            key={href}
            href={href}
            className="glass glass-hover animate-fade-up delay-5"
            style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "14px 16px", borderRadius: 10, textDecoration: "none",
            }}
          >
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>{label}</p>
              <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{desc}</p>
            </div>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: "var(--text-3)" }}>
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
