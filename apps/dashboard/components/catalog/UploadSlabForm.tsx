"use client";
import { useState } from "react";
import { fileToBase64 } from "@/lib/utils";
import { apiClient } from "@/lib/api-client";

interface UploadSlabFormProps {
  onSuccess?: () => void;
}

const CATEGORIES = ["marble", "granite", "tile", "quartz"] as const;

export default function UploadSlabForm({ onSuccess }: UploadSlabFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<typeof CATEGORIES[number]>("marble");
  const [sku, setSku] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async () => {
    if (!name.trim() || !sku.trim() || !file) {
      setError("Please fill all fields and select an image.");
      return;
    }
    setError("");
    setUploading(true);
    try {
      const imageBase64 = await fileToBase64(file);
      await apiClient.post("/api/brands/me/slabs", {
        meta: JSON.stringify({ name: name.trim(), category, sku: sku.trim() }),
        imageBase64,
      });
      setName(""); setSku(""); setFile(null); setPreview(null);
      onSuccess?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", fontSize: 13,
    background: "var(--bg-2)", border: "1px solid var(--border)",
    borderRadius: 8, color: "#fff", outline: "none",
    transition: "border-color 0.2s", fontFamily: "var(--font)",
  };

  return (
    <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 20 }}>Upload New Slab</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Left — form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)", display: "block", marginBottom: 6 }}>Slab Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Calacatta Gold"
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor = "var(--border-2)")}
              onBlur={e => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)", display: "block", marginBottom: 6 }}>Category</label>
            <div style={{ position: "relative" }}>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof CATEGORIES[number])}
                style={{ ...inputStyle, appearance: "none" }}
                onFocus={e => (e.target.style.borderColor = "var(--border-2)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
              <div style={{ position: "absolute", right: 14, top: 12, pointerEvents: "none" }}>
                <svg width="12" height="12" fill="none" stroke="var(--text-3)" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)", display: "block", marginBottom: 6 }}>SKU</label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g. CAL-001"
              style={{ ...inputStyle, fontFamily: "var(--mono)" }}
              onFocus={e => (e.target.style.borderColor = "var(--border-2)")}
              onBlur={e => (e.target.style.borderColor = "var(--border)")}
            />
          </div>
        </div>

        {/* Right — image picker */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)", display: "block", marginBottom: 6 }}>Slab Image</label>
          <label
            style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              borderRadius: 8, cursor: "pointer", transition: "all 0.2s",
              border: "1px dashed var(--border)",
              background: preview ? "transparent" : "var(--bg-2)",
              position: "relative", overflow: "hidden", minHeight: 180,
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--border-2)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="preview"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div style={{ textAlign: "center", padding: 16 }}>
                <svg width="24" height="24" fill="none" stroke="var(--text-3)" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: "0 auto 8px" }}>
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                </svg>
                <p style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 500 }}>Upload image</p>
                <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>JPG, PNG up to 5MB</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileSelect}
            />
          </label>
        </div>
      </div>

      {error && (
        <div style={{ marginTop: 16, padding: "10px 14px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, color: "#f87171", fontSize: 13 }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
        <button
          onClick={handleSubmit}
          disabled={uploading}
          style={{
            padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            background: uploading ? "var(--bg-2)" : "#fff",
            color: uploading ? "var(--text-3)" : "#000",
            border: "none", cursor: uploading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { if (!uploading) (e.currentTarget.style.transform = "scale(1.02)"); }}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          {uploading ? (
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg style={{ animation: "spin-slow 1s linear infinite" }} width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              Uploading…
            </span>
          ) : "Add to Catalog"}
        </button>
        <button
          onClick={() => { setName(""); setSku(""); setFile(null); setPreview(null); setError(""); }}
          style={{
            padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: "transparent", color: "var(--text-2)",
            border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
