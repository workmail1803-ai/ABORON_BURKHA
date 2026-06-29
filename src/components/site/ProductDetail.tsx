"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { ProductMedia } from "@/components/ProductMedia";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { formatTaka } from "@/lib/format";
import { CATEGORY_LABEL } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { ProductDTO } from "@/lib/types";

const SIZE_CHART = [
  { size: "S", bust: "34–36", length: "52", sleeve: "22" },
  { size: "M", bust: "38–40", length: "54", sleeve: "23" },
  { size: "L", bust: "42–44", length: "56", sleeve: "23.5" },
  { size: "XL", bust: "46–48", length: "58", sleeve: "24" },
];

export function ProductDetail({ product }: { product: ProductDTO }) {
  const router = useRouter();
  const { addItem } = useCart();
  const toast = useToast();

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState(product.sizes[0] ?? "Free Size");
  const [color, setColor] = useState(product.colors[0] ?? "Default");
  const [qty, setQty] = useState(1);
  const [showChart, setShowChart] = useState(false);
  const [openAcc, setOpenAcc] = useState<string | null>("details");

  const soldOut = product.stock <= 0;
  const hasSizes = product.sizes.length > 1;

  function buildLine() {
    return {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      qty,
      size,
      color,
      image: product.images[activeImg] ?? product.images[0] ?? "maroon",
      category: product.category,
    };
  }

  function addToCart() {
    if (soldOut) return;
    addItem(buildLine());
    toast(`${product.name} (${size}) added to cart`, "success");
  }

  function buyNow() {
    if (soldOut) return;
    addItem(buildLine());
    router.push("/checkout");
  }

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.4, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="aspect-[4/5] overflow-hidden rounded-3xl shadow-soft ring-1 ring-sand"
          >
            <ProductMedia
              src={product.images[activeImg]}
              label={product.name}
              category={product.category}
            />
          </motion.div>
          <div className="flex gap-3">
            {product.images.map((tone, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "h-20 w-16 overflow-hidden rounded-xl ring-1 transition",
                  i === activeImg
                    ? "ring-2 ring-maroon"
                    : "ring-sand hover:ring-gold",
                )}
              >
                <ProductMedia src={tone} label={product.name} category={product.category} />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <span className="eyebrow">{CATEGORY_LABEL[product.category]}</span>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight">
            {product.name}
          </h1>
          {product.nameBn && (
            <p className="bn mt-1 text-lg text-maroon">{product.nameBn}</p>
          )}

          <div className="mt-3 flex items-center gap-3">
            <StarRating value={product.rating} showValue />
            <span className="text-sm text-charcoal/40">·</span>
            <span className="text-sm text-charcoal/60">{product.fabric}</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold text-maroon">
              {formatTaka(product.price)}
            </span>
            {product.compareAt && (
              <>
                <span className="text-lg text-charcoal/40 line-through">
                  {formatTaka(product.compareAt)}
                </span>
                <span className="badge bg-gold/15 text-gold-deep">
                  Save {formatTaka(product.compareAt - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-charcoal/70">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-7">
            <p className="label">Colour — <span className="text-maroon">{color}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                    color === c
                      ? "border-maroon bg-maroon text-ivory"
                      : "border-sand text-charcoal/70 hover:border-maroon/40",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="label mb-0">Size</p>
              {hasSizes && (
                <button
                  onClick={() => setShowChart(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-maroon hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" /> Size guide
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-[3rem] rounded-lg border px-4 py-2 text-sm font-semibold transition",
                    size === s
                      ? "border-maroon bg-maroon text-ivory"
                      : "border-sand text-charcoal/70 hover:border-maroon/40",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + stock */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-sand">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-10 w-10 place-items-center text-charcoal/70 hover:text-maroon"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                className="grid h-10 w-10 place-items-center text-charcoal/70 hover:text-maroon"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {soldOut ? (
              <span className="text-sm font-semibold text-maroon">Out of stock</span>
            ) : product.stock <= 6 ? (
              <span className="text-sm font-medium text-gold-deep">
                Only {product.stock} left — order soon
              </span>
            ) : (
              <span className="text-sm text-[#788C5D]">In stock</span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={addToCart}
              disabled={soldOut}
              className="btn-primary flex-1"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              onClick={buyNow}
              disabled={soldOut}
              className="btn-gold flex-1"
            >
              Buy Now
            </button>
          </div>

          {/* Perks */}
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { icon: Truck, label: "Nationwide\ndelivery" },
              { icon: RotateCcw, label: "7-day\nreturns" },
              { icon: ShieldCheck, label: "Quality\nchecked" },
            ].map((p) => (
              <div
                key={p.label}
                className="rounded-xl border border-sand/70 bg-white px-2 py-3"
              >
                <p.icon className="mx-auto h-5 w-5 text-gold-deep" />
                <p className="mt-1 whitespace-pre-line text-[11px] text-charcoal/60">
                  {p.label}
                </p>
              </div>
            ))}
          </div>

          {/* Accordions */}
          <div className="mt-8 divide-y divide-sand border-y border-sand">
            {[
              { id: "details", title: "Description", body: product.description },
              {
                id: "fabric",
                title: "Fabric & Care",
                body: `Made from ${product.fabric}. Hand wash cold or gentle machine cycle, do not bleach, dry in shade and iron on low. Colours: ${product.colors.join(", ")}.`,
              },
              {
                id: "shipping",
                title: "Shipping & Returns",
                body: "Delivered in 2–4 working days nationwide. ৳60 inside Dhaka, ৳120 outside Dhaka, free over ৳5,000. 7-day easy exchange on unworn items with tags.",
              },
            ].map((acc) => (
              <div key={acc.id}>
                <button
                  onClick={() => setOpenAcc(openAcc === acc.id ? null : acc.id)}
                  className="flex w-full items-center justify-between py-4 text-left font-medium text-charcoal"
                >
                  {acc.title}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      openAcc === acc.id && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAcc === acc.id && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-sm leading-relaxed text-charcoal/65"
                    >
                      <span className="block pb-4">{acc.body}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Size chart modal */}
      <AnimatePresence>
        {showChart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowChart(false)}
              className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className="fixed left-1/2 top-1/2 z-[90] w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-ivory p-6 shadow-lift"
            >
              <h3 className="font-display text-2xl font-semibold">Size Guide</h3>
              <p className="mt-1 text-xs text-charcoal/55">
                Measurements in inches. Burkha &amp; abaya length from shoulder.
              </p>
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/50">
                    <th className="py-2">Size</th>
                    <th className="py-2">Bust</th>
                    <th className="py-2">Length</th>
                    <th className="py-2">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_CHART.map((r) => (
                    <tr
                      key={r.size}
                      className={cn(
                        "border-b border-sand/60",
                        r.size === size && "bg-maroon/5 font-semibold text-maroon",
                      )}
                    >
                      <td className="py-2.5">{r.size}</td>
                      <td className="py-2.5">{r.bust}"</td>
                      <td className="py-2.5">{r.length}"</td>
                      <td className="py-2.5">{r.sleeve}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                onClick={() => setShowChart(false)}
                className="btn-primary mt-6 w-full"
              >
                Got it
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
