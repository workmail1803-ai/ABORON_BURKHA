import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: { gateway: string } },
) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { enabled } = await req.json();
    const updated = await prisma.gatewaySetting.update({
      where: { gateway: params.gateway },
      data: { enabled: Boolean(enabled) },
    });
    return NextResponse.json({ ok: true, enabled: updated.enabled });
  } catch (err) {
    console.error("Gateway toggle failed:", err);
    return NextResponse.json({ error: "Could not update gateway." }, { status: 500 });
  }
}
