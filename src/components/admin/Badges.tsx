import { ORDER_STATUS_LABEL, GATEWAY_LABEL, GATEWAY_ACCENT } from "@/lib/constants";
import { cn } from "@/lib/cn";

const ORDER_STATUS_STYLE: Record<string, string> = {
  processing: "bg-gold/15 text-gold-deep",
  packed: "bg-[#6a9bcc]/15 text-[#3f6fa0]",
  shipped: "bg-maroon/10 text-maroon",
  delivered: "bg-[#788C5D]/15 text-[#5b6b45]",
  cancelled: "bg-red-100 text-red-700",
};

export function OrderStatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("badge", ORDER_STATUS_STYLE[status] ?? "bg-charcoal/5 text-charcoal/70")}>
      {ORDER_STATUS_LABEL[status] ?? status}
    </span>
  );
}

export function PaymentBadge({ status }: { status: string }) {
  if (status === "paid_sandbox")
    return <span className="badge bg-[#788C5D]/15 text-[#5b6b45]">Paid (Sandbox)</span>;
  if (status === "pending")
    return <span className="badge bg-gold/15 text-gold-deep">Pending (COD)</span>;
  if (status === "failed")
    return <span className="badge bg-red-100 text-red-700">Failed</span>;
  return <span className="badge bg-charcoal/5 text-charcoal/70">{status}</span>;
}

export function GatewayChip({ gateway }: { gateway: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ background: GATEWAY_ACCENT[gateway] ?? "#999" }}
      />
      {GATEWAY_LABEL[gateway] ?? gateway}
    </span>
  );
}
