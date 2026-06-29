"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { ORDER_STATUS_LABEL } from "@/lib/constants";
import { cn } from "@/lib/cn";

const FLOW = ["processing", "packed", "shipped", "delivered"];

export function OrderStatusUpdater({
  orderId,
  current,
}: {
  orderId: string;
  current: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const [saving, setSaving] = useState<string | null>(null);

  async function setStatus(status: string) {
    if (status === current) return;
    setSaving(status);
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setSaving(null);
    if (!res.ok) {
      toast("Could not update status.", "error");
      return;
    }
    toast(`Order marked ${ORDER_STATUS_LABEL[status]}.`, "success");
    router.refresh();
  }

  return (
    <div>
      <p className="label">Update status</p>
      <div className="flex flex-wrap gap-2">
        {FLOW.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            disabled={!!saving}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition disabled:opacity-50",
              current === s
                ? "border-maroon bg-maroon text-ivory"
                : "border-sand text-charcoal/70 hover:border-maroon/40",
            )}
          >
            {saving === s ? "…" : ORDER_STATUS_LABEL[s]}
          </button>
        ))}
        <button
          onClick={() => setStatus("cancelled")}
          disabled={!!saving}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition disabled:opacity-50",
            current === "cancelled"
              ? "border-red-500 bg-red-500 text-white"
              : "border-sand text-red-600 hover:border-red-300",
          )}
        >
          Cancel order
        </button>
      </div>
    </div>
  );
}
