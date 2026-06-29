"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Lock, ShoppingBag, Banknote } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { ProductMedia } from "@/components/ProductMedia";
import { PaymentModal } from "@/components/site/PaymentModal";
import { formatTaka } from "@/lib/format";
import { GATEWAYS, DIVISIONS, DIVISION_NAMES, shippingFor } from "@/lib/constants";
import { cn } from "@/lib/cn";

type GatewayId = "bkash" | "nagad" | "card" | "cod";

export function CheckoutView({
  enabledGateways,
}: {
  enabledGateways: Record<string, boolean>;
}) {
  const router = useRouter();
  const { lines, subtotal, clear, ready } = useCart();
  const toast = useToast();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    division: "",
    district: "",
    address: "",
    note: "",
  });
  const [method, setMethod] = useState<GatewayId>("bkash");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [placing, setPlacing] = useState(false);

  const shipping = useMemo(
    () => (form.division ? shippingFor(form.division, subtotal) : subtotal >= 5000 ? 0 : 60),
    [form.division, subtotal],
  );
  const total = subtotal + shipping;
  const districts = form.division ? DIVISIONS[form.division] ?? [] : [];

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value, ...(key === "division" ? { district: "" } : {}) }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.customerName.trim()) e.customerName = "Required";
    if (!/^01\d{9}$/.test(form.phone)) e.phone = "Enter an 11-digit number (01XXXXXXXXX)";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.division) e.division = "Select a division";
    if (!form.district) e.district = "Select a district";
    if (!form.address.trim()) e.address = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function placeOrder() {
    setPlacing(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        items: lines.map((l) => ({
          productId: l.productId,
          qty: l.qty,
          size: l.size,
          color: l.color,
        })),
        paymentMethod: method,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setPlacing(false);
      throw new Error(data.error || "Order failed");
    }
    const data = await res.json();
    clear();
    router.push(`/order/${data.id}`);
  }

  function handlePlaceOrder() {
    if (!validate()) {
      toast("Please complete the delivery details.", "error");
      return;
    }
    if (method === "cod") {
      placeOrder().catch((err) => toast(err.message, "error"));
    } else {
      setModalOpen(true);
    }
  }

  if (ready && lines.length === 0 && !placing) {
    return (
      <div className="container-wide py-24">
        <div className="card-surface mx-auto grid max-w-md place-items-center px-6 py-16 text-center">
          <ShoppingBag className="h-10 w-10 text-maroon" />
          <h1 className="mt-4 font-display text-2xl font-semibold">Your cart is empty</h1>
          <p className="mt-1 text-charcoal/60">Add a few pieces before checking out.</p>
          <Link href="/shop" className="btn-primary mt-5">Browse the collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-wide py-10 lg:py-14">
      <h1 className="font-display text-4xl font-semibold">Checkout</h1>
      <p className="mt-1 flex items-center gap-2 text-sm text-charcoal/60">
        <Lock className="h-3.5 w-3.5" /> Sandbox checkout — no real payment is processed.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* LEFT: form */}
        <div className="space-y-8">
          {/* Delivery */}
          <section className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">
              <span className="mr-2 text-gold">01</span> Delivery details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.customerName} className="sm:col-span-2">
                <input
                  className="field"
                  value={form.customerName}
                  onChange={(e) => set("customerName", e.target.value)}
                  placeholder="e.g. Ayesha Rahman"
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  className="field"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value.replace(/\D/g, "").slice(0, 11))}
                  placeholder="01XXXXXXXXX"
                  inputMode="numeric"
                />
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input
                  className="field"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>
              <Field label="Division" error={errors.division}>
                <select
                  className="field cursor-pointer"
                  value={form.division}
                  onChange={(e) => set("division", e.target.value)}
                >
                  <option value="">Select division</option>
                  {DIVISION_NAMES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </Field>
              <Field label="District" error={errors.district}>
                <select
                  className="field cursor-pointer disabled:opacity-50"
                  value={form.district}
                  onChange={(e) => set("district", e.target.value)}
                  disabled={!form.division}
                >
                  <option value="">{form.division ? "Select district" : "Select division first"}</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </Field>
              <Field label="Full address" error={errors.address} className="sm:col-span-2">
                <textarea
                  className="field min-h-[80px] resize-none"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  placeholder="House / Road / Area, landmark"
                />
              </Field>
              <Field label="Order note (optional)" className="sm:col-span-2">
                <input
                  className="field"
                  value={form.note}
                  onChange={(e) => set("note", e.target.value)}
                  placeholder="Delivery instructions, preferred time…"
                />
              </Field>
            </div>
          </section>

          {/* Payment */}
          <section className="card-surface p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                <span className="mr-2 text-gold">02</span> Payment method
              </h2>
              <span className="badge-sandbox">Sandbox Mode</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {GATEWAYS.map((g) => {
                const disabled = enabledGateways[g.id] === false;
                const active = method === g.id;
                return (
                  <button
                    key={g.id}
                    onClick={() => !disabled && setMethod(g.id as GatewayId)}
                    disabled={disabled}
                    className={cn(
                      "relative flex items-center gap-3 rounded-xl border-2 p-4 text-left transition",
                      active ? "border-maroon bg-maroon/5" : "border-sand hover:border-maroon/30",
                      disabled && "cursor-not-allowed opacity-50",
                    )}
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xs font-bold text-white"
                      style={{ background: g.accent }}
                    >
                      {g.id === "cod" ? <Banknote className="h-5 w-5" /> : g.label.slice(0, 2)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-charcoal">{g.label}</span>
                      <span className="block text-xs text-charcoal/55">
                        {disabled ? "Currently unavailable" : g.tagline}
                      </span>
                    </span>
                    {active && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-maroon text-ivory">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 rounded-xl bg-cream/70 px-4 py-3 text-xs leading-relaxed text-charcoal/60">
              {method === "cod"
                ? "You'll pay the courier in cash on delivery. We'll confirm your order by phone."
                : `You'll complete a simulated ${GATEWAYS.find((g) => g.id === method)?.label} flow. A fake transaction ID is generated and the order is marked “Paid (Sandbox)”.`}
            </p>
          </section>
        </div>

        {/* RIGHT: summary */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">Your order</h2>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {lines.map((l) => (
                <div key={`${l.productId}-${l.size}-${l.color}`} className="flex gap-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-sand">
                    <ProductMedia src={l.image} label={l.name} category={l.category} />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-maroon text-[10px] font-bold text-ivory">
                      {l.qty}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{l.name}</p>
                    <p className="text-xs text-charcoal/50">{l.color} · {l.size}</p>
                  </div>
                  <p className="text-sm font-semibold text-maroon">
                    {formatTaka(l.price * l.qty)}
                  </p>
                </div>
              ))}
            </div>

            <div className="hairline my-4" />
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Subtotal</dt>
                <dd>{formatTaka(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Shipping</dt>
                <dd>{shipping === 0 ? "Free" : formatTaka(shipping)}</dd>
              </div>
              <div className="hairline my-1" />
              <div className="flex justify-between text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display text-xl font-semibold text-maroon">
                  {formatTaka(total)}
                </dd>
              </div>
            </dl>

            <button
              onClick={handlePlaceOrder}
              disabled={placing}
              className="btn-primary mt-6 w-full"
            >
              {placing ? "Placing order…" : method === "cod" ? "Place Order" : `Pay ${formatTaka(total)}`}
            </button>
            <p className="mt-3 text-center text-[11px] text-charcoal/45">
              By placing this demo order you agree it&apos;s for testing only.
            </p>
          </div>
        </div>
      </div>

      {modalOpen && method !== "cod" && (
        <PaymentModal
          gateway={method}
          amount={total}
          walletPrefill={form.phone}
          onCancel={() => setModalOpen(false)}
          onAuthorized={placeOrder}
        />
      )}
    </div>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-maroon">{error}</p>}
    </div>
  );
}
