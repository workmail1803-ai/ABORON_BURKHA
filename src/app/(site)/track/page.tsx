import Link from "next/link";
import { Search, PackageSearch, MapPin } from "lucide-react";
import { prisma } from "@/lib/db";
import { toOrderDTO } from "@/lib/serialize";
import { OrderTimeline } from "@/components/site/OrderTimeline";
import { ProductMedia } from "@/components/ProductMedia";
import { formatTaka, formatDate } from "@/lib/format";
import { GATEWAY_LABEL } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Track Order" };

export default async function TrackPage({
  searchParams,
}: {
  searchParams: { order?: string; phone?: string };
}) {
  const q = (searchParams.order || searchParams.phone || "").trim();

  const results = q
    ? await prisma.order.findMany({
        where: { OR: [{ orderNumber: q }, { phone: q }] },
        orderBy: { createdAt: "desc" },
        take: 10,
      })
    : [];

  const primary = results[0] ? toOrderDTO(results[0]) : null;
  const others = results.slice(1).map(toOrderDTO);

  return (
    <>
      <section className="bg-maroon-veil text-ivory">
        <div className="container-wide py-12 lg:py-16">
          <span className="eyebrow text-gold-light">Order tracking</span>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Where&apos;s my order?
          </h1>
          <p className="mt-2 max-w-lg text-ivory/70">
            Enter your order number (e.g. ABR-…) or the phone number used at
            checkout.
          </p>

          <form action="/track" method="GET" className="mt-6 flex max-w-xl gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
              <input
                name="order"
                defaultValue={q}
                placeholder="ABR-2606-0001 or 01700000001"
                className="field pl-9"
              />
            </div>
            <button type="submit" className="btn-gold">Track</button>
          </form>
        </div>
      </section>

      <div className="container-wide py-12">
        {q && !primary && (
          <div className="card-surface mx-auto grid max-w-md place-items-center px-6 py-14 text-center">
            <PackageSearch className="h-10 w-10 text-maroon" />
            <h2 className="mt-4 font-display text-2xl font-semibold">No order found</h2>
            <p className="mt-1 text-sm text-charcoal/60">
              We couldn&apos;t find an order for “{q}”. Double-check the number, or
              browse the demo orders in the admin panel.
            </p>
          </div>
        )}

        {!q && (
          <div className="card-surface mx-auto grid max-w-md place-items-center px-6 py-14 text-center">
            <PackageSearch className="h-10 w-10 text-gold-deep" />
            <h2 className="mt-4 font-display text-2xl font-semibold">Track your delivery</h2>
            <p className="mt-1 text-sm text-charcoal/60">
              Search above. For the demo, try phone{" "}
              <span className="font-mono font-semibold">01700000001</span>.
            </p>
          </div>
        )}

        {primary && (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <div className="card-surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow">Order</p>
                    <p className="font-display text-2xl font-semibold">{primary.orderNumber}</p>
                    <p className="text-sm text-charcoal/55">Placed {formatDate(primary.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`badge ${primary.paymentStatus === "paid_sandbox" ? "bg-[#788C5D]/15 text-[#5b6b45]" : "bg-gold/15 text-gold-deep"}`}
                    >
                      {primary.paymentStatus === "paid_sandbox" ? "Paid (Sandbox)" : "Cash on Delivery"}
                    </span>
                    <p className="mt-1 text-xs text-charcoal/50">
                      via {GATEWAY_LABEL[primary.paymentMethod]}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <OrderTimeline status={primary.status} />
                </div>
              </div>

              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold">Items</h3>
                <div className="mt-4 space-y-3">
                  {primary.items.map((it, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-sand">
                        <ProductMedia src={it.image} label={it.name} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{it.name}</p>
                        <p className="text-xs text-charcoal/50">{it.color} · {it.size} · Qty {it.qty}</p>
                      </div>
                      <p className="text-sm font-semibold text-maroon">{formatTaka(it.price * it.qty)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-surface p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <MapPin className="h-4 w-4 text-gold-deep" /> Shipping to
                </h3>
                <div className="mt-3 text-sm text-charcoal/70">
                  <p className="font-medium text-charcoal">{primary.customerName}</p>
                  <p>{primary.phone}</p>
                  <p className="mt-1">{primary.address}</p>
                  <p>{primary.district}, {primary.division}</p>
                </div>
                <div className="hairline my-4" />
                <div className="flex justify-between text-sm font-semibold">
                  <span>Order total</span>
                  <span className="text-maroon">{formatTaka(primary.total)}</span>
                </div>
              </div>

              {others.length > 0 && (
                <div className="card-surface p-6">
                  <h3 className="font-display text-lg font-semibold">Other orders</h3>
                  <div className="mt-3 space-y-2">
                    {others.map((o) => (
                      <Link
                        key={o.id}
                        href={`/track?order=${o.orderNumber}`}
                        className="flex items-center justify-between rounded-lg border border-sand px-3 py-2 text-sm transition hover:border-maroon/40"
                      >
                        <span className="font-mono">{o.orderNumber}</span>
                        <span className="text-charcoal/50">{formatDate(o.createdAt)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
