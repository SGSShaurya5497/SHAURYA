"use client";
import { useState, useEffect } from "react";

interface BillingInfo {
  plan: "starter" | "growth" | "enterprise";
  usageCount: number;
  monthlyLimit: number;
  stripeCustomerId: string | null;
}

const PLAN_META = {
  starter:    { label: "Developer",  tag: "Free",     limit: 50 },
  growth:     { label: "Pro",        tag: "$49/mo",   limit: 1000 },
  enterprise: { label: "Enterprise", tag: "Custom",   limit: Infinity },
} as const;

async function apiPost(path: string): Promise<{ url?: string; error?: string }> {
  const key = typeof window !== "undefined" ? localStorage.getItem("tessella_api_key") ?? "" : "";
  const res = await fetch(`http://localhost:4000${path}`, {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({}),
  });
  return res.json();
}

export default function BillingPage() {
  const [billing, setBilling] = useState<BillingInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<"checkout" | "portal" | null>(null);

  useEffect(() => {
    const plan = (localStorage.getItem("tessella_plan") ?? "starter") as BillingInfo["plan"];
    setBilling({
      plan, usageCount: parseInt(localStorage.getItem("tessella_usage") ?? "12"),
      monthlyLimit: PLAN_META[plan].limit, stripeCustomerId: localStorage.getItem("tessella_stripe_customer") ?? null,
    });
    setLoading(false);
  }, []);

  const handleUpgrade = async (plan: "starter" | "growth") => {
    setActionLoading("checkout");
    try {
      const key = localStorage.getItem("tessella_api_key") ?? "";
      const res = await fetch("http://localhost:4000/api/stripe/checkout", {
        method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url; else alert(data.error ?? "Failed to create checkout");
    } finally { setActionLoading(null); }
  };

  const handlePortal = async () => {
    setActionLoading("portal");
    try {
      const data = await apiPost("/api/stripe/portal");
      if (data.url) window.location.href = data.url; else alert(data.error ?? "Failed to open portal");
    } finally { setActionLoading(null); }
  };

  if (loading) return null;
  if (!billing) return null;

  const meta = PLAN_META[billing.plan];
  const pct = billing.monthlyLimit === Infinity ? 0 : Math.min(100, (billing.usageCount / billing.monthlyLimit) * 100);

  return (
    <div style={{ padding: "32px 32px", height: "100%", overflowY: "auto", maxWidth: 800 }}>
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
          Billing & Usage
        </h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          Manage your subscription plan, payment method, and API usage.
        </p>
      </div>

      {/* Current plan */}
      <div className="glass animate-fade-up delay-1" style={{ borderRadius: 16, padding: 24, marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Current Plan
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>{meta.label}</span>
              <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 99, background: "rgba(255,255,255,0.08)", color: "var(--text-2)", border: "1px solid var(--border)", fontWeight: 500 }}>
                {meta.tag}
              </span>
            </div>
          </div>
          {billing.stripeCustomerId && (
            <button
              onClick={handlePortal} disabled={actionLoading !== null}
              style={{
                padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                background: "var(--bg-1)", color: "#fff", border: "1px solid var(--border)",
                cursor: actionLoading !== null ? "not-allowed" : "pointer", transition: "all 0.2s"
              }}
              onMouseEnter={e => { if (actionLoading === null) e.currentTarget.style.borderColor = "var(--border-2)"; }}
              onMouseLeave={e => { if (actionLoading === null) e.currentTarget.style.borderColor = "var(--border)"; }}
            >
              {actionLoading === "portal" ? "Redirecting…" : "Manage Billing ↗"}
            </button>
          )}
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-2)", marginBottom: 8, fontWeight: 500 }}>
            <span>API Visualizations this month</span>
            <span style={{ fontFamily: "var(--mono)" }}>
              {billing.usageCount.toLocaleString()} / {billing.monthlyLimit === Infinity ? "∞" : billing.monthlyLimit.toLocaleString()}
            </span>
          </div>
          <div style={{ height: 6, background: "var(--bg)", borderRadius: 99, border: "1px solid var(--border)", overflow: "hidden" }}>
            {billing.monthlyLimit !== Infinity && (
              <div style={{ height: "100%", width: `${pct}%`, background: pct > 85 ? "#f87171" : "#fff", borderRadius: 99 }} />
            )}
          </div>
          {pct > 85 && <p style={{ fontSize: 12, color: "#f87171", marginTop: 8 }}>⚠ You&apos;re approaching your limit.</p>}
        </div>
      </div>

      {/* Upgrade */}
      {billing.plan !== "enterprise" && (
        <div className="animate-fade-up delay-2">
          <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 16 }}>Available Plans</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            
            {/* Pro Card */}
            <div className="glass" style={{ borderRadius: 16, padding: 24, position: "relative", overflow: "hidden" }}>
              {billing.plan === "starter" && (
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #fff, transparent)" }} />
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Pro</h3>
                  <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>1,000 visualizations/mo</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>$49</p>
                  <p style={{ fontSize: 11, color: "var(--text-3)" }}>per month</p>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: "0 0 24px", padding: 0, fontSize: 13, color: "var(--text-2)", display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "#fff" }}>✓</span> 1,000 AI renders</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "#fff" }}>✓</span> Priority processing queue</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "#fff" }}>✓</span> Dedicated embed widget</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "#fff" }}>✓</span> Advanced analytics</li>
              </ul>
              <button
                onClick={() => handleUpgrade("growth")}
                disabled={actionLoading !== null || billing.plan === "growth"}
                style={{
                  width: "100%", padding: "10px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                  background: billing.plan === "growth" ? "var(--bg-2)" : "#fff",
                  color: billing.plan === "growth" ? "var(--text-3)" : "#000",
                  border: "none", cursor: (actionLoading !== null || billing.plan === "growth") ? "default" : "pointer",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={e => { if (billing.plan !== "growth" && actionLoading === null) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                {actionLoading === "checkout" ? "Starting checkout…" : billing.plan === "growth" ? "Current Plan" : "Upgrade to Pro"}
              </button>
            </div>

            {/* Enterprise Card */}
            <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Enterprise</h3>
                  <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>Unlimited scale</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Custom</p>
                  <p style={{ fontSize: 11, color: "var(--text-3)" }}>annual contract</p>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: "0 0 24px", padding: 0, fontSize: 13, color: "var(--text-2)", display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "var(--text-3)" }}>✓</span> Unlimited AI renders</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "var(--text-3)" }}>✓</span> 99.9% guaranteed SLA</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "var(--text-3)" }}>✓</span> White-label integration</li>
                <li style={{ display: "flex", gap: 8 }}><span style={{ color: "var(--text-3)" }}>✓</span> Dedicated account manager</li>
              </ul>
              <a
                href="mailto:sales@tessella.ai"
                style={{
                  display: "block", width: "100%", padding: "10px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                  background: "transparent", color: "#fff", border: "1px solid var(--border)",
                  textAlign: "center", textDecoration: "none", transition: "all 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-2)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                Contact Sales
              </a>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
