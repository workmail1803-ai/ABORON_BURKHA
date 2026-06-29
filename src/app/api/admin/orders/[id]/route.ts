import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

const ALLOWED = ["processing", "packed", "shipped", "delivered", "cancelled"];

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { status } = await req.json();
    if (!ALLOWED.includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    // When a COD order is delivered, mark its payment collected.
    const order = await prisma.order.findUnique({ where: { id: params.id } });
    if (!order) return NextResponse.json({ error: "Not found." }, { status: 404 });

    const data: Record<string, unknown> = { status };
    if (status === "delivered" && order.paymentMethod === "cod") {
      data.paymentStatus = "paid_sandbox";
      await prisma.transaction.updateMany({
        where: { orderId: order.id },
        data: { status: "success" },
      });
    }

    await prisma.order.update({ where: { id: params.id }, data });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Order update failed:", err);
    return NextResponse.json({ error: "Could not update order." }, { status: 500 });
  }
}
