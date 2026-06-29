"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ProductMedia } from "@/components/ProductMedia";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { formatTaka } from "@/lib/format";
import { CATEGORY_LABEL } from "@/lib/constants";
import type { ProductDTO } from "@/lib/types";

export function ProductCard({
  product,
  index = 0,
}: {
  product: ProductDTO;
  index?: number;
}) {
  const { addItem } = useCart();
  const toast = useToast();
  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 6;

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    if (soldOut) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      qty: 1,
      size: product.sizes[0] ?? "Free Size",
      color: product.colors[0] ?? "Default",
      image: product.images[0] ?? "maroon",
      category: product.category,
    });
    toast(`${product.name} added to cart`, "success");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="group block overflow-hidden rounded-2xl border border-sand/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
            <ProductMedia
              src={product.images[0]}
              label={product.name}
              category={product.category}
            />
          </div>

          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.featured && (
              <span className="badge bg-maroon/90 text-ivory">Featured</span>
            )}
            {product.compareAt && (
              <span className="badge bg-gold text-maroon-deep">
                Save {formatTaka(product.compareAt - product.price)}
              </span>
            )}
            {lowStock && (
              <span className="badge bg-white/90 text-maroon">
                Only {product.stock} left
              </span>
            )}
          </div>

          {soldOut && (
            <div className="absolute inset-0 grid place-items-center bg-ink/45 backdrop-blur-[1px]">
              <span className="rounded-full bg-ivory px-4 py-1.5 text-xs font-semibold uppercase tracking-luxe text-maroon">
                Sold Out
              </span>
            </div>
          )}

          {!soldOut && (
            <button
              onClick={quickAdd}
              className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-maroon text-ivory opacity-0 shadow-lift transition-all duration-300 hover:bg-maroon-deep group-hover:translate-y-0 group-hover:opacity-100"
              aria-label={`Quick add ${product.name}`}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow">{CATEGORY_LABEL[product.category]}</span>
            <StarRating value={product.rating} size={12} />
          </div>
          <h3 className="mt-1.5 line-clamp-1 font-display text-lg font-semibold text-charcoal">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-charcoal/55">{product.fabric}</p>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-base font-semibold text-maroon">
              {formatTaka(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-sm text-charcoal/40 line-through">
                {formatTaka(product.compareAt)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
