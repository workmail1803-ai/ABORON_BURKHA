import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/PageHeader";
import { GatewayPanel, type GatewayData } from "@/components/admin/GatewayPanel";
import { GATEWAYS } from "@/lib/constants";
import { formatTaka } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminGatewaysPage() {
  const startToday = new Date();
  startToday.setHours(0, 0, 0, 0);

  const [settings, txns] = await Promise.all([
    prisma.gatewaySetting.findMany(),
    prisma.transaction.findMany({
      orderBy: { createdAt: "desc" },
      include: { order: true },
    }),
  ]);

  const settingMap = new Map(settings.map((s) => [s.gateway, s]));

  const gateways: GatewayData[] = GATEWAYS.map((g) => {
    const rows = txns.filter((t) => t.gateway === g.id);
    const today = rows.filter((t) => t.createdAt >= startToday);
    const setting = settingMap.get(g.id);
    return {
      id: g.id,
      label: g.label,
      tagline: g.tagline,
      accent: g.accent,
      accentSoft: g.accentSoft,
      enabled: setting?.enabled ?? true,
      mode: setting?.mode ?? "sandbox",
      todayCount: today.length,
      todayTotal: today.reduce((s, t) => s + t.amount, 0),
      totalCount: rows.length,
      totalTotal: rows.reduce((s, t) => s + t.amount, 0),
      transactions: rows.slice(0, 40).map((t) => ({
        id: t.id,
        reference: t.reference,
        orderId: t.orderId,
        orderNumber: t.order.orderNumber,
        customerName: t.order.customerName,
        amount: t.amount,
        status: t.status,
        createdAt: t.createdAt.toISOString(),
      })),
    };
  });

  const grandTotal = gateways.reduce((s, g) => s + g.totalTotal, 0);

  return (
    <>
      <PageHeader
        title="Payment Gateways"
        subtitle="Manage gateways, monitor sandbox transactions, and drill into each method."
      >
        <span className="badge-sandbox">All Sandbox / Demo Mode</span>
      </PageHeader>

      <div className="mb-6 rounded-2xl bg-charcoal p-5 text-ivory">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-luxe text-gold-light">Processed volume (all sandbox)</p>
            <p className="mt-1 font-display text-3xl font-semibold">{formatTaka(grandTotal)}</p>
          </div>
          <div className="flex gap-6 text-sm">
            {gateways.map((g) => (
              <div key={g.id} className="text-right">
                <p className="font-semibold" style={{ color: g.accent === "#1A1F71" ? "#9aa0e0" : g.accent }}>
                  {g.label}
                </p>
                <p className="text-ivory/60">{g.totalCount} txns</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <GatewayPanel gateways={gateways} />

      <p className="mt-6 rounded-xl bg-gold/10 px-4 py-3 text-sm text-charcoal/70 ring-1 ring-inset ring-gold/20">
        <strong>Note:</strong> Every gateway runs in Sandbox / Demo Mode. No real
        bKash, Nagad or card network is contacted, and all transaction references
        are randomly generated for demonstration only.
      </p>
    </>
  );
}
