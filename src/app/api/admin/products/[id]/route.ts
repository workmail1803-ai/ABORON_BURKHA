import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

function toArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String).map((x) => x.trim()).filter(Boolean);
  if (typeof v === "string")
    return v.split(",").map((x) => x.trim()).filter(Boolean);
  return [];
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const b = await req.json();
    const data: Record<string, unknown> = {};

    if (b.name !== undefined) data.name = b.name;
    if (b.nameBn !== undefined) data.nameBn = b.nameBn || null;
    if (b.category !== undefined) data.category = b.category;
    if (b.description !== undefined) data.description = b.description;
    if (b.fabric !== undefined) data.fabric = b.fabric;
    if (b.price !== undefined) data.price = Math.round(Number(b.price));
    if (b.compareAt !== undefined)
      data.compareAt = b.compareAt ? Math.round(Number(b.compareAt)) : null;
    if (b.stock !== undefined) data.stock = Math.max(0, Math.round(Number(b.stock) || 0));
    if (b.featured !== undefined) data.featured = Boolean(b.featured);
    if (b.colors !== undefined) data.colors = JSON.stringify(toArray(b.colors));
    if (b.sizes !== undefined) data.sizes = JSON.stringify(toArray(b.sizes));
    if (b.images !== undefined) data.images = JSON.stringify(toArray(b.images));

    await prisma.product.update({ where: { id: params.id }, data });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update product failed:", err);
    return NextResponse.json({ error: "Could not update product." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } },
) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete product failed:", err);
    return NextResponse.json({ error: "Could not delete product." }, { status: 500 });
  }
}
