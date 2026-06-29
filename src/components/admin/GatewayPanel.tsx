"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Banknote } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { formatTaka, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";

export interface GatewayTxn {
  id: string;
  reference: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  amount: number;
  status: string;
  createdAt: string;
}

export interface GatewayData {
  id: string;
  label: string;
  tagline: string;
  accent: string;
  accentSoft: string;
  enabled: boolean;
  mode: string;
  todayCount: number;
  todayTotal: number;
  totalCount: number;
  totalTotal: number;
  transactions: GatewayTxn[];
}

function Toggle({
  on,
  onChange,
  disabled,
}: {
  on: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={onChange}
      disabled={disabled}
      className={cn(
        "relative h-6 w-11 rounded-full transition disabled:opacity-50",
        on ? "bg-[#788C5D]" : "bg-sand",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
          on ? "left-[22px]" : "left-0.5",
        )}
      />
    </button>
  );
}

function GatewayCard({ gateway }: { gateway: GatewayData }) {
  const router = useRouter();
  const toast = useToast();
  const [enabled, setEnabled] = useState(gateway.enabled);
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);

  async function toggle() {
    const next = !enabled;
    setEnabled(next);
    setPending(true);
    const res = await fetch(`/api/admin/gateways/${gateway.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: next }),
    });
    setPending(false);
    if (!res.ok) {
      setEnabled(!next);
      toast("Could not update gateway.", "error");
      return;
    }
    toast(`${gateway.label} ${next ? "enabled" : "disabled"}.`, next ? "success" : "info");
    router.refresh();
  }

  return (
    <div className="card-surface overflow-hidden">
      <div className="p-5" style={{ borderTop: `3px solid ${gateway.accent}` }}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-xl text-sm font-bold text-white"
              style={{ background: gateway.accent }}
            >
              {gateway.id === "cod" ? <Banknote className="h-5 w-5" /> : gateway.label.slice(0, 2)}
            </span>
            <div>
              <p className="font-display text-lg font-semibold leading-tight">{gateway.label}</p>
              <p className="text-xs text-charcoal/50">{gateway.tagline}</p>
            </div>
          </div>
          <Toggle on={enabled} onChange={toggle} disabled={pending} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className="badge"
            style={{ background: gateway.accentSoft, color: gateway.accent }}
          >
            {gateway.mode === "sandbox" ? "Sandbox Mode" : gateway.mode}
          </span>
          <span className={`badge ${enabled ? "bg-[#788C5D]/15 text-[#5b6b45]" : "bg-charcoal/5 text-charcoal/50"}`}>
            {enabled ? "Accepting" : "Disabled"}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-cream/60 p-3">
            <p className="text-[11px] uppercase tracking-wide text-charcoal/45">Today</p>
            <p className="mt-0.5 font-display text-xl font-semibold">{formatTaka(gateway.todayTotal)}</p>
            <p className="text-[11px] text-charcoal/50">{gateway.todayCount} transactions</p>
          </div>
          <div className="rounded-xl bg-cream/60 p-3">
            <p className="text-[11px] uppercase tracking-wide text-charcoal/45">All time</p>
            <p className="mt-0.5 font-display text-xl font-semibold">{formatTaka(gateway.totalTotal)}</p>
            <p className="text-[11px] text-charcoal/50">{gateway.totalCount} transactions</p>
          </div>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-4 flex w-full items-center justify-between rounded-xl border border-sand px-4 py-2.5 text-sm font-medium text-charcoal/80 transition hover:border-maroon/30"
        >
          {open ? "Hide" : "View"} transactions ({gateway.transactions.length})
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-sand"
          >
            {gateway.transactions.length === 0 ? (
              <p className="px-5 py-6 text-center text-sm text-charcoal/50">
                No transactions yet.
              </p>
            ) : (
              <div className="max-h-80 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                      <th className="px-5 py-2.5">Reference</th>
                      <th className="px-5 py-2.5">Order</th>
                      <th className="px-5 py-2.5">Status</th>
                      <th className="px-5 py-2.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gateway.transactions.map((t) => (
                      <tr key={t.id} className="border-b border-sand/50 last:border-0 hover:bg-cream/50">
                        <td className="px-5 py-2.5">
                          <p className="font-mono text-xs">{t.reference}</p>
                          <p className="text-[11px] text-charcoal/40">{formatDateTime(t.createdAt)}</p>
                        </td>
                        <td className="px-5 py-2.5">
                          <Link href={`/admin/orders/${t.orderId}`} className="font-mono text-xs text-maroon hover:underline">
                            {t.orderNumber}
                          </Link>
                          <p className="text-[11px] text-charcoal/45">{t.customerName}</p>
                        </td>
                        <td className="px-5 py-2.5">
                          <span className={`badge ${t.status === "success" ? "bg-[#788C5D]/15 text-[#5b6b45]" : "bg-gold/15 text-gold-deep"}`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="px-5 py-2.5 text-right font-semibold">{formatTaka(t.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GatewayPanel({ gateways }: { gateways: GatewayData[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {gateways.map((g) => (
        <GatewayCard key={g.id} gateway={g} />
      ))}
    </div>
  );
}
