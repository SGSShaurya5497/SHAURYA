"use client";
import { useState, useCallback, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { useVisualizer } from "@/hooks/useVisualizer";
import { useCatalog } from "@/hooks/useCatalog";

export default function RoomVisualizer() {
  const [roomFile, setRoomFile] = useState<File | null>(null);
  const [roomPreview, setRoomPreview] = useState<string | null>(null);
  const [selectedSlabId, setSelectedSlabId] = useState<string | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const { status, outputUrl, processingTimeMs, error, visualize, reset } = useVisualizer();
  const { slabs } = useCatalog();

  const onDrop = useCallback((files: File[]) => {
    const f = files[0];
    if (!f) return;
    setRoomFile(f);
    setRoomPreview(URL.createObjectURL(f));
    reset();
  }, [reset]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { "image/*": [] }, multiple: false, maxSize: 10 * 1024 * 1024,
  });

  const selectedSlab = slabs.find((s) => s.id === selectedSlabId);

  const handleVisualize = () => {
    if (!roomFile || !selectedSlabId || !selectedSlab) return;
    visualize(roomFile, selectedSlabId, selectedSlab.imageUrl);
  };

  const handleSliderMouseDown = (e: React.MouseEvent) => {
    const startX = e.clientX;
    const container = sliderRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    const onMove = (ev: MouseEvent) => {
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setSliderPos(Math.min(Math.max(pct, 2), 98));
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const shareWhatsApp = () => {
    if (!outputUrl) return;
    const msg = encodeURIComponent(`Check out this room visualization! ${outputUrl}`);
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  };

  const handleDownload = async () => {
    if (!outputUrl) return;
    const a = document.createElement("a");
    a.href = outputUrl; a.download = "tessella-visualization.jpg"; a.click();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
      {/* Step 1 — Room photo */}
      <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 24, height: 24, borderRadius: 12, background: "var(--text)", color: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>1</div>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Upload Room Photo</h2>
        </div>
        
        <div
          {...getRootProps()}
          style={{
            border: `1px dashed ${isDragActive ? "#fff" : "var(--border)"}`,
            background: isDragActive ? "rgba(255,255,255,0.02)" : "var(--bg-1)",
            borderRadius: 12, minHeight: roomPreview ? "auto" : 200,
            padding: roomPreview ? 0 : 32,
            cursor: "pointer", transition: "all 0.2s ease",
            position: "relative", overflow: "hidden"
          }}
          onMouseEnter={e => { if (!isDragActive && !roomPreview) e.currentTarget.style.borderColor = "var(--border-2)"; }}
          onMouseLeave={e => { if (!isDragActive && !roomPreview) e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <input {...getInputProps()} />
          {roomPreview ? (
            <div style={{ position: "relative", width: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={roomPreview} alt="Room" style={{ width: "100%", maxHeight: 360, objectFit: "cover", display: "block" }} />
              <div
                style={{
                  position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: 0, transition: "opacity 0.2s"
                }}
                className="group-hover:opacity-100" // Not using group/peer here, attach event manually
                onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                onMouseLeave={e => e.currentTarget.style.opacity = "0"}
              >
                <div style={{ background: "var(--bg)", border: "1px solid var(--border)", padding: "8px 16px", borderRadius: 99, color: "#fff", fontSize: 13, fontWeight: 500 }}>
                  Replace image
                </div>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              <svg width="32" height="32" fill="none" stroke="var(--text-3)" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: "0 auto 12px" }}>
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <p style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>{isDragActive ? "Drop to upload" : "Drag & drop your photo"}</p>
              <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 6 }}>JPG, PNG or WEBP up to 10MB</p>
            </div>
          )}
        </div>
      </div>

      {/* Step 2 — Slab selector */}
      <div className="glass" style={{ borderRadius: 16, padding: 24, opacity: roomPreview ? 1 : 0.5, pointerEvents: roomPreview ? "auto" : "none", transition: "all 0.3s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 24, height: 24, borderRadius: 12, background: roomPreview ? "var(--text)" : "var(--bg-2)", color: roomPreview ? "var(--bg)" : "var(--text-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, transition: "all 0.3s" }}>2</div>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: roomPreview ? "#fff" : "var(--text-3)", transition: "color 0.3s" }}>Select a Slab</h2>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 12 }}>
          {slabs.map((slab) => {
            const isSel = selectedSlabId === slab.id;
            return (
              <button
                key={slab.id}
                onClick={() => setSelectedSlabId(slab.id)}
                style={{
                  padding: 0, background: "var(--bg-1)", border: `1px solid ${isSel ? "#fff" : "var(--border)"}`,
                  borderRadius: 10, overflow: "hidden", cursor: "pointer", transition: "all 0.2s",
                  boxShadow: isSel ? "0 0 0 1px #fff" : "none"
                }}
                onMouseEnter={e => { if (!isSel) e.currentTarget.style.borderColor = "var(--border-2)"; }}
                onMouseLeave={e => { if (!isSel) e.currentTarget.style.borderColor = "var(--border)"; }}
                title={slab.name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slab.imageUrl} alt={slab.name} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
                <div style={{ padding: "6px 8px", background: isSel ? "#fff" : "var(--bg-2)", transition: "all 0.2s" }}>
                  <p style={{ fontSize: 11, fontWeight: 500, color: isSel ? "#000" : "var(--text-2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: "center" }}>
                    {slab.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3 — Visualize */}
      <div style={{ display: "flex", gap: 12, opacity: selectedSlabId ? 1 : 0.5, pointerEvents: selectedSlabId ? "auto" : "none", transition: "all 0.3s" }}>
        <button
          onClick={handleVisualize}
          disabled={!roomFile || !selectedSlabId || status === "loading"}
          style={{
            flex: 1, padding: "14px", borderRadius: 12, fontSize: 14, fontWeight: 600,
            background: status === "loading" ? "var(--bg-2)" : "#fff",
            color: status === "loading" ? "var(--text-3)" : "#000",
            border: "none", cursor: status === "loading" ? "not-allowed" : "pointer",
            transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}
          onMouseEnter={e => { if (status !== "loading") e.currentTarget.style.transform = "scale(1.01)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
        >
          {status === "loading" ? (
            <>
              <svg style={{ animation: "spin-slow 1s linear infinite" }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              Rendering… this takes about 10 seconds
            </>
          ) : (
             "Visualize Now"
          )}
        </button>
        {(status === "done" || status === "error") && (
          <button
            onClick={reset}
            style={{
              padding: "0 24px", borderRadius: 12, fontSize: 13, fontWeight: 500,
              background: "transparent", color: "var(--text-2)", border: "1px solid var(--border)",
              cursor: "pointer", transition: "all 0.2s"
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
          >
            Start Over
          </button>
        )}
      </div>

      {/* Loading skeleton */}
      {status === "loading" && (
        <div className="glass animate-pulse" style={{ height: 400, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border-2)", borderTopColor: "#fff", animation: "spin-slow 1s linear infinite" }} />
          <p style={{ fontSize: 14, color: "var(--text-2)", fontWeight: 500 }} className="shimmer-text">AI is mapping your room...</p>
        </div>
      )}

      {/* Error */}
      {status === "error" && (
        <div style={{ padding: 16, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 12, color: "#f87171", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          {error}
        </div>
      )}

      {/* Before/after result */}
      {status === "done" && outputUrl && roomPreview && (
        <div className="glass animate-fade-up" style={{ borderRadius: 16, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", display: "flex", alignItems: "center", gap: 8 }}>
              Rendered Result
              {processingTimeMs && (
                <span style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 400, padding: "2px 8px", background: "var(--bg-2)", borderRadius: 99 }}>
                  {(processingTimeMs / 1000).toFixed(1)}s
                </span>
              )}
            </h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={handleDownload}
                style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, background: "var(--bg-2)", color: "#fff", border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--border-2)"}
                onMouseLeave={e => e.currentTarget.style.background = "var(--bg-2)"}
              >
                Download
              </button>
              <button
                onClick={shareWhatsApp}
                style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, background: "#25D366", color: "#fff", border: "none", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                WhatsApp
              </button>
            </div>
          </div>

          {/* Slider comparison */}
          <div
            ref={sliderRef}
            style={{ position: "relative", borderRadius: 12, overflow: "hidden", height: 440, cursor: "col-resize", userSelect: "none" }}
            onMouseDown={handleSliderMouseDown}
          >
            {/* After */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={outputUrl} alt="After" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            
            {/* Before */}
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", width: `${sliderPos}%` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={roomPreview} alt="Before" style={{ position: "absolute", inset: 0, width: sliderRef.current?.offsetWidth ?? "100%", height: "100%", objectFit: "cover" }} />
            </div>

            {/* Divider line & handle */}
            <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sliderPos}%`, transform: "translateX(-50%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 2, height: "100%", background: "#fff", boxShadow: "0 0 10px rgba(0,0,0,0.5)" }} />
              <div style={{ position: "absolute", width: 32, height: 32, borderRadius: "50%", background: "#fff", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 9l-3 3 3 3m8-6l3 3-3 3"/></svg>
              </div>
            </div>

            {/* Labels */}
            <div style={{ position: "absolute", bottom: 16, left: 16, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 500, color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }}>
              Original Room
            </div>
            <div style={{ position: "absolute", bottom: 16, right: 16, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(4px)", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, color: "#000", border: "1px solid rgba(0,0,0,0.1)" }}>
              {selectedSlab?.name} Render
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
