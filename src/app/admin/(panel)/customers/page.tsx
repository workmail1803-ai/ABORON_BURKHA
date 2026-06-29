import { Users, Repeat, Crown } from "lucide-react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/PageHeader";
import { formatTaka, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { spent: "desc" },
  });

  const totalSpent = customers.reduce((s, c) => s + c.spent, 0);
  const repeat = customers.filter((c) => c.orders > 1).length;
  const top = customers[0];

  const stats = [
    { label: "Total customers", value: String(customers.length), icon: Users },
    { label: "Repeat buyers", value: String(repeat), icon: Repeat },
    { label: "Top spender", value: top ? top.name : "—", icon: Crown, sub: top ? formatTaka(top.spent) : "" },
  ];

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} customers · ${formatTaka(totalSpent)} lifetime value.`}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card-surface flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-maroon/5 text-maroon">
              <s.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold leading-tight">{s.value}</p>
              <p className="text-sm text-charcoal/55">{s.label}</p>
              {s.sub && <p className="text-xs text-gold-deep">{s.sub}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-sand text-left text-xs uppercase tracking-wide text-charcoal/45">
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-center">Orders</th>
                <th className="px-4 py-3 text-right">Spent</th>
                <th className="px-4 py-3 text-right">Joined</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-sand/60 last:border-0 hover:bg-cream/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-maroon text-sm font-semibold text-ivory">
                        {c.name.charAt(0)}
                      </span>
                      <div>
                        <p className="font-medium text-charcoal">{c.name}</p>
                        <p className="text-[11px] text-charcoal/45">{c.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-charcoal/70">
                    {c.district ? `${c.district}, ${c.division}` : c.division ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="badge bg-charcoal/5 text-charcoal/70">{c.orders}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-charcoal">
                    {formatTaka(c.spent)}
                  </td>
                  <td className="px-4 py-3 text-right text-charcoal/55">
                    {formatDate(c.createdAt)}
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-charcoal/50">
                    No customers yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
