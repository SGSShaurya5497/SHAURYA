"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [apiKey, setApiKey]     = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const router = useRouter();

  const devBypass = () => {
    localStorage.setItem("tessella_api_key", "tsl_dev_mode");
    router.push("/dashboard");
  };

  const handleSubmit = async () => {
    if (!email || !password) { setError("Fill in email and password"); return; }
    setLoading(true); setError("");
    try {
      if (apiKey) {
        localStorage.setItem("tessella_api_key", apiKey);
        router.push("/dashboard");
        return;
      }
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Login failed");
      localStorage.setItem("tessella_api_key", data.brand?.api_key ?? data.apiKey ?? "");
      router.push("/dashboard");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg)", fontFamily: "var(--font)" }}>

      {/* ── Left panel — branding ── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[45%] p-12"
        style={{ borderRight: "1px solid var(--border)" }}
      >
        <div className="animate-fade-in">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <polygon points="12,2 22,19 2,19"/>
            </svg>
            <span style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Tessella</span>
          </div>
        </div>

        <div className="space-y-6 animate-fade-up delay-1">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
            style={{ border: "1px solid var(--border-2)", color: "var(--text-2)" }}
          >
            <span
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#22c55e",
                display: "inline-block",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            AI Visualization Platform
          </div>

          <h2 style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.1, color: "#fff", letterSpacing: "-0.03em" }}>
            Turn browsers<br />into buyers.
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-2)", lineHeight: 1.7, maxWidth: 380 }}>
            Let customers visualize your stone and tile catalog in their own rooms — before they buy.
          </p>

          {/* Testimonial */}
          <div
            className="rounded-2xl p-5 space-y-3"
            style={{ background: "var(--bg-2)", border: "1px solid var(--border)" }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" fill="#fff" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.6 }}>
              &ldquo;Conversion rate went up 34% in the first month. Customers love seeing the tile in their own bathroom.&rdquo;
            </p>
            <div className="flex items-center gap-2">
              <div
                style={{ width: 28, height: 28, borderRadius: "50%", background: "#222", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff" }}
              >M</div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>Mihail B.</p>
                <p style={{ fontSize: 12, color: "var(--text-3)" }}>VP Sales, MarbleHaus</p>
              </div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 12, color: "var(--text-3)" }} className="animate-fade-in delay-3">
          © 2026 Tessella AI, Inc.
        </p>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-8">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 animate-fade-in">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <polygon points="12,2 22,19 2,19"/>
            </svg>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Tessella</span>
          </div>

          <div className="space-y-2 animate-fade-up">
            <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
              Welcome back
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-2)" }}>Sign in to your brand account</p>
          </div>

          {error && (
            <div
              className="animate-scale-in rounded-xl px-4 py-3 text-sm"
              style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}
            >
              {error}
            </div>
          )}

          <div className="space-y-3 animate-fade-up delay-1">
            {/* Email */}
            <div className="space-y-1.5">
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-2)" }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                placeholder="you@brand.com"
                style={{
                  width: "100%", padding: "10px 14px", fontSize: 14,
                  background: "var(--bg-2)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius)", color: "#fff", outline: "none",
                  transition: "border-color 0.2s",
                  fontFamily: "var(--font)",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(255,255,255,0.3)")}
                onBlur={e  => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-2)" }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                placeholder="••••••••••"
                style={{
                  width: "100%", padding: "10px 14px", fontSize: 14,
                  background: "var(--bg-2)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius)", color: "#fff", outline: "none",
                  transition: "border-color 0.2s",
                  fontFamily: "var(--font)",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(255,255,255,0.3)")}
                onBlur={e  => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            {/* API Key fallback */}
            <div className="space-y-1.5">
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-3)" }}>
                API Key <span style={{ color: "var(--text-3)", fontWeight: 400 }}>(optional fallback)</span>
              </label>
              <input
                type="text"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="tsl_..."
                style={{
                  width: "100%", padding: "10px 14px", fontSize: 13,
                  background: "var(--bg-1)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius)", color: "var(--text-2)", outline: "none",
                  transition: "border-color 0.2s",
                  fontFamily: "var(--mono)",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(255,255,255,0.2)")}
                onBlur={e  => (e.target.style.borderColor = "var(--border)")}
              />
            </div>
          </div>

          <div className="space-y-3 animate-fade-up delay-2">
            {/* Primary button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%", padding: "11px", fontSize: 14, fontWeight: 600,
                background: loading ? "#222" : "#fff",
                color: "#000", border: "none",
                borderRadius: "var(--radius)", cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                fontFamily: "var(--font)",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={e => { if (!loading) (e.currentTarget.style.transform = "scale(1.01)"); }}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              {loading ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <svg style={{ animation: "spin-slow 1s linear infinite" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                  Signing in…
                </span>
              ) : "Sign in →"}
            </button>

            {/* Dev bypass */}
            <button
              onClick={devBypass}
              style={{
                width: "100%", padding: "11px", fontSize: 13, fontWeight: 500,
                background: "transparent",
                color: "var(--text-2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)", cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "var(--font)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--border-2)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              ⚡ Dev mode — skip auth
            </button>
          </div>

          <p style={{ fontSize: 13, color: "var(--text-3)", textAlign: "center" }} className="animate-fade-in delay-3">
            No account?{" "}
            <Link
              href="/signup"
              style={{ color: "var(--text-2)", textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.2)" }}
            >
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
