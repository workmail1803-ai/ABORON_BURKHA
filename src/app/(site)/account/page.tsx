"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PackageSearch, LogOut, ShoppingBag, Heart } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";

export default function AccountPage() {
  const { user, ready, signOut } = useAuth();
  const router = useRouter();
  const toast = useToast();

  if (ready && !user) {
    return (
      <div className="container-wide grid min-h-[60vh] place-items-center py-12">
        <div className="card-surface grid max-w-md place-items-center px-6 py-14 text-center">
          <h1 className="font-display text-2xl font-semibold">You&apos;re not signed in</h1>
          <p className="mt-1 text-sm text-charcoal/60">Sign in to view your account.</p>
          <Link href="/login" className="btn-primary mt-5">Sign in</Link>
        </div>
      </div>
    );
  }

  if (!user) return <div className="container-wide py-24" />;

  return (
    <div className="container-wide max-w-4xl py-12">
      <div className="card-surface flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-maroon text-xl font-semibold text-ivory">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1 className="font-display text-2xl font-semibold">{user.name}</h1>
            <p className="text-sm text-charcoal/55">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => {
            signOut();
            toast("Signed out.", "info");
            router.push("/");
          }}
          className="btn-outline"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { href: "/track", icon: PackageSearch, title: "Track orders", desc: "Follow your deliveries" },
          { href: "/shop", icon: ShoppingBag, title: "Continue shopping", desc: "Browse new arrivals" },
          { href: "/shop", icon: Heart, title: "Wishlist", desc: "Demo placeholder" },
        ].map((c) => (
          <Link key={c.title} href={c.href} className="card-surface group p-6 transition hover:-translate-y-1 hover:shadow-lift">
            <c.icon className="h-6 w-6 text-gold-deep" />
            <p className="mt-3 font-display text-lg font-semibold">{c.title}</p>
            <p className="text-sm text-charcoal/55">{c.desc}</p>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-charcoal/45">
        Demo account — data is stored only in your browser.
      </p>
    </div>
  );
}
