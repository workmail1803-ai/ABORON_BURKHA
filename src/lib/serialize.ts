import type { Product, Order } from "@prisma/client";
import type { OrderDTO, OrderItem, ProductDTO } from "./types";

function parseJsonArray(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toProductDTO(p: Product): ProductDTO {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    nameBn: p.nameBn,
    category: p.category,
    description: p.description,
    fabric: p.fabric,
    price: p.price,
    compareAt: p.compareAt,
    colors: parseJsonArray(p.colors),
    sizes: parseJsonArray(p.sizes),
    images: parseJsonArray(p.images),
    stock: p.stock,
    rating: p.rating,
    featured: p.featured,
  };
}

export function toOrderDTO(o: Order): OrderDTO {
  let items: OrderItem[] = [];
  try {
    items = JSON.parse(o.items);
  } catch {
    items = [];
  }
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    customerName: o.customerName,
    phone: o.phone,
    email: o.email,
    division: o.division,
    district: o.district,
    address: o.address,
    note: o.note,
    items,
    subtotal: o.subtotal,
    shipping: o.shipping,
    total: o.total,
    paymentMethod: o.paymentMethod,
    paymentStatus: o.paymentStatus,
    transactionId: o.transactionId,
    status: o.status,
    createdAt: o.createdAt.toISOString(),
  };
}
