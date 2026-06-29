"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Lock, User2, ShieldCheck, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-maroon-veil" />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Login failed.");
      setLoading(false);
      return;
    }
    router.replace(params.get("from") || "/admin");
    router.refresh();
  }

  return (
    <div className="grid min-h-screen place-items-center bg-maroon-veil px-6">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <span className="font-display text-4xl font-semibold tracking-[0.18em] text-ivory">
            ABORON
          </span>
          <p className="mt-1 text-xs font-semibold uppercase tracking-luxe text-gold-light">
            Admin Console
          </p>
        </div>

        <form
          onSubmit={submit}
          className="mt-8 rounded-2xl bg-ivory p-7 shadow-lift"
        >
          <h1 className="font-display text-2xl font-semibold">Sign in</h1>
          <p className="mt-1 text-sm text-charcoal/60">Restricted to store staff.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="label">Username</label>
              <div className="relative">
                <User2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  className="field pl-9"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  type="password"
                  className="field pl-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </div>
            </div>
          </div>

          {error && <p className="mt-3 text-sm text-maroon">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            {loading ? "Signing in…" : (<>Sign in <ArrowRight className="h-4 w-4" /></>)}
          </button>

          <div className="mt-5 rounded-xl bg-cream/70 p-3 text-center text-xs text-charcoal/60">
            <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-gold-deep" />
            Demo credentials — <span className="font-mono font-semibold">admin</span> /{" "}
            <span className="font-mono font-semibold">aboron123</span>
          </div>
        </form>
      </div>
    </div>
  );
}
