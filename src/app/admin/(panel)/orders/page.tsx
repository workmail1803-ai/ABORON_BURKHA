import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/PageHeader";
import { OrdersTable, type OrderRow } from "@/components/admin/OrdersTable";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });

  const rows: OrderRow[] = orders.map((o) => {
    let itemCount = 0;
    try {
      itemCount = (JSON.parse(o.items) as { qty: number }[]).reduce(
        (s, i) => s + (i.qty || 0),
        0,
      );
    } catch {
      itemCount = 0;
    }
    return {
      id: o.id,
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      phone: o.phone,
      total: o.total,
      itemCount,
      paymentMethod: o.paymentMethod,
      paymentStatus: o.paymentStatus,
      status: o.status,
      createdAt: o.createdAt.toISOString(),
    };
  });

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Filter by status and payment gateway. Click any order to drill in."
      />
      <OrdersTable orders={rows} />
    </>
  );
}
