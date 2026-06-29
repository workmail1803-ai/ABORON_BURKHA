import Link from "next/link";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Banknote,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { toProductDTO } from "@/lib/serialize";
import { CATEGORIES } from "@/lib/constants";
import { ProductCard } from "@/components/site/ProductCard";
import { CategoryCard } from "@/components/site/CategoryCard";
import { ProductMedia } from "@/components/ProductMedia";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const TRUST = [
  { icon: Truck, title: "Nationwide delivery", desc: "All 64 districts, 2–4 days" },
  { icon: Banknote, title: "Cash on Delivery", desc: "Pay when it arrives" },
  { icon: ShieldCheck, title: "Authentic fabrics", desc: "Quality-checked, every piece" },
  { icon: Sparkles, title: "Easy 7-day returns", desc: "Hassle-free exchange" },
];

export default async function HomePage() {
  const [featuredRaw, newestRaw, counts] = await Promise.all([
    prisma.product.findMany({ where: { featured: true }, take: 8 }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.product.groupBy({ by: ["category"], _count: { _all: true } }),
  ]);
  const featured = featuredRaw.map(toProductDTO);
  const newest = newestRaw.map(toProductDTO);
  const countMap = Object.fromEntries(
    counts.map((c) => [c.category, c._count._all]),
  );

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-maroon-veil text-ivory">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-wide grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <span className="eyebrow text-gold-light">
              <span className="h-px w-8 bg-gold" /> Modest Couture · Bangladesh
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
              Grace, woven into
              <span className="block gold-text">every thread.</span>
            </h1>
            <p className="bn mt-4 text-lg text-gold-light/90">
              শালীনতায় আভিজাত্য — আপনার জন্য নিখুঁত বোরকা, আবায়া ও হিজাব।
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ivory/70">
              Burkha, abaya, hijab, niqab &amp; khimar — refined silhouettes and
              honest fabrics, from our Elephant Road boutique to your doorstep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-gold">
                Shop the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="btn border border-ivory/25 px-6 py-3 text-ivory hover:bg-white/10"
              >
                Track an order
              </Link>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              <div>
                <p className="font-display text-2xl font-semibold text-gold-light">19+</p>
                <p className="text-ivory/60">Curated styles</p>
              </div>
              <div className="border-l border-white/15 pl-8">
                <p className="font-display text-2xl font-semibold text-gold-light">6</p>
                <p className="text-ivory/60">Categories</p>
              </div>
              <div className="border-l border-white/15 pl-8">
                <p className="font-display text-2xl font-semibold text-gold-light">৳60</p>
                <p className="text-ivory/60">Dhaka delivery</p>
              </div>
            </div>
          </Reveal>

          {/* Arched tile cluster */}
          <Reveal delay={0.15} className="relative hidden lg:block">
            <div className="relative mx-auto grid h-[520px] w-full max-w-md grid-cols-2 gap-4">
              <div className="mt-10 overflow-hidden rounded-t-[140px] rounded-b-2xl shadow-lift ring-1 ring-gold/30">
                <ProductMedia src={px(14876544)} label="Abaya" category="abaya" />
              </div>
              <div className="overflow-hidden rounded-t-[140px] rounded-b-2xl shadow-lift ring-1 ring-gold/30">
                <ProductMedia src={px(8995906)} label="Hijab" category="hijab" />
              </div>
              <div className="col-span-2 -mt-2 overflow-hidden rounded-2xl shadow-lift ring-1 ring-gold/30">
                <div className="aspect-[16/7]">
                  <ProductMedia src={px(13838842)} label="Burkha Collection" category="burkha" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Trust strip */}
        <div className="border-t border-white/10 bg-ink/30">
          <div className="container-wide grid grid-cols-2 gap-4 py-6 sm:grid-cols-4">
            {TRUST.map((t) => (
              <div key={t.title} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 ring-1 ring-gold/20">
                  <t.icon className="h-5 w-5 text-gold-light" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ivory">{t.title}</p>
                  <p className="text-xs text-ivory/55">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="container-wide py-16 lg:py-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Shop by category</span>
            <h2 className="mt-2 font-display text-4xl font-semibold">
              Find your silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="link-underline text-sm font-semibold text-maroon"
          >
            View all products →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <CategoryCard
              key={c.id}
              category={c}
              count={countMap[c.id] ?? 0}
            />
          ))}
        </div>
      </section>

      {/* ---------------- Featured ---------------- */}
      <section className="bg-cream/60 py-16 lg:py-24">
        <div className="container-wide">
          <Reveal className="mb-10 text-center">
            <span className="eyebrow justify-center">Curated for you</span>
            <h2 className="mt-2 font-display text-4xl font-semibold">
              The Featured Collection
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-charcoal/60">
              Our most-loved pieces this season — chosen for cut, drape and
              everyday ease.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Editorial banner ---------------- */}
      <section className="container-wide py-16 lg:py-24">
        <Reveal className="overflow-hidden rounded-3xl bg-charcoal">
          <div className="grid items-center gap-8 p-10 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow text-gold-light">Crafted with intention</span>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ivory">
                Modesty, without compromise on beauty.
              </h2>
              <p className="bn mt-3 text-gold-light/90">
                প্রতিটি পোশাকে যত্ন, প্রতিটি সেলাইয়ে আভিজাত্য।
              </p>
              <p className="mt-4 max-w-md text-ivory/70">
                From breathable everyday jersey hijabs to occasion abayas with
                rose-gold detailing — ABORON is built around how you actually
                live, pray and celebrate.
              </p>
              <Link href="/about" className="btn-gold mt-7">
                Our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[33287561, 9880858, 17299345].map((id, i) => (
                <div
                  key={id}
                  className={`overflow-hidden rounded-2xl ring-1 ring-white/10 ${i === 1 ? "mt-6" : ""}`}
                >
                  <div className="aspect-[3/4]">
                    <ProductMedia src={px(id)} label="ABORON" category="abaya" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------- New arrivals ---------------- */}
      <section className="container-wide pb-20">
        <Reveal className="mb-8 flex items-end justify-between">
          <div>
            <span className="eyebrow">Just in</span>
            <h2 className="mt-2 font-display text-4xl font-semibold">New Arrivals</h2>
          </div>
          <Link href="/shop?sort=newest" className="link-underline text-sm font-semibold text-maroon">
            See what&apos;s new →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {newest.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
