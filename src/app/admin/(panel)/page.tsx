import Link from "next/link";
import {
  TrendingUp,
  ShoppingCart,
  Receipt,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/PageHeader";
import { RevenueChart, GatewayDonut } from "@/components/admin/AdminCharts";
import { OrderStatusBadge, GatewayChip } from "@/components/admin/Badges";
import { formatTaka, formatDate } from "@/lib/format";
import { GATEWAYS, GATEWAY_LABEL, GATEWAY_ACCENT, CATEGORY_LABEL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const startToday = new Date();
  startToday.setHours(0, 0, 0, 0);

  const [orders, lowStock, txByGateway, txTodayCount] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.product.findMany({ where: { stock: { lte: 6 } }, orderBy: { stock: "asc" } }),
    prisma.transaction.groupBy({
      by: ["gateway"],
      _sum: { amount: true },
      _count: { _all: true },
    }),
    prisma.transaction.count({ where: { createdAt: { gte: startToday } } }),
  ]);

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const todayOrders = orders.filter((o) => o.createdAt >= startToday);
  const revenueToday = todayOrders.reduce((s, o) => s + o.total, 0);
  const aov = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  // 14-day revenue series
  const series: { day: string; revenue: number; orders: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(startToday);
    d.setDate(d.getDate() - i);
    const next = new Date(d);
    next.setDate(next.getDate() + 1);
    const within = orders.filter((o) => o.createdAt >= d && o.createdAt < next);
    series.push({
      day: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      revenue: within.reduce((s, o) => s + o.total, 0),
      orders: within.length,
    });
  }

  // gateway donut
  const gatewaySlices = GATEWAYS.map((g) => {
    const row = txByGateway.find((t) => t.gateway === g.id);
    return { name: g.label, value: row?._sum.amount ?? 0, color: g.accent };
  }).filter((s) => s.value > 0);

  const stats = [
    {
      label: "Total revenue",
      value: formatTaka(totalRevenue),
      sub: `Avg. order ${formatTaka(aov)}`,
      icon: TrendingUp,
      tone: "bg-maroon/10 text-maroon",
    },
    {
      label: "Orders today",
      value: String(todayOrders.length),
      sub: `${formatTaka(revenueToday)} today`,
      icon: ShoppingCart,
      tone: "bg-gold/15 text-gold-deep",
    },
    {
      label: "Total orders",
      value: String(orders.length),
      sub: `${txTodayCount} txns today`,
      icon: Receipt,
      tone: "bg-[#6a9bcc]/15 text-[#3f6fa0]",
    },
    {
      label: "Low-stock alerts",
      value: String(lowStock.length),
      sub: "Items at ≤ 6 units",
      icon: AlertTriangle,
      tone: "bg-red-100 text-red-600",
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Store performance at a glance — all figures in ৳ (sandbox data)."
      >
        <span className="badge-sandbox">Sandbox Mode</span>
      </PageHeader>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card-surface p-5">
            <div className="flex items-center justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${s.tone}`}>
                <s.icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 font-display text-3xl font-semibold text-charcoal">
              {s.value}
            </p>
            <p className="text-sm font-medium text-charcoal/70">{s.label}</p>
            <p className="mt-0.5 text-xs text-charcoal/45">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Revenue — last 14 days</h2>
            <span className="text-xs text-charcoal/45">Daily ৳ total</span>
          </div>
          <RevenueChart data={series} />
        </div>
        <div className="card-surface p-6">
          <h2 className="mb-4 font-display text-xl font-semibold">By payment method</h2>
          {gatewaySlices.length ? (
            <GatewayDonut data={gatewaySlices} />
          ) : (
            <p className="text-sm text-charcoal/50">No transactions yet.</p>
          )}
        </div>
      </div>

      {/* Recent orders + low stock */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card-surface overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-sand p-5">
            <h2 className="font-display text-xl font-semibold">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-maroon hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Gateway</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="border-b border-sand/60 last:border-0 hover:bg-cream/50">
                    <td className="px-5 py-3">
                      <Link href={`/admin/orders/${o.id}`} className="font-mono text-xs font-semibold text-maroon hover:underline">
                        {o.orderNumber}
                      </Link>
                      <p className="text-[11px] text-charcoal/40">{formatDate(o.createdAt)}</p>
                    </td>
                    <td className="px-5 py-3 text-charcoal/80">{o.customerName}</td>
                    <td className="px-5 py-3"><GatewayChip gateway={o.paymentMethod} /></td>
                    <td className="px-5 py-3"><OrderStatusBadge status={o.status} /></td>
                    <td className="px-5 py-3 text-right font-semibold text-charcoal">
                      {formatTaka(o.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-surface p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Low stock</h2>
            <Link href="/admin/products" className="text-sm font-semibold text-maroon hover:underline">
              Manage →
            </Link>
          </div>
          <ul className="space-y-2">
            {lowStock.length === 0 && (
              <li className="text-sm text-charcoal/50">All products well stocked.</li>
            )}
            {lowStock.map((p) => (
              <li key={p.id} className="flex items-center justify-between rounded-xl border border-sand/70 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-charcoal">{p.name}</p>
                  <p className="text-[11px] text-charcoal/45">{CATEGORY_LABEL[p.category]}</p>
                </div>
                <span
                  className={`badge ${p.stock === 0 ? "bg-red-100 text-red-700" : "bg-gold/15 text-gold-deep"}`}
                >
                  {p.stock === 0 ? "Out" : `${p.stock} left`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Gateway snapshot strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GATEWAYS.map((g) => {
          const row = txByGateway.find((t) => t.gateway === g.id);
          return (
            <Link
              key={g.id}
              href="/admin/gateways"
              className="card-surface group p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold" style={{ color: g.accent }}>
                  {g.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-charcoal/30 group-hover:text-maroon" />
              </div>
              <p className="mt-3 font-display text-2xl font-semibold">
                {formatTaka(row?._sum.amount ?? 0)}
              </p>
              <p className="text-xs text-charcoal/45">
                {row?._count._all ?? 0} transactions · Sandbox
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
