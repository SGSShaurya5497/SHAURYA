"use client";
import type { Slab } from "@tessella/types";

const CATEGORY_COLORS: Record<string, string> = {
  marble:  "rgba(255,255,255,0.08)",
  granite: "rgba(255,255,255,0.08)",
  quartz:  "rgba(255,255,255,0.08)",
  tile:    "rgba(255,255,255,0.08)",
};

interface SlabGridProps {
  slabs: Slab[];
  onDelete: (id: string) => void;
}

export default function SlabGrid({ slabs, onDelete }: SlabGridProps) {
  if (slabs.length === 0) {
    return (
      <div
        style={{
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          padding: "80px 20px", borderRadius: 16,
          border: "1px dashed var(--border)", background: "var(--bg-1)",
        }}
      >
        <div style={{ padding: 16, background: "var(--bg-2)", borderRadius: "50%", marginBottom: 16 }}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: "var(--text-3)" }}>
            <rect x="3" y="3" width="18" height="18" rx="4"/>
            <path d="M8 21h8M12 17v4"/>
          </svg>
        </div>
        <p style={{ fontSize: 14, color: "var(--text-2)", fontWeight: 500 }}>No slabs yet</p>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>Upload your first slab above to start rendering.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
      {slabs.map((slab) => (
        <div
          key={slab.id}
          className="glass glass-hover group"
          style={{ borderRadius: 12, overflow: "hidden", position: "relative" }}
        >
          {/* Slab image */}
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "var(--bg-2)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slab.imageUrl}
              alt={slab.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
              className="group-hover:scale-105"
            />
            {/* Overlay gradient */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%)", opacity: 0, transition: "opacity 0.2s" }} className="group-hover:opacity-100" />
            
            {/* Delete button */}
            <button
              onClick={() => onDelete(slab.id)}
              className="absolute top-2 right-2 flex items-center justify-center opacity-0 group-hover:opacity-100"
              style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
                border: "1px solid rgba(255,255,255,0.1)", color: "#fff",
                transition: "all 0.15s ease", cursor: "pointer"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f87171"; e.currentTarget.style.borderColor = "#f87171"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.6)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
              title="Delete slab"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {/* Slab info */}
          <div style={{ padding: "14px 16px" }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {slab.name}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
              <span
                style={{
                  fontSize: 11, padding: "3px 8px", borderRadius: 99,
                  fontWeight: 500, textTransform: "capitalize",
                  background: CATEGORY_COLORS[slab.category] ?? "rgba(255,255,255,0.08)",
                  color: "var(--text-2)", border: "1px solid var(--border)",
                }}
              >
                {slab.category}
              </span>
              <span style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--text-3)" }}>
                {slab.sku}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
