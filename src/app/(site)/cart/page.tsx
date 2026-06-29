"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useCart, lineKey } from "@/components/cart/CartProvider";
import { ProductMedia } from "@/components/ProductMedia";
import { formatTaka } from "@/lib/format";
import { CATEGORY_LABEL, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export default function CartPage() {
  const { lines, subtotal, updateQty, removeItem, ready } = useCart();

  if (ready && lines.length === 0) {
    return (
      <div className="container-wide py-24">
        <div className="card-surface mx-auto grid max-w-md place-items-center px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-maroon/5">
            <ShoppingBag className="h-7 w-7 text-maroon" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-charcoal/60">
            Discover abayas, hijabs and more — crafted for everyday grace.
          </p>
          <Link href="/shop" className="btn-primary mt-6">
            Start shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const shippingEst = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 60;
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="container-wide py-10 lg:py-14">
      <h1 className="font-display text-4xl font-semibold">Shopping Cart</h1>
      <p className="mt-1 text-charcoal/60">
        {lines.length} {lines.length === 1 ? "item" : "items"} in your bag
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Lines */}
        <div className="space-y-4">
          {/* Free shipping progress */}
          <div className="card-surface p-4">
            {remaining > 0 ? (
              <p className="text-sm text-charcoal/70">
                Add <span className="font-semibold text-maroon">{formatTaka(remaining)}</span> more for{" "}
                <span className="font-semibold">free shipping</span>
              </p>
            ) : (
              <p className="text-sm font-semibold text-[#788C5D]">
                🎉 You&apos;ve unlocked free shipping!
              </p>
            )}
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-gold-sheen transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <AnimatePresence initial={false}>
            {lines.map((line) => {
              const key = lineKey(line);
              return (
                <motion.div
                  key={key}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="card-surface flex gap-4 p-4"
                >
                  <Link
                    href={`/product/${line.slug}`}
                    className="h-28 w-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-sand"
                  >
                    <ProductMedia src={line.image} label={line.name} category={line.category} />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="eyebrow">{CATEGORY_LABEL[line.category]}</p>
                        <Link
                          href={`/product/${line.slug}`}
                          className="font-display text-lg font-semibold leading-tight hover:text-maroon"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-charcoal/55">
                          {line.color} · Size {line.size}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(key)}
                        className="rounded-lg p-1.5 text-charcoal/40 transition hover:bg-maroon/5 hover:text-maroon"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-sand">
                        <button
                          onClick={() => updateQty(key, line.qty - 1)}
                          className="grid h-8 w-8 place-items-center text-charcoal/70 hover:text-maroon"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => updateQty(key, line.qty + 1)}
                          className="grid h-8 w-8 place-items-center text-charcoal/70 hover:text-maroon"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="font-semibold text-maroon">
                        {formatTaka(line.price * line.qty)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <Link
            href="/shop"
            className="link-underline inline-block text-sm font-semibold text-maroon"
          >
            ← Continue shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="card-surface p-6">
            <h2 className="font-display text-2xl font-semibold">Order Summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Subtotal</dt>
                <dd className="font-medium">{formatTaka(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Shipping (est.)</dt>
                <dd className="font-medium">
                  {shippingEst === 0 ? "Free" : formatTaka(shippingEst)}
                </dd>
              </div>
              <div className="hairline my-2" />
              <div className="flex justify-between text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display text-xl font-semibold text-maroon">
                  {formatTaka(subtotal + shippingEst)}
                </dd>
              </div>
            </dl>

            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-charcoal/50">
              <Tag className="h-3.5 w-3.5" />
              bKash · Nagad · Card · Cash on Delivery
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
