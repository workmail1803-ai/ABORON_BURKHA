"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { User2, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast("Please fill in all fields (demo).", "error");
      return;
    }
    signIn({ name: form.name, email: form.email });
    toast("Account created — welcome to ABORON!", "success");
    router.push("/account");
  }

  return (
    <div className="container-wide grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <div className="card-surface p-8">
          <span className="font-display text-3xl font-semibold tracking-[0.18em] text-maroon">
            ABORON
          </span>
          <h1 className="mt-4 font-display text-2xl font-semibold">Create your account</h1>
          <p className="mt-1 text-sm text-charcoal/60">
            Faster checkout and order history.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="label">Full name</label>
              <div className="relative">
                <User2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  className="field pl-9"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ayesha Rahman"
                />
              </div>
            </div>
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  type="email"
                  className="field pl-9"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Choose a password"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full">
              Create account <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-charcoal/60">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-maroon hover:underline">
              Sign in
            </Link>
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-charcoal/45">
          Demo only — no real account is created or stored on a server.
        </p>
      </div>
    </div>
  );
}
