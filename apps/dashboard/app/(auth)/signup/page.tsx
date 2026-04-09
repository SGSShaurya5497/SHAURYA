"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [brandName, setBrandName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/api/auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ brandName, email, password }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Signup failed");

      if (data.apiKey) localStorage.setItem("tessella_api_key", data.apiKey);
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#1a1a1a" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-10"
        style={{ background: "#111", border: "1px solid #2a2a2a" }}
      >
        <div className="mb-8 text-center">
          <div className="text-3xl mb-2" style={{ color: "#c9a96e" }}>◆</div>
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="text-sm mt-1" style={{ color: "#666" }}>
            Free to start — no credit card required
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { label: "Brand name", value: brandName, set: setBrandName, type: "text", placeholder: "Acme Stone Co." },
            { label: "Email", value: email, set: setEmail, type: "email", placeholder: "you@brand.com" },
            { label: "Password", value: password, set: setPassword, type: "password", placeholder: "Min 8 characters" },
          ].map(({ label, value, set, type, placeholder }) => (
            <div key={label}>
              <label className="text-xs mb-1 block" style={{ color: "#888" }}>
                {label}
              </label>
              <input
                type={type}
                value={value}
                onChange={(e) => set(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#c9a96e")}
                onBlur={(e) => (e.target.style.borderColor = "#2a2a2a")}
              />
            </div>
          ))}

          {error && (
            <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>
          )}

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-all mt-1"
            style={{
              background: loading ? "#333" : "#c9a96e",
              color: loading ? "#666" : "#111",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </div>

        <p className="text-center text-sm mt-6" style={{ color: "#555" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#c9a96e" }} className="hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
