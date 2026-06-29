import Link from "next/link";
import { Mail, MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";
import { CATEGORIES, STORE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-24 bg-charcoal text-ivory/80">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display text-2xl font-semibold tracking-[0.18em] text-ivory">
            ABORON
          </span>
          <p className="bn mt-3 text-sm text-gold-light">{STORE.taglineBn}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">
            Premium modest fashion, thoughtfully made for the modern Bangladeshi
            woman — in-store on Elephant Road and online, nationwide.
          </p>
          <div className="mt-5 flex gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-gold hover:text-maroon-deep">
              <Facebook className="h-4 w-4" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-gold hover:text-maroon-deep">
              <Instagram className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-luxe text-ivory">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/shop?category=${c.id}`}
                  className="text-ivory/60 transition hover:text-gold-light"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-luxe text-ivory">
            Help
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/track" className="text-ivory/60 hover:text-gold-light">Track Order</Link></li>
            <li><Link href="/shop" className="text-ivory/60 hover:text-gold-light">Size Guide</Link></li>
            <li><Link href="/about" className="text-ivory/60 hover:text-gold-light">About Us</Link></li>
            <li><Link href="/contact" className="text-ivory/60 hover:text-gold-light">Contact &amp; Returns</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-luxe text-ivory">
            Visit Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-ivory/60">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {STORE.address}
            </li>
            <li className="flex gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold" /> {STORE.phone}
            </li>
            <li className="flex gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold" /> {STORE.email}
            </li>
            <li className="flex gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold" /> {STORE.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-2 py-5 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} ABORON. All prices in Bangladeshi Taka (৳).</p>
          <p className="flex items-center gap-2">
            <span className="badge-sandbox">Demo / Sandbox build</span>
            Payments are simulated — no real transactions.
          </p>
        </div>
      </div>
    </footer>
  );
}
