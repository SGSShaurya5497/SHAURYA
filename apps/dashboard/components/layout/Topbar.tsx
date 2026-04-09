"use client";
import { useEffect, useState } from "react";

export default function Topbar() {
  const [apiKey, setApiKey] = useState("");
  const [time, setTime]     = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("tessella_api_key") ?? "";
    setApiKey(stored ? `${stored.slice(0, 8)}••••••••` : "—");

    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const t = setInterval(tick, 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <header
      style={{
        height: 52, display: "flex", alignItems: "center",
        padding: "0 24px", borderBottom: "1px solid var(--border)",
        background: "var(--bg-1)",
        gap: 16, flexShrink: 0,
      }}
    >
      {/* API status */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
        <span
          style={{
            width: 6, height: 6, borderRadius: "50%", background: "#22c55e",
            display: "inline-block",
            animation: "pulse-dot 3s ease-in-out infinite",
          }}
        />
        <span style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "var(--mono)" }}>
          {apiKey}
        </span>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 12, color: "var(--text-3)" }}>{time}</span>

        <a
          href="https://docs.tessella.ai"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 12, color: "var(--text-3)", textDecoration: "none",
            display: "flex", alignItems: "center", gap: 4,
            transition: "color 0.15s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-2)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          Docs
        </a>

        {/* Avatar */}
        <div
          style={{
            width: 28, height: 28, borderRadius: "50%",
            background: "#1f1f1f", border: "1px solid var(--border-2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 600, color: "#fff", cursor: "pointer",
            transition: "border-color 0.15s",
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
          onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border-2)")}
        >
          B
        </div>
      </div>
    </header>
  );
}
