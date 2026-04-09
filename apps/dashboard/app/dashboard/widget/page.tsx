"use client";
import { useState } from "react";
import { copyToClipboard } from "@/lib/utils";

export default function WidgetPage() {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState<"snippet" | "key" | null>(null);
  
  const apiKey = typeof window !== "undefined"
      ? (localStorage.getItem("tessella_api_key") ?? "tsl_your_api_key_here")
      : "tsl_your_api_key_here";

  const snippet = `<script
  src="https://cdn.tessella.ai/widget.js"
  data-api-key="${apiKey}"
  data-brand="your-brand-slug"
  defer
></script>`;

  const handleCopy = async (type: "snippet" | "key") => {
    const text = type === "snippet" ? snippet : apiKey;
    await copyToClipboard(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ padding: "32px 32px", height: "100%", overflowY: "auto" }}>
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
          Widget Embed
        </h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          Copy the snippet below and paste it into &lt;head&gt; to embed the Tessella visualizer on your website.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Embed snippet */}
          <div className="glass animate-fade-up delay-1" style={{ borderRadius: 16, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Embed Code</span>
              <button
                onClick={() => handleCopy("snippet")}
                style={{
                  padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500,
                  background: copied === "snippet" ? "rgba(34,197,94,0.1)" : "var(--bg-2)",
                  color: copied === "snippet" ? "#22c55e" : "var(--text-2)",
                  border: `1px solid ${copied === "snippet" ? "rgba(34,197,94,0.2)" : "var(--border)"}`,
                  cursor: "pointer", transition: "all 0.2s"
                }}
              >
                {copied === "snippet" ? "Copied" : "Copy code"}
              </button>
            </div>
            <pre style={{ margin: 0, padding: 16, background: "var(--bg)", borderRadius: 10, border: "1px solid var(--border)", overflowX: "auto" }}>
              <code style={{ fontSize: 13, fontFamily: "var(--mono)", color: "var(--text-2)", lineHeight: 1.6 }}>
                {snippet}
              </code>
            </pre>
          </div>

          {/* API Key */}
          <div className="glass animate-fade-up delay-2" style={{ borderRadius: 16, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Public API Key</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => setShowKey((v) => !v)}
                  style={{ padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500, background: "transparent", color: "var(--text-2)", border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
                >
                  {showKey ? "Hide" : "Reveal"}
                </button>
                <button
                  onClick={() => handleCopy("key")}
                  style={{
                    padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500,
                    background: copied === "key" ? "rgba(34,197,94,0.1)" : "var(--bg-2)",
                    color: copied === "key" ? "#22c55e" : "var(--text-2)",
                    border: `1px solid ${copied === "key" ? "rgba(34,197,94,0.2)" : "var(--border)"}`,
                    cursor: "pointer", transition: "all 0.2s"
                  }}
                >
                  {copied === "key" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
            <div style={{ padding: "12px 16px", background: "var(--bg)", borderRadius: 10, border: "1px solid var(--border)", fontFamily: "var(--mono)", fontSize: 13, color: "#fff" }}>
              {showKey ? apiKey : `${"•".repeat(20)}${apiKey.slice(-4)}`}
            </div>
            <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 12 }}>
              This key is safe to be embedded in your website&apos;s HTML. It is restricted to your authorized domains.
            </p>
          </div>
        </div>

        {/* Live Preview Dummy */}
        <div className="glass animate-fade-up delay-3" style={{ borderRadius: 16, padding: 24, display: "flex", flexDirection: "column" }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 16 }}>Widget Simulator</h2>
          <div style={{ flex: 1, border: "1px dashed var(--border)", borderRadius: 12, background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            
            <div style={{ position: "absolute", inset: 0, opacity: 0.1, backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
            
            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-flex", padding: 16, borderRadius: "50%", background: "var(--bg-2)", marginBottom: 16 }}>
                <svg width="24" height="24" fill="none" stroke="var(--text-2)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                </svg>
              </div>
              <p style={{ fontSize: 14, fontWeight: 500, color: "var(--text-2)" }}>Waiting for embed...</p>
              <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 8, maxWidth: 200, margin: "8px auto 0" }}>
                Add the snippet to your site to test the live widget integration.
              </p>
            </div>

            {/* Simulated floating button */}
            <div className="glass animate-fade-up delay-5" style={{ position: "absolute", bottom: 20, right: 20, padding: "10px 16px", borderRadius: 99, background: "#fff", color: "#000", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, cursor: "not-allowed", boxShadow: "0 8px 16px rgba(0,0,0,0.5)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#000"><polygon points="12,2 22,19 2,19"/></svg>
              Visualize in Room
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
