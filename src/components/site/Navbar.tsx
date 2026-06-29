"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  ShoppingBag,
  User2,
  X,
  Search,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useAuth } from "@/components/auth/AuthProvider";
import { CATEGORIES, STORE } from "@/lib/constants";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/track", label: "Track Order" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, ready } = useCart();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-maroon-deep text-ivory">
        <div className="container-wide flex h-9 items-center justify-center gap-2 text-[11px] sm:justify-between">
          <span className="bn hidden sm:inline text-ivory/80">
            {STORE.taglineBn} — সারা বাংলাদেশে হোম ডেলিভারি
          </span>
          <span className="font-medium tracking-wide text-gold-light">
            Free shipping over ৳5,000 · Cash on Delivery available
          </span>
          <span className="hidden items-center gap-1 text-ivory/70 sm:flex">
            <MapPin className="h-3 w-3" /> Elephant Road, Dhaka
          </span>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-sand bg-ivory/90 backdrop-blur-md shadow-soft"
            : "border-transparent bg-ivory",
        )}
      >
        <nav className="container-wide flex h-16 items-center justify-between gap-4">
          <button
            className="-ml-2 rounded-lg p-2 text-charcoal lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="group flex flex-col items-center lg:items-start">
            <span className="font-display text-2xl font-semibold leading-none tracking-[0.18em] text-maroon">
              ABORON
            </span>
            <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-luxe text-gold-deep lg:block">
              Modest Couture
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "link-underline text-sm font-medium tracking-wide text-charcoal/80 hover:text-maroon",
                    pathname === item.href && "text-maroon after:w-full",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/shop"
              className="rounded-full p-2 text-charcoal/80 transition hover:bg-sand/60 hover:text-maroon"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </Link>
            <Link
              href={user ? "/account" : "/login"}
              className="hidden rounded-full p-2 text-charcoal/80 transition hover:bg-sand/60 hover:text-maroon sm:inline-flex"
              aria-label="Account"
            >
              <User2 className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              className="relative rounded-full p-2 text-charcoal/80 transition hover:bg-sand/60 hover:text-maroon"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {ready && itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-maroon-deep">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[82%] max-w-xs flex-col bg-ivory p-6 shadow-lift lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-semibold tracking-[0.18em] text-maroon">
                  ABORON
                </span>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5 text-charcoal" />
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-charcoal hover:bg-sand/60"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-luxe text-gold-deep">
                Categories
              </p>
              <div className="mt-2 flex flex-col gap-0.5">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    href={`/shop?category=${c.id}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-charcoal/80 hover:bg-sand/60"
                  >
                    <span>{c.label}</span>
                    <span className="bn text-xs text-charcoal/50">{c.labelBn}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <Link href={user ? "/account" : "/login"} className="btn-outline w-full">
                  <User2 className="h-4 w-4" />
                  {user ? user.name.split(" ")[0] : "Login / Register"}
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
