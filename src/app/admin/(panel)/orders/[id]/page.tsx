import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, User2, Phone, Mail } from "lucide-react";
import { prisma } from "@/lib/db";
import { toOrderDTO } from "@/lib/serialize";
import { ProductMedia } from "@/components/ProductMedia";
import { OrderStatusBadge, PaymentBadge, GatewayChip } from "@/components/admin/Badges";
import { OrderStatusUpdater } from "@/components/admin/OrderStatusUpdater";
import { formatTaka, formatDateTime } from "@/lib/format";
import { GATEWAY_LABEL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetail({
  params,
}: {
  params: { id: string };
}) {
  const raw = await prisma.order.findUnique({
    where: { id: params.id },
    include: { transactions: true },
  });
  if (!raw) notFound();
  const order = toOrderDTO(raw);

  return (
    <>
      <Link
        href="/admin/orders"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal/60 hover:text-maroon"
      >
        <ArrowLeft className="h-4 w-4" /> Back to orders
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">{order.orderNumber}</h1>
          <p className="mt-1 text-sm text-charcoal/55">
            Placed {formatDateTime(order.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PaymentBadge status={order.paymentStatus} />
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Left */}
        <div className="space-y-6">
          {/* Gateway drill-down */}
          <section className="card-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Payment</h2>
              <span className="badge-sandbox">Sandbox</span>
            </div>
            <div className="mb-4 flex items-center justify-between rounded-xl bg-cream/60 px-4 py-3">
              <span className="text-sm text-charcoal/60">Handled by</span>
              <GatewayChip gateway={order.paymentMethod} />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                    <th className="py-2">Reference</th>
                    <th className="py-2">Gateway</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Mode</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {raw.transactions.map((t) => (
                    <tr key={t.id} className="border-b border-sand/60 last:border-0">
                      <td className="py-2.5 font-mono text-xs">{t.reference}</td>
                      <td className="py-2.5">{GATEWAY_LABEL[t.gateway]}</td>
                      <td className="py-2.5">
                        <span
                          className={`badge ${t.status === "success" ? "bg-[#788C5D]/15 text-[#5b6b45]" : "bg-gold/15 text-gold-deep"}`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-charcoal/60">{t.mode}</td>
                      <td className="py-2.5 text-right font-semibold">{formatTaka(t.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Items */}
          <section className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">Items</h2>
            <div className="mt-4 space-y-3">
              {order.items.map((it, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-sand">
                    <ProductMedia src={it.image} label={it.name} />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${it.slug}`} className="text-sm font-medium hover:text-maroon">
                      {it.name}
                    </Link>
                    <p className="text-xs text-charcoal/50">{it.color} · {it.size} · Qty {it.qty}</p>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">{formatTaka(it.price * it.qty)}</p>
                </div>
              ))}
            </div>
            <div className="hairline my-4" />
            <dl className="ml-auto max-w-xs space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-charcoal/60">Subtotal</dt><dd>{formatTaka(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-charcoal/60">Shipping</dt><dd>{order.shipping === 0 ? "Free" : formatTaka(order.shipping)}</dd></div>
              <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className="text-maroon">{formatTaka(order.total)}</dd></div>
            </dl>
          </section>
        </div>

        {/* Right */}
        <div className="space-y-6">
          <section className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">Manage</h2>
            <div className="mt-4">
              <OrderStatusUpdater orderId={order.id} current={order.status} />
            </div>
          </section>

          <section className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">Customer</h2>
            <div className="mt-4 space-y-2.5 text-sm text-charcoal/70">
              <p className="flex items-center gap-2"><User2 className="h-4 w-4 text-gold-deep" /> {order.customerName}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold-deep" /> {order.phone}</p>
              {order.email && <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold-deep" /> {order.email}</p>}
              <div className="hairline my-2" />
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <span>{order.address}<br />{order.district}, {order.division}</span>
              </p>
              {order.note && (
                <p className="rounded-lg bg-cream/70 px-3 py-2 text-xs italic">Note: {order.note}</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
