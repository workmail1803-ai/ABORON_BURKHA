"use client";

import { useState } from "react";
import { Store, Truck, Coins, Save, Lock } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { STORE } from "@/lib/constants";

export function SettingsForm() {
  const toast = useToast();
  const [store, setStore] = useState({
    name: STORE.name,
    phone: STORE.phone,
    email: STORE.email,
    address: STORE.address,
    hours: STORE.hours,
  });
  const [zones, setZones] = useState({
    dhaka: "60",
    outside: "120",
    free: "5000",
  });

  function save(e: React.FormEvent) {
    e.preventDefault();
    toast("Settings saved (demo — not persisted).", "success");
  }

  return (
    <form onSubmit={save} className="space-y-6">
      {/* Store info */}
      <section className="card-surface p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Store className="h-5 w-5 text-gold-deep" /> Store information
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Store name">
            <input className="field" value={store.name} onChange={(e) => setStore({ ...store, name: e.target.value })} />
          </Field>
          <Field label="Phone">
            <input className="field" value={store.phone} onChange={(e) => setStore({ ...store, phone: e.target.value })} />
          </Field>
          <Field label="Email">
            <input className="field" value={store.email} onChange={(e) => setStore({ ...store, email: e.target.value })} />
          </Field>
          <Field label="Opening hours">
            <input className="field" value={store.hours} onChange={(e) => setStore({ ...store, hours: e.target.value })} />
          </Field>
          <Field label="Address" className="sm:col-span-2">
            <input className="field" value={store.address} onChange={(e) => setStore({ ...store, address: e.target.value })} />
          </Field>
        </div>
      </section>

      {/* Shipping zones */}
      <section className="card-surface p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Truck className="h-5 w-5 text-gold-deep" /> Shipping zones
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Field label="Inside Dhaka (৳)">
            <input type="number" className="field" value={zones.dhaka} onChange={(e) => setZones({ ...zones, dhaka: e.target.value })} />
          </Field>
          <Field label="Outside Dhaka (৳)">
            <input type="number" className="field" value={zones.outside} onChange={(e) => setZones({ ...zones, outside: e.target.value })} />
          </Field>
          <Field label="Free shipping over (৳)">
            <input type="number" className="field" value={zones.free} onChange={(e) => setZones({ ...zones, free: e.target.value })} />
          </Field>
        </div>
      </section>

      {/* Currency */}
      <section className="card-surface p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Coins className="h-5 w-5 text-gold-deep" /> Currency
        </h2>
        <div className="mt-5 max-w-xs">
          <Field label="Store currency">
            <div className="relative">
              <select className="field cursor-not-allowed appearance-none pr-9 opacity-80" disabled>
                <option>৳ Bangladeshi Taka (BDT)</option>
              </select>
              <Lock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
            </div>
          </Field>
          <p className="mt-1 text-xs text-charcoal/45">Locked to BDT for this store.</p>
        </div>
      </section>

      <div className="flex justify-end">
        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" /> Save settings
        </button>
      </div>
    </form>
  );
}

function Field({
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
