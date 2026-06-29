"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { OrderStatusBadge, PaymentBadge, GatewayChip } from "@/components/admin/Badges";
import { formatTaka, formatDate } from "@/lib/format";
import { ORDER_STATUS_LABEL, GATEWAYS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export interface OrderRow {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  total: number;
  itemCount: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  createdAt: string;
}

const STATUSES = ["all", "processing", "packed", "shipped", "delivered", "cancelled"];

export function OrdersTable({ orders }: { orders: OrderRow[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [gateway, setGateway] = useState("all");

  const filtered = orders.filter((o) => {
    if (status !== "all" && o.status !== status) return false;
    if (gateway !== "all" && o.paymentMethod !== gateway) return false;
    if (
      query &&
      !`${o.orderNumber} ${o.customerName} ${o.phone}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <input
            className="field pl-9"
            placeholder="Search order #, customer, phone…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="field w-auto cursor-pointer" value={gateway} onChange={(e) => setGateway(e.target.value)}>
          <option value="all">All gateways</option>
          {GATEWAYS.map((g) => (
            <option key={g.id} value={g.id}>{g.label}</option>
          ))}
        </select>
      </div>

      {/* Status filter chips */}
      <div className="mb-5 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition",
              status === s
                ? "border-maroon bg-maroon text-ivory"
                : "border-sand text-charcoal/70 hover:border-maroon/40",
            )}
          >
            {s === "all" ? "All orders" : ORDER_STATUS_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b border-sand/60 last:border-0 hover:bg-cream/50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${o.id}`} className="font-mono text-xs font-semibold text-maroon hover:underline">
                      {o.orderNumber}
                    </Link>
                    <p className="text-[11px] text-charcoal/40">
                      {formatDate(o.createdAt)} · {o.itemCount} items
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-charcoal">{o.customerName}</p>
                    <p className="text-[11px] text-charcoal/45">{o.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <GatewayChip gateway={o.paymentMethod} />
                    <div className="mt-1"><PaymentBadge status={o.paymentStatus} /></div>
                  </td>
                  <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                  <td className="px-4 py-3 text-right font-semibold text-charcoal">
                    {formatTaka(o.total)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/orders/${o.id}`} className="inline-grid h-8 w-8 place-items-center rounded-lg text-charcoal/40 hover:bg-maroon/5 hover:text-maroon">
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-charcoal/50">
                    No orders match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-xs text-charcoal/45">
        Showing {filtered.length} of {orders.length} orders.
      </p>
    </>
  );
}
