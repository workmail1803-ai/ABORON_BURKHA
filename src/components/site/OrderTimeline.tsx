import { PackageCheck, Package, Truck, Home, Clock } from "lucide-react";
import { ORDER_STATUSES } from "@/lib/constants";
import { cn } from "@/lib/cn";

const STEP_META: Record<string, { label: string; icon: typeof Package; desc: string }> = {
  processing: { label: "Processing", icon: Clock, desc: "Order confirmed & being prepared" },
  packed: { label: "Packed", icon: Package, desc: "Carefully packed for dispatch" },
  shipped: { label: "Shipped", icon: Truck, desc: "Handed to courier, on the way" },
  delivered: { label: "Delivered", icon: Home, desc: "Delivered to your address" },
};

export function OrderTimeline({ status }: { status: string }) {
  if (status === "cancelled") {
    return (
      <div className="rounded-xl bg-maroon/5 p-4 text-sm font-medium text-maroon">
        This order was cancelled.
      </div>
    );
  }

  const currentIndex = Math.max(0, ORDER_STATUSES.indexOf(status as (typeof ORDER_STATUSES)[number]));

  return (
    <ol className="relative space-y-0">
      {ORDER_STATUSES.map((step, i) => {
        const meta = STEP_META[step];
        const done = i < currentIndex;
        const active = i === currentIndex;
        const Icon = active ? PackageCheck : meta.icon;
        const reached = done || active;
        return (
          <li key={step} className="relative flex gap-4 pb-8 last:pb-0">
            {i < ORDER_STATUSES.length - 1 && (
              <span
                className={cn(
                  "absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-0.5",
                  done ? "bg-maroon" : "bg-sand",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full ring-4 ring-ivory transition",
                reached ? "bg-maroon text-ivory" : "bg-sand text-charcoal/50",
                active && "shadow-gold ring-gold/20",
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div className="pt-1">
              <p className={cn("font-semibold", reached ? "text-charcoal" : "text-charcoal/40")}>
                {meta.label}
                {active && (
                  <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold text-gold-deep">
                    Current
                  </span>
                )}
              </p>
              <p className={cn("text-sm", reached ? "text-charcoal/60" : "text-charcoal/35")}>
                {meta.desc}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
