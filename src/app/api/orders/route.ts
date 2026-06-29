import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { makeOrderNumber, makeReference, VALID_GATEWAYS } from "@/lib/payments";
import { shippingFor } from "@/lib/constants";

interface IncomingItem {
  productId: string;
  qty: number;
  size: string;
  color: string;
}

interface LineItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  size: string;
  color: string;
  image: string;
}

// POST /api/orders — create an order with a SIMULATED (sandbox) payment.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      phone,
      email,
      division,
      district,
      address,
      note,
      items,
      paymentMethod,
    } = body as {
      customerName: string;
      phone: string;
      email?: string;
      division: string;
      district: string;
      address: string;
      note?: string;
      items: IncomingItem[];
      paymentMethod: string;
    };

    // --- Validation ---
    if (!customerName || !phone || !division || !district || !address) {
      return NextResponse.json(
        { error: "Missing required delivery details." },
        { status: 400 },
      );
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }
    if (!VALID_GATEWAYS.includes(paymentMethod as (typeof VALID_GATEWAYS)[number])) {
      return NextResponse.json({ error: "Unknown payment method." }, { status: 400 });
    }

    // Make sure the gateway is enabled (sandbox toggle in admin).
    const gw = await prisma.gatewaySetting.findUnique({
      where: { gateway: paymentMethod },
    });
    if (gw && !gw.enabled) {
      return NextResponse.json(
        { error: `${gw.label} is currently disabled.` },
        { status: 400 },
      );
    }

    // --- Recompute totals from authoritative DB prices ---
    const products = await prisma.product.findMany({
      where: { id: { in: items.map((i) => i.productId) } },
    });
    const byId = new Map(products.map((p) => [p.id, p]));

    const lineItems: LineItem[] = items
      .map((i): LineItem | null => {
        const p = byId.get(i.productId);
        if (!p) return null;
        const images = JSON.parse(p.images) as string[];
        return {
          productId: p.id,
          slug: p.slug,
          name: p.name,
          price: p.price,
          qty: Math.max(1, Math.min(99, Number(i.qty) || 1)),
          size: i.size || "Free Size",
          color: i.color || "Default",
          image: images[0] ?? "maroon",
        };
      })
      .filter((x): x is LineItem => x !== null);

    if (lineItems.length === 0) {
      return NextResponse.json(
        { error: "No valid products in cart." },
        { status: 400 },
      );
    }

    const subtotal = lineItems.reduce((s, it) => s + it.price * it.qty, 0);
    const shipping = shippingFor(division, subtotal);
    const total = subtotal + shipping;

    // --- Simulate the payment (sandbox) ---
    const reference = makeReference(paymentMethod);
    const isCod = paymentMethod === "cod";
    const paymentStatus = isCod ? "pending" : "paid_sandbox";

    const count = await prisma.order.count();
    const orderNumber = makeOrderNumber(count + 1);

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        phone,
        email: email || null,
        division,
        district,
        address,
        note: note || null,
        items: JSON.stringify(lineItems),
        subtotal,
        shipping,
        total,
        paymentMethod,
        paymentStatus,
        transactionId: isCod ? null : reference,
        status: "processing",
        transactions: {
          create: {
            gateway: paymentMethod,
            amount: total,
            status: isCod ? "pending" : "success",
            reference,
            mode: "sandbox",
          },
        },
      },
    });

    // Decrement stock (never below zero).
    await Promise.all(
      lineItems.map((it) =>
        prisma.product.update({
          where: { id: it.productId },
          data: { stock: { decrement: it.qty } },
        }).catch(() => null),
      ),
    );
    await prisma.product.updateMany({
      where: { stock: { lt: 0 } },
      data: { stock: 0 },
    });

    // Upsert customer + roll up aggregates.
    await prisma.customer.upsert({
      where: { phone },
      create: {
        name: customerName,
        phone,
        email: email || null,
        division,
        district,
        orders: 1,
        spent: total,
      },
      update: {
        name: customerName,
        email: email || null,
        division,
        district,
        orders: { increment: 1 },
        spent: { increment: total },
      },
    });

    return NextResponse.json({
      id: order.id,
      orderNumber: order.orderNumber,
      transactionId: order.transactionId,
      total: order.total,
    });
  } catch (err) {
    console.error("Order creation failed:", err);
    return NextResponse.json(
      { error: "Something went wrong placing your order." },
      { status: 500 },
    );
  }
}
