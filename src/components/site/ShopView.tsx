"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, Search, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES } from "@/lib/constants";
import { formatTaka } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ProductDTO } from "@/lib/types";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export function ShopView({
  products,
  initialCategory,
  initialSort,
}: {
  products: ProductDTO[];
  initialCategory: string | null;
  initialSort: string;
}) {
  const priceMax = useMemo(
    () => Math.max(...products.map((p) => p.price), 1000),
    [products],
  );
  const allColors = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.colors))).sort(),
    [products],
  );
  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))),
    [products],
  );

  const [cats, setCats] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(priceMax);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(initialSort);
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggle(list: string[], set: (v: string[]) => void, value: string) {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function clearAll() {
    setCats([]);
    setSizes([]);
    setColors([]);
    setMaxPrice(priceMax);
    setQuery("");
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c))) return false;
      if (p.price > maxPrice) return false;
      if (query && !`${p.name} ${p.fabric}`.toLowerCase().includes(query.toLowerCase()))
        return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
      // "newest" keeps server order (createdAt desc)
    }
    return list;
  }, [products, cats, sizes, colors, maxPrice, query, sort]);

  const activeCount =
    cats.length + sizes.length + colors.length + (maxPrice < priceMax ? 1 : 0);

  const Filters = (
    <div className="space-y-7">
      {/* Category */}
      <FilterGroup title="Category">
        <div className="space-y-1.5">
          {CATEGORIES.map((c) => (
            <CheckRow
              key={c.id}
              checked={cats.includes(c.id)}
              onClick={() => toggle(cats, setCats, c.id)}
              label={c.label}
              hint={c.labelBn}
            />
          ))}
        </div>
      </FilterGroup>

      {/* Size */}
      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle(sizes, setSizes, s)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                sizes.includes(s)
                  ? "border-maroon bg-maroon text-ivory"
                  : "border-sand text-charcoal/70 hover:border-maroon/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Color */}
      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => (
            <button
              key={c}
              onClick={() => toggle(colors, setColors, c)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition",
                colors.includes(c)
                  ? "border-maroon bg-maroon/10 text-maroon"
                  : "border-sand text-charcoal/60 hover:border-maroon/40",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Max price">
        <input
          type="range"
          min={Math.min(...products.map((p) => p.price))}
          max={priceMax}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-maroon"
        />
        <div className="mt-1 flex justify-between text-xs text-charcoal/60">
          <span>Up to</span>
          <span className="font-semibold text-maroon">{formatTaka(maxPrice)}</span>
        </div>
      </FilterGroup>

      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="text-sm font-medium text-maroon underline-offset-4 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-wide py-10">
      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24">{Filters}</div>
        </aside>

        <div className="min-w-0 flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search styles, fabrics…"
                className="field pl-9"
              />
            </div>
            <button
              onClick={() => setMobileOpen(true)}
              className="btn-outline px-4 py-2.5 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeCount > 0 && (
                <span className="ml-1 rounded-full bg-maroon px-1.5 text-[10px] text-ivory">
                  {activeCount}
                </span>
              )}
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="field w-auto cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <p className="mb-5 text-sm text-charcoal/60">
            Showing <span className="font-semibold text-charcoal">{filtered.length}</span>{" "}
            of {products.length} products
          </p>

          {filtered.length === 0 ? (
            <div className="card-surface grid place-items-center py-20 text-center">
              <p className="font-display text-2xl text-charcoal">Nothing matches</p>
              <p className="mt-1 text-sm text-charcoal/60">
                Try widening your filters.
              </p>
              <button onClick={clearAll} className="btn-primary mt-5">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/40 lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-[70] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-ivory p-6 lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold">Filters</h3>
                <button onClick={() => setMobileOpen(false)} aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {Filters}
              <button
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-7 w-full"
              >
                Show {filtered.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-luxe text-charcoal/70">
        {title}
      </h4>
      {children}
    </div>
  );
}

function CheckRow({
  checked,
  onClick,
  label,
  hint,
}: {
  checked: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1 text-left text-sm transition hover:text-maroon"
    >
      <span
        className={cn(
          "grid h-4 w-4 shrink-0 place-items-center rounded border transition",
          checked ? "border-maroon bg-maroon text-ivory" : "border-sand",
        )}
      >
        {checked && <Check className="h-3 w-3" />}
      </span>
      <span className="flex-1 text-charcoal/80">{label}</span>
      {hint && <span className="bn text-xs text-charcoal/40">{hint}</span>}
    </button>
  );
}
