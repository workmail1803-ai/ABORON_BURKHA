"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      toast("Enter any email and password (demo).", "error");
      return;
    }
    const name = email.split("@")[0].replace(/[._]/g, " ");
    signIn({ name: name.charAt(0).toUpperCase() + name.slice(1), email });
    toast("Welcome back to ABORON.", "success");
    router.push("/account");
  }

  return (
    <div className="container-wide grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <div className="card-surface p-8">
          <span className="font-display text-3xl font-semibold tracking-[0.18em] text-maroon">
            ABORON
          </span>
          <h1 className="mt-4 font-display text-2xl font-semibold">Welcome back</h1>
          <p className="mt-1 text-sm text-charcoal/60">
            Sign in to view orders & saved details.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  type="email"
                  className="field pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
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
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full">
              Sign in <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-charcoal/60">
            New here?{" "}
            <Link href="/register" className="font-semibold text-maroon hover:underline">
              Create an account
            </Link>
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-charcoal/45">
          Demo only — authentication is mocked. Any credentials will sign you in.
        </p>
      </div>
    </div>
  );
}
