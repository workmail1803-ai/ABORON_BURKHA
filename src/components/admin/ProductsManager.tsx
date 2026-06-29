"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Pencil, Trash2, X, Search, Star } from "lucide-react";
import { ProductMedia } from "@/components/ProductMedia";
import { useToast } from "@/components/ui/Toast";
import { formatTaka } from "@/lib/format";
import { CATEGORIES, CATEGORY_LABEL } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { ProductDTO } from "@/lib/types";

type Draft = {
  id?: string;
  name: string;
  nameBn: string;
  category: string;
  price: string;
  compareAt: string;
  stock: string;
  fabric: string;
  description: string;
  colors: string;
  sizes: string;
  images: string[];
  featured: boolean;
};

const EMPTY: Draft = {
  name: "",
  nameBn: "",
  category: "abaya",
  price: "",
  compareAt: "",
  stock: "0",
  fabric: "",
  description: "",
  colors: "Black",
  sizes: "S, M, L, XL",
  images: [],
  featured: false,
};

export function ProductsManager({ products }: { products: ProductDTO[] }) {
  const router = useRouter();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<ProductDTO | null>(null);

  const filtered = products.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  function openCreate() {
    setDraft({ ...EMPTY });
  }
  function openEdit(p: ProductDTO) {
    setDraft({
      id: p.id,
      name: p.name,
      nameBn: p.nameBn ?? "",
      category: p.category,
      price: String(p.price),
      compareAt: p.compareAt ? String(p.compareAt) : "",
      stock: String(p.stock),
      fabric: p.fabric,
      description: p.description,
      colors: p.colors.join(", "),
      sizes: p.sizes.join(", "),
      images: p.images.length ? p.images : ["maroon"],
      featured: p.featured,
    });
  }

  async function save() {
    if (!draft) return;
    if (!draft.name || !draft.price) {
      toast("Name and price are required.", "error");
      return;
    }
    setSaving(true);
    const payload = {
      ...draft,
      colors: draft.colors,
      sizes: draft.sizes,
      images: draft.images,
    };
    const res = await fetch(
      draft.id ? `/api/admin/products/${draft.id}` : "/api/admin/products",
      {
        method: draft.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    setSaving(false);
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      toast(d.error || "Save failed.", "error");
      return;
    }
    toast(draft.id ? "Product updated." : "Product added.", "success");
    setDraft(null);
    router.refresh();
  }

  async function remove() {
    if (!deleting) return;
    const res = await fetch(`/api/admin/products/${deleting.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Delete failed.", "error");
      return;
    }
    toast("Product deleted.", "info");
    setDeleting(null);
    router.refresh();
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <input
            className="field pl-9"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="field w-auto cursor-pointer" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <button onClick={openCreate} className="btn-primary px-5 py-2.5">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Price</th>
                <th className="px-4 py-3 text-center">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-sand/60 last:border-0 hover:bg-cream/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-10 shrink-0 overflow-hidden rounded-lg ring-1 ring-sand">
                        <ProductMedia src={p.images[0]} label={p.name} category={p.category} />
                      </div>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-medium text-charcoal">
                          {p.name}
                          {p.featured && <Star className="h-3.5 w-3.5 fill-gold text-gold" />}
                        </p>
                        <p className="text-[11px] text-charcoal/45">{p.fabric}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-charcoal/70">{CATEGORY_LABEL[p.category]}</td>
                  <td className="px-4 py-3 text-right font-semibold text-charcoal">
                    {formatTaka(p.price)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={cn(
                        "badge",
                        p.stock === 0
                          ? "bg-red-100 text-red-700"
                          : p.stock <= 6
                            ? "bg-gold/15 text-gold-deep"
                            : "bg-[#788C5D]/15 text-[#5b6b45]",
                      )}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(p)}
                        className="rounded-lg p-2 text-charcoal/60 transition hover:bg-maroon/5 hover:text-maroon"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleting(p)}
                        className="rounded-lg p-2 text-charcoal/60 transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-charcoal/50">
                    No products match.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor modal */}
      <AnimatePresence>
        {draft && (
          <Modal onClose={() => setDraft(null)} title={draft.id ? "Edit product" : "Add product"}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Labeled label="Name" className="sm:col-span-2">
                <input className="field" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </Labeled>
              <Labeled label="Bangla name (optional)">
                <input className="field bn" value={draft.nameBn} onChange={(e) => setDraft({ ...draft, nameBn: e.target.value })} />
              </Labeled>
              <Labeled label="Category">
                <select className="field cursor-pointer" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </Labeled>
              <Labeled label="Price (৳)">
                <input type="number" className="field" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
              </Labeled>
              <Labeled label="Compare-at (৳, optional)">
                <input type="number" className="field" value={draft.compareAt} onChange={(e) => setDraft({ ...draft, compareAt: e.target.value })} />
              </Labeled>
              <Labeled label="Stock">
                <input type="number" className="field" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} />
              </Labeled>
              <Labeled label="Fabric">
                <input className="field" value={draft.fabric} onChange={(e) => setDraft({ ...draft, fabric: e.target.value })} />
              </Labeled>
              <Labeled label="Colours (comma separated)" className="sm:col-span-2">
                <input className="field" value={draft.colors} onChange={(e) => setDraft({ ...draft, colors: e.target.value })} />
              </Labeled>
              <Labeled label="Sizes (comma separated)" className="sm:col-span-2">
                <input className="field" value={draft.sizes} onChange={(e) => setDraft({ ...draft, sizes: e.target.value })} />
              </Labeled>
              <Labeled label="Description" className="sm:col-span-2">
                <textarea className="field min-h-[80px] resize-none" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              </Labeled>
              <Labeled label="Image URLs (one per line)" className="sm:col-span-2">
                <textarea
                  className="field min-h-[80px] resize-none font-mono text-xs"
                  value={draft.images.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      images: e.target.value
                        .split(/[\n,]/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="https://…/photo1.jpg&#10;https://…/photo2.jpg"
                />
                <p className="mt-1 text-xs text-charcoal/45">
                  Paste online image URLs. Leave empty to use the branded demo
                  placeholder. First URL is the main image.
                </p>
                {draft.images.length > 0 && (
                  <div className="mt-2 flex gap-2">
                    {draft.images.slice(0, 4).map((src, i) => (
                      <div key={i} className="h-16 w-14 overflow-hidden rounded-lg ring-1 ring-sand">
                        <ProductMedia src={src} label={draft.name || "Preview"} category={draft.category} />
                      </div>
                    ))}
                  </div>
                )}
              </Labeled>
              <label className="flex items-center gap-2 sm:col-span-2">
                <input type="checkbox" className="h-4 w-4 accent-maroon" checked={draft.featured} onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} />
                <span className="text-sm text-charcoal/80">Feature on homepage</span>
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setDraft(null)} className="btn-ghost">Cancel</button>
              <button onClick={save} disabled={saving} className="btn-primary">
                {saving ? "Saving…" : draft.id ? "Save changes" : "Add product"}
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleting && (
          <Modal onClose={() => setDeleting(null)} title="Delete product" small>
            <p className="text-sm text-charcoal/70">
              Delete <span className="font-semibold">{deleting.name}</span>? This can&apos;t be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setDeleting(null)} className="btn-ghost">Cancel</button>
              <button onClick={remove} className="btn bg-red-600 px-5 py-2.5 text-white hover:bg-red-700">
                Delete
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}

function Modal({
  title,
  children,
  onClose,
  small,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  small?: boolean;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        className={cn(
          "fixed left-1/2 top-1/2 z-[90] max-h-[90vh] w-[92%] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-ivory p-6 shadow-lift",
          small ? "max-w-sm" : "max-w-2xl",
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close"><X className="h-5 w-5 text-charcoal/60" /></button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

function Labeled({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
