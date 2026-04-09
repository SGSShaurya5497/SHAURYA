"use client";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const DAILY_DATA = [
  { date: "Mar 9",  count: 12 }, { date: "Mar 10", count: 19 },
  { date: "Mar 11", count: 8  }, { date: "Mar 12", count: 27 },
  { date: "Mar 13", count: 34 }, { date: "Mar 14", count: 22 },
  { date: "Mar 15", count: 41 },
];

const TOP_SLABS = [
  { rank: 1, name: "Calacatta Gold",     category: "Marble",  count: 284, pct: "22%" },
  { rank: 2, name: "Absolute Black",     category: "Granite", count: 201, pct: "16%" },
  { rank: 3, name: "Arctic White",       category: "Quartz",  count: 178, pct: "14%" },
  { rank: 4, name: "Travertine Classic", category: "Tile",    count: 142, pct: "11%" },
  { rank: 5, name: "Sahara Beige",       category: "Marble",  count: 97,  pct: "8%"  },
];

export default function AnalyticsPage() {
  return (
    <div style={{ padding: "32px 32px", height: "100%", overflowY: "auto" }}>
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
          Analytics
        </h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          Engagement trends and most popular catalog items.
        </p>
      </div>

      {/* Line chart */}
      <div className="glass animate-fade-up delay-1" style={{ borderRadius: 16, padding: 24, marginBottom: 24 }}>
        <h2 style={{ fontSize: 13, fontWeight: 600, color: "#fff", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 24 }}>
          Visualizations (Last 7 Days)
        </h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={DAILY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: "var(--text-3)", fontSize: 11 }} axisLine={false} tickLine={false} dy={10} />
            <YAxis tick={{ fill: "var(--text-3)", fontSize: 11 }} axisLine={false} tickLine={false} dx={-10} />
            <Tooltip
              contentStyle={{ background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, boxShadow: "0 8px 16px rgba(0,0,0,0.5)" }}
              itemStyle={{ color: "#fff", fontWeight: 600 }}
              cursor={{ stroke: "rgba(255,255,255,0.2)", strokeWidth: 1, strokeDasharray: "4 4" }}
            />
            <Line
              type="monotone" dataKey="count"
              stroke="#fff" strokeWidth={2}
              dot={{ fill: "var(--bg-2)", r: 4, stroke: "#fff", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "#fff", stroke: "rgba(255,255,255,0.2)", strokeWidth: 4 }}
              animationDuration={1500} animationEasing="ease-in-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top slabs table */}
      <div className="glass animate-fade-up delay-2" style={{ borderRadius: 16, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
          <h2 style={{ fontSize: 13, fontWeight: 600, color: "#fff", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Top 5 Slabs
          </h2>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Rank", "Slab Name", "Category", "Renders", "Share"].map((h) => (
                <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TOP_SLABS.map(({ rank, name, category, count, pct }, i) => (
              <tr
                key={rank}
                style={{ borderBottom: i < TOP_SLABS.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s ease" }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "14px 24px", fontSize: 13, color: "var(--text-3)", fontWeight: 500 }}>
                  #{rank}
                </td>
                <td style={{ padding: "14px 24px", fontSize: 13, color: "#fff", fontWeight: 500 }}>{name}</td>
                <td style={{ padding: "14px 24px" }}>
                  <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 99, background: "rgba(255,255,255,0.08)", color: "var(--text-2)", border: "1px solid var(--border)" }}>
                    {category}
                  </span>
                </td>
                <td style={{ padding: "14px 24px", fontSize: 13, color: "#fff" }}>{count}</td>
                <td style={{ padding: "14px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1, height: 4, background: "var(--bg-2)", borderRadius: 99, maxWidth: 80, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: pct, background: "#fff", borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "var(--mono)" }}>{pct}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
