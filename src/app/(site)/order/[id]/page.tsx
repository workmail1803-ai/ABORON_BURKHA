import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Copy, MapPin, Receipt, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { toOrderDTO } from "@/lib/serialize";
import { ProductMedia } from "@/components/ProductMedia";
import { OrderTimeline } from "@/components/site/OrderTimeline";
import { Reveal } from "@/components/ui/Reveal";
import { formatTaka } from "@/lib/format";
import { GATEWAY_LABEL } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order Confirmed" };

export default async function OrderConfirmationPage({
  params,
}: {
  params: { id: string };
}) {
  const raw = await prisma.order.findUnique({ where: { id: params.id } });
  if (!raw) notFound();
  const order = toOrderDTO(raw);

  const isCod = order.paymentMethod === "cod";

  return (
    <div className="container-wide max-w-4xl py-12 lg:py-16">
      <Reveal className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#788C5D]/15">
          <CheckCircle2 className="h-9 w-9 text-[#788C5D]" />
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold">
          {isCod ? "Order placed!" : "Payment successful!"}
        </h1>
        <p className="mt-2 text-charcoal/60">
          Thank you, {order.customerName.split(" ")[0]}. Your order{" "}
          <span className="font-semibold text-maroon">{order.orderNumber}</span> is
          confirmed.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span
            className={`badge ${isCod ? "bg-gold/15 text-gold-deep" : "bg-[#788C5D]/15 text-[#5b6b45]"}`}
          >
            {isCod ? "Cash on Delivery" : "Paid (Sandbox)"}
          </span>
          <span className="badge bg-charcoal/5 text-charcoal/70">
            via {GATEWAY_LABEL[order.paymentMethod]}
          </span>
          {order.transactionId && (
            <span className="badge bg-charcoal/5 font-mono text-charcoal/70">
              TXN {order.transactionId}
            </span>
          )}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Items + address */}
        <div className="space-y-6">
          <section className="card-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Receipt className="h-5 w-5 text-gold-deep" /> Order items
            </h2>
            <div className="mt-4 space-y-3">
              {order.items.map((it, i) => (
                <div key={i} className="flex gap-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-sand">
                    <ProductMedia src={it.image} label={it.name} />
                  </div>
                  <div className="flex-1">
                    <Link
                      href={`/product/${it.slug}`}
                      className="text-sm font-medium hover:text-maroon"
                    >
                      {it.name}
                    </Link>
                    <p className="text-xs text-charcoal/50">
                      {it.color} · {it.size} · Qty {it.qty}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-maroon">
                    {formatTaka(it.price * it.qty)}
                  </p>
                </div>
              ))}
            </div>
            <div className="hairline my-4" />
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Subtotal</dt>
                <dd>{formatTaka(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/60">Shipping</dt>
                <dd>{order.shipping === 0 ? "Free" : formatTaka(order.shipping)}</dd>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <dt>Total</dt>
                <dd className="text-maroon">{formatTaka(order.total)}</dd>
              </div>
            </dl>
          </section>

          <section className="card-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
              <MapPin className="h-5 w-5 text-gold-deep" /> Delivery to
            </h2>
            <div className="mt-3 text-sm text-charcoal/70">
              <p className="font-medium text-charcoal">{order.customerName}</p>
              <p>{order.phone}</p>
              <p className="mt-1">{order.address}</p>
              <p>{order.district}, {order.division}</p>
              {order.note && (
                <p className="mt-2 rounded-lg bg-cream/70 px-3 py-2 text-xs italic">
                  Note: {order.note}
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Timeline + actions */}
        <div className="space-y-6">
          <section className="card-surface p-6">
            <h2 className="font-display text-xl font-semibold">Order status</h2>
            <div className="mt-5">
              <OrderTimeline status={order.status} />
            </div>
          </section>

          <div className="space-y-2">
            <Link href={`/track?order=${order.orderNumber}`} className="btn-primary w-full">
              Track this order <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/shop" className="btn-outline w-full">
              Continue shopping
            </Link>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-charcoal/45">
            <Copy className="h-3 w-3" /> Save your order number to track later:
            <span className="font-mono font-semibold">{order.orderNumber}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
