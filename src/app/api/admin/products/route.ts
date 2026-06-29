import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toIntArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String).map((x) => x.trim()).filter(Boolean);
  if (typeof v === "string")
    return v.split(",").map((x) => x.trim()).filter(Boolean);
  return [];
}

export async function POST(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const b = await req.json();
    if (!b.name || !b.category || !b.price) {
      return NextResponse.json(
        { error: "Name, category and price are required." },
        { status: 400 },
      );
    }

    // Ensure a unique slug.
    let base = slugify(b.name) || "product";
    let slug = base;
    let n = 1;
    while (await prisma.product.findUnique({ where: { slug } })) {
      slug = `${base}-${++n}`;
    }

    const colors = toIntArray(b.colors);
    const sizes = toIntArray(b.sizes);
    const images = toIntArray(b.images);

    const product = await prisma.product.create({
      data: {
        slug,
        name: b.name,
        nameBn: b.nameBn || null,
        category: b.category,
        description: b.description || "",
        fabric: b.fabric || "",
        price: Math.round(Number(b.price)),
        compareAt: b.compareAt ? Math.round(Number(b.compareAt)) : null,
        colors: JSON.stringify(colors.length ? colors : ["Black"]),
        sizes: JSON.stringify(sizes.length ? sizes : ["Free Size"]),
        images: JSON.stringify(images.length ? images : ["maroon", "charcoal", "gold"]),
        stock: Math.max(0, Math.round(Number(b.stock) || 0)),
        featured: Boolean(b.featured),
      },
    });

    return NextResponse.json({ id: product.id });
  } catch (err) {
    console.error("Create product failed:", err);
    return NextResponse.json({ error: "Could not create product." }, { status: 500 });
  }
}
