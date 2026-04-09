"use client";
import { useState } from "react";
import SlabGrid from "@/components/catalog/SlabGrid";
import UploadSlabForm from "@/components/catalog/UploadSlabForm";
import { useCatalog } from "@/hooks/useCatalog";

export default function CatalogPage() {
  const [showUpload, setShowUpload] = useState(false);
  const { slabs, isLoading, deleteSlab, refresh } = useCatalog();

  return (
    <div style={{ padding: "32px 32px", height: "100%" }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
            Catalog
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
            {slabs.length} slab{slabs.length === 1 ? "" : "s"} in your collection
          </p>
        </div>
        <button
          onClick={() => setShowUpload((v) => !v)}
          style={{
            padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: showUpload ? "var(--bg-2)" : "#fff",
            color: showUpload ? "var(--text-2)" : "#000",
            border: showUpload ? "1px solid var(--border)" : "none",
            cursor: "pointer", transition: "all 0.2s ease",
            display: "flex", alignItems: "center", gap: 6
          }}
          onMouseEnter={e => {
            if (!showUpload) { e.currentTarget.style.transform = "scale(1.02)"; }
            else { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "scale(1)";
            if (showUpload) { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }
          }}
        >
          {showUpload ? (
            <>✕ Cancel</>
          ) : (
            <>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Upload Slab
            </>
          )}
        </button>
      </div>

      {showUpload && (
        <div className="animate-fade-up delay-1" style={{ marginBottom: 32 }}>
          <UploadSlabForm
            onSuccess={() => {
              setShowUpload(false);
              refresh();
            }}
          />
        </div>
      )}

      {isLoading ? (
        <div className="animate-fade-up delay-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                height: 280, borderRadius: 12, background: "var(--bg-1)",
                border: "1px solid var(--border)", animation: "pulse-dot 2s infinite"
              }}
            />
          ))}
        </div>
      ) : (
        <div className="animate-fade-up delay-2">
          <SlabGrid slabs={slabs} onDelete={deleteSlab} />
        </div>
      )}
    </div>
  );
}
