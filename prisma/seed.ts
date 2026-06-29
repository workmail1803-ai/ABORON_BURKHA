import { PrismaClient, type Product, type Customer } from "@prisma/client";

const prisma = new PrismaClient();

type SeedProduct = {
  slug: string;
  name: string;
  nameBn: string;
  category: string;
  description: string;
  fabric: string;
  price: number;
  compareAt?: number;
  colors: string[];
  sizes: string[];
  images: string[]; // tone tokens for the placeholder renderer
  stock: number;
  rating: number;
  featured?: boolean;
};

const CLOTHING_SIZES = ["S", "M", "L", "XL"];
const FREE = ["Free Size"];

// Real demo product photos (free Pexels stock, hotlinked). If any fail to load,
// the storefront falls back to the branded SVG "demo image" automatically.
const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

// Per-product image IDs (gallery), keyed by slug.
const IMAGES: Record<string, number[]> = {
  "aaliyah-butterfly-burkha": [9880858, 9880848, 33108122],
  "madinah-classic-burkha": [31049717, 33539326, 32178223],
  "noor-pleated-burkha": [35150034, 33287561, 34201033],
  "sultana-embroidered-burkha": [29273204, 9881075, 14876544],
  "dubai-open-front-abaya": [13838842, 9880858, 33108122],
  "layla-kimono-abaya": [14876544, 9881075, 9880848],
  "rose-gold-cuff-abaya": [33287561, 35150034, 31049717],
  "eid-sequin-abaya": [32178223, 33539326, 29273204],
  "premium-jersey-hijab": [8995906, 3427560, 20433552],
  "georgette-shimmer-hijab": [17299345, 10896958, 8744534],
  "chiffon-everyday-hijab": [8640242, 8069812, 8069508],
  "modal-luxe-hijab": [12055314, 6812228, 4911458],
  "three-layer-breathable-niqab": [2758528, 6368501, 2506972],
  "saudi-single-layer-niqab": [14371053, 5077635, 8995906],
  "two-piece-prayer-khimar": [3427560, 20433552, 17299345],
  "instant-al-amira-khimar": [10896958, 8744534, 8640242],
  "under-scarf-bonnet-cap": [8069812, 8069508, 12055314],
  "hijab-magnet-pin-set": [6812228, 4911458, 2758528],
  "non-slip-hijab-volumizer": [6368501, 2506972, 14371053],
};

const PRODUCTS: SeedProduct[] = [
  // ---------- Burkha ----------
  {
    slug: "aaliyah-butterfly-burkha",
    name: "Aaliyah Butterfly Burkha",
    nameBn: "আলিয়া বাটারফ্লাই বোরকা",
    category: "burkha",
    description:
      "A flowing butterfly-cut burkha with a hand-finished neckline and matching attached hijab. Falls beautifully without clinging — built for all-day grace.",
    fabric: "Premium Georgette",
    price: 3250,
    compareAt: 3950,
    colors: ["Black", "Maroon", "Charcoal", "Navy"],
    sizes: CLOTHING_SIZES,
    images: ["maroon", "charcoal", "plum"],
    stock: 24,
    rating: 4.8,
    featured: true,
  },
  {
    slug: "madinah-classic-burkha",
    name: "Madinah Classic Burkha",
    nameBn: "মদিনা ক্লাসিক বোরকা",
    category: "burkha",
    description:
      "An everyday essential with a clean A-line drape and roomy sleeves. Lightweight cherry crepe that breathes through Dhaka summers.",
    fabric: "Cherry Crepe",
    price: 2450,
    colors: ["Black", "Bottle Green", "Grey"],
    sizes: CLOTHING_SIZES,
    images: ["charcoal", "emerald", "maroon"],
    stock: 41,
    rating: 4.6,
  },
  {
    slug: "noor-pleated-burkha",
    name: "Noor Pleated Burkha",
    nameBn: "নূর প্লিটেড বোরকা",
    category: "burkha",
    description:
      "Knife-pleated skirt that moves like water, paired with a structured bodice. A quiet statement piece for gatherings.",
    fabric: "Premium Nida",
    price: 2890,
    colors: ["Black", "Dusty Rose", "Charcoal"],
    sizes: CLOTHING_SIZES,
    images: ["rose", "charcoal", "sand"],
    stock: 6,
    rating: 4.7,
  },
  {
    slug: "sultana-embroidered-burkha",
    name: "Sultana Embroidered Burkha",
    nameBn: "সুলতানা এমব্রয়ডারি বোরকা",
    category: "burkha",
    description:
      "Gold thread embroidery traces the cuffs and front placket. A heirloom-feeling occasion burkha with a satin-lined hood.",
    fabric: "Dubai Cationic",
    price: 4150,
    compareAt: 4900,
    colors: ["Black", "Maroon", "Royal Blue"],
    sizes: CLOTHING_SIZES,
    images: ["maroon", "gold", "navy"],
    stock: 12,
    rating: 4.9,
    featured: true,
  },
  // ---------- Abaya ----------
  {
    slug: "dubai-open-front-abaya",
    name: "Dubai Open-Front Abaya",
    nameBn: "দুবাই ওপেন-ফ্রন্ট আবায়া",
    category: "abaya",
    description:
      "A modern open-front abaya worn as a layered throw-over. Tonal belt included to cinch or leave loose.",
    fabric: "Korean Nida",
    price: 3950,
    colors: ["Black", "Beige", "Olive"],
    sizes: CLOTHING_SIZES,
    images: ["sand", "olive", "charcoal"],
    stock: 18,
    rating: 4.8,
    featured: true,
  },
  {
    slug: "layla-kimono-abaya",
    name: "Layla Kimono Abaya",
    nameBn: "লায়লা কিমোনো আবায়া",
    category: "abaya",
    description:
      "Wide kimono sleeves and a column silhouette in fluid Korean crepe. Effortless drama, zero fuss.",
    fabric: "Korean Crepe",
    price: 4500,
    colors: ["Black", "Charcoal", "Maroon"],
    sizes: CLOTHING_SIZES,
    images: ["charcoal", "maroon", "plum"],
    stock: 9,
    rating: 4.7,
  },
  {
    slug: "rose-gold-cuff-abaya",
    name: "Rose-Gold Cuff Abaya",
    nameBn: "রোজ-গোল্ড কাফ আবায়া",
    category: "abaya",
    description:
      "Satin-silk abaya finished with delicate rose-gold cuff detailing. Catches the light at every turn — made for celebrations.",
    fabric: "Satin Silk",
    price: 5200,
    compareAt: 6100,
    colors: ["Black", "Dusty Rose", "Champagne"],
    sizes: CLOTHING_SIZES,
    images: ["rose", "gold", "plum"],
    stock: 7,
    rating: 4.9,
    featured: true,
  },
  {
    slug: "eid-sequin-abaya",
    name: "Eid Sequin Abaya",
    nameBn: "ঈদ সিকুইন আবায়া",
    category: "abaya",
    description:
      "Subtle all-over sequin shimmer on flowing georgette. The piece you reach for when the evening matters.",
    fabric: "Sequin Georgette",
    price: 4800,
    colors: ["Black", "Maroon", "Emerald"],
    sizes: CLOTHING_SIZES,
    images: ["emerald", "maroon", "gold"],
    stock: 14,
    rating: 4.6,
  },
  // ---------- Hijab ----------
  {
    slug: "premium-jersey-hijab",
    name: "Premium Jersey Hijab",
    nameBn: "প্রিমিয়াম জার্সি হিজাব",
    category: "hijab",
    description:
      "Stretch cotton-jersey that stays put without pins. The dependable daily wrap in a generous 175×70cm cut.",
    fabric: "Cotton Jersey",
    price: 650,
    colors: ["Black", "Mauve", "Olive", "Grey", "Dusty Rose"],
    sizes: FREE,
    images: ["rose", "olive", "charcoal"],
    stock: 60,
    rating: 4.7,
  },
  {
    slug: "georgette-shimmer-hijab",
    name: "Georgette Shimmer Hijab",
    nameBn: "জর্জেট শিমার হিজাব",
    category: "hijab",
    description:
      "A whisper of shimmer woven through soft georgette. Drapes into elegant folds for evenings out.",
    fabric: "Shimmer Georgette",
    price: 850,
    colors: ["Champagne", "Maroon", "Navy", "Black"],
    sizes: FREE,
    images: ["gold", "maroon", "navy"],
    stock: 33,
    rating: 4.6,
  },
  {
    slug: "chiffon-everyday-hijab",
    name: "Chiffon Everyday Hijab",
    nameBn: "শিফন এভরিডে হিজাব",
    category: "hijab",
    description:
      "Feather-light chiffon with a matte finish that doesn't slip. Forty colours, one perfect drape.",
    fabric: "Premium Chiffon",
    price: 550,
    colors: ["Black", "Beige", "Teal", "Rust", "Lilac"],
    sizes: FREE,
    images: ["sand", "emerald", "plum"],
    stock: 52,
    rating: 4.8,
    featured: true,
  },
  {
    slug: "modal-luxe-hijab",
    name: "Modal Luxe Hijab",
    nameBn: "মোডাল লাক্স হিজাব",
    category: "hijab",
    description:
      "Buttery modal-cotton blend with a refined weight. Holds its shape, loves a knot.",
    fabric: "Modal Cotton",
    price: 950,
    colors: ["Charcoal", "Camel", "Plum", "Ivory"],
    sizes: FREE,
    images: ["charcoal", "sand", "plum"],
    stock: 21,
    rating: 4.7,
  },
  // ---------- Niqab ----------
  {
    slug: "three-layer-breathable-niqab",
    name: "Three-Layer Breathable Niqab",
    nameBn: "থ্রি-লেয়ার নিকাব",
    category: "niqab",
    description:
      "Three adjustable layers with a soft nose-wire and elastic-free tie. Designed so you can breathe easy all day.",
    fabric: "Premium Chiffon",
    price: 480,
    colors: ["Black"],
    sizes: FREE,
    images: ["charcoal", "maroon", "navy"],
    stock: 4,
    rating: 4.8,
  },
  {
    slug: "saudi-single-layer-niqab",
    name: "Saudi Single-Layer Niqab",
    nameBn: "সৌদি সিঙ্গেল-লেয়ার নিকাব",
    category: "niqab",
    description:
      "Classic single-layer Saudi cut with a wide forehead band for full coverage and a clean line.",
    fabric: "Georgette",
    price: 420,
    colors: ["Black", "Navy"],
    sizes: FREE,
    images: ["navy", "charcoal", "plum"],
    stock: 28,
    rating: 4.5,
  },
  // ---------- Khimar ----------
  {
    slug: "two-piece-prayer-khimar",
    name: "Two-Piece Prayer Khimar",
    nameBn: "টু-পিস নামাজ খিমার",
    category: "khimar",
    description:
      "A two-piece overhead khimar with skirt — slips on in seconds for prayer or travel. Comes in a matching pouch.",
    fabric: "Premium Nida",
    price: 1850,
    colors: ["Black", "Maroon", "Navy", "Grey"],
    sizes: FREE,
    images: ["maroon", "charcoal", "navy"],
    stock: 19,
    rating: 4.9,
    featured: true,
  },
  {
    slug: "instant-al-amira-khimar",
    name: "Instant Al-Amira Khimar",
    nameBn: "ইনস্ট্যান্ট আল-আমিরা খিমার",
    category: "khimar",
    description:
      "Two-piece pull-on al-amira with a fitted cap and overhead wrap. Snug, secure, ready in one motion.",
    fabric: "Cotton Jersey",
    price: 780,
    colors: ["Black", "Dusty Rose", "Olive", "Grey"],
    sizes: FREE,
    images: ["rose", "olive", "charcoal"],
    stock: 36,
    rating: 4.6,
  },
  // ---------- Accessories ----------
  {
    slug: "under-scarf-bonnet-cap",
    name: "Under-Scarf Bonnet Cap",
    nameBn: "আন্ডার-স্কার্ফ বনেট ক্যাপ",
    category: "accessories",
    description:
      "Seamless cotton under-cap that grips hair flat and adds comfort under any hijab. Pack of two.",
    fabric: "Stretch Cotton",
    price: 220,
    colors: ["Black", "Beige", "Grey"],
    sizes: FREE,
    images: ["sand", "charcoal", "rose"],
    stock: 80,
    rating: 4.5,
  },
  {
    slug: "hijab-magnet-pin-set",
    name: "Hijab Magnet Pin Set",
    nameBn: "হিজাব ম্যাগনেট পিন সেট",
    category: "accessories",
    description:
      "Strong, snag-free magnetic pins in a rose-gold finish. Six pieces in a keepsake tin — no holes, no fuss.",
    fabric: "Zinc Alloy",
    price: 350,
    colors: ["Rose Gold", "Gold", "Silver"],
    sizes: FREE,
    images: ["gold", "rose", "sand"],
    stock: 3,
    rating: 4.7,
  },
  {
    slug: "non-slip-hijab-volumizer",
    name: "Non-Slip Hijab Volumizer",
    nameBn: "নন-স্লিপ হিজাব ভলিউমাইজার",
    category: "accessories",
    description:
      "A velvet volumizer scrunchie that lifts the crown for that effortless Khaleeji silhouette.",
    fabric: "Velvet",
    price: 290,
    colors: ["Black", "Maroon", "Charcoal"],
    sizes: FREE,
    images: ["maroon", "charcoal", "plum"],
    stock: 47,
    rating: 4.4,
  },
];

const CUSTOMERS = [
  { name: "Ayesha Siddika", phone: "01700000001", email: "ayesha@example.com", division: "Dhaka", district: "Dhaka" },
  { name: "Fatima Rahman", phone: "01700000002", email: "fatima@example.com", division: "Chattogram", district: "Chattogram" },
  { name: "Nusrat Jahan", phone: "01700000003", email: "nusrat@example.com", division: "Dhaka", district: "Gazipur" },
  { name: "Sumaiya Akter", phone: "01700000004", email: "sumaiya@example.com", division: "Khulna", district: "Khulna" },
  { name: "Tahmina Begum", phone: "01700000005", email: "tahmina@example.com", division: "Sylhet", district: "Sylhet" },
  { name: "Maliha Chowdhury", phone: "01700000006", email: "maliha@example.com", division: "Rajshahi", district: "Rajshahi" },
  { name: "Rabeya Khatun", phone: "01700000007", email: "rabeya@example.com", division: "Dhaka", district: "Narayanganj" },
  { name: "Sadia Islam", phone: "01700000008", email: "sadia@example.com", division: "Chattogram", district: "Cox's Bazar" },
  { name: "Jannatul Ferdous", phone: "01700000009", email: "jannat@example.com", division: "Barishal", district: "Barishal" },
  { name: "Umme Habiba", phone: "01700000010", email: "habiba@example.com", division: "Rangpur", district: "Rangpur" },
];

const GATEWAY_SEEDS = [
  { gateway: "bkash", label: "bKash", enabled: true },
  { gateway: "nagad", label: "Nagad", enabled: true },
  { gateway: "card", label: "Visa / Mastercard", enabled: true },
  { gateway: "cod", label: "Cash on Delivery", enabled: true },
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function weightedGateway(): string {
  const r = Math.random();
  if (r < 0.42) return "bkash";
  if (r < 0.67) return "nagad";
  if (r < 0.9) return "cod";
  return "card";
}
function alnum(len: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}
export function makeReference(gateway: string): string {
  switch (gateway) {
    case "bkash":
      return alnum(10);
    case "nagad":
      return "NGD" + rand(100000000, 999999999);
    case "card":
      return "AUTH-" + rand(100000, 999999);
    default:
      return "COD-" + rand(100000, 999999);
  }
}

function shippingFor(division: string, subtotal: number): number {
  if (subtotal >= 5000) return 0;
  return division === "Dhaka" ? 60 : 120;
}

async function main() {
  console.log("🌙 Seeding ABORON demo data…");

  // Clean slate (respect FK order).
  await prisma.transaction.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.gatewaySetting.deleteMany();

  // Gateways
  for (const g of GATEWAY_SEEDS) {
    await prisma.gatewaySetting.create({
      data: { gateway: g.gateway, label: g.label, enabled: g.enabled, mode: "sandbox" },
    });
  }

  // Products
  const created: Product[] = [];
  for (const p of PRODUCTS) {
    const prod = await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        nameBn: p.nameBn,
        category: p.category,
        description: p.description,
        fabric: p.fabric,
        price: p.price,
        compareAt: p.compareAt ?? null,
        colors: JSON.stringify(p.colors),
        sizes: JSON.stringify(p.sizes),
        images: JSON.stringify((IMAGES[p.slug] ?? []).map(px)),
        stock: p.stock,
        rating: p.rating,
        featured: p.featured ?? false,
      },
    });
    created.push(prod);
  }
  console.log(`  • ${created.length} products`);

  // Customers
  const customers: Customer[] = [];
  for (const c of CUSTOMERS) {
    const cust = await prisma.customer.create({ data: c });
    customers.push(cust);
  }
  console.log(`  • ${customers.length} customers`);

  // Orders + transactions, spread across the last 14 days (with several today).
  const aggregates: Record<string, { orders: number; spent: number }> = {};
  let seq = 1;
  const totalOrders = 30;

  for (let i = 0; i < totalOrders; i++) {
    const customer = pick(customers);
    const lineCount = rand(1, 3);
    const chosen: Product[] = [];
    while (chosen.length < lineCount) {
      const prod = pick(created);
      if (!chosen.find((c) => c.id === prod.id)) chosen.push(prod);
    }

    const items = chosen.map((prod) => {
      const sizes = JSON.parse(prod.sizes) as string[];
      const colors = JSON.parse(prod.colors) as string[];
      const images = JSON.parse(prod.images) as string[];
      const qty = rand(1, 2);
      return {
        productId: prod.id,
        slug: prod.slug,
        name: prod.name,
        price: prod.price,
        qty,
        size: pick(sizes),
        color: pick(colors),
        image: images[0] ?? "maroon",
      };
    });

    const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
    const shipping = shippingFor(customer.division ?? "Dhaka", subtotal);
    const total = subtotal + shipping;
    const gateway = weightedGateway();

    // Date: ~5 today, rest spread across last 14 days.
    const daysAgo = i < 5 ? 0 : rand(0, 13);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    createdAt.setHours(rand(9, 22), rand(0, 59), rand(0, 59), 0);

    // Status: older orders progress further.
    let status = "processing";
    if (daysAgo >= 6) status = pick(["delivered", "delivered", "shipped"]);
    else if (daysAgo >= 3) status = pick(["shipped", "packed", "delivered"]);
    else if (daysAgo >= 1) status = pick(["packed", "processing", "shipped"]);
    else status = pick(["processing", "processing", "packed"]);

    const paymentStatus = gateway === "cod" ? "pending" : "paid_sandbox";
    const reference = makeReference(gateway);
    const orderNumber = "ABR-" + new Date().toISOString().slice(2, 7).replace("-", "") + "-" + String(seq++).padStart(4, "0");

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName: customer.name,
        phone: customer.phone,
        email: customer.email,
        division: customer.division ?? "Dhaka",
        district: customer.district ?? "Dhaka",
        address: `House ${rand(1, 90)}, Road ${rand(1, 25)}, ${customer.district ?? "Dhaka"}`,
        items: JSON.stringify(items),
        subtotal,
        shipping,
        total,
        paymentMethod: gateway,
        paymentStatus,
        transactionId: gateway === "cod" ? null : reference,
        status,
        createdAt,
      },
    });

    await prisma.transaction.create({
      data: {
        orderId: order.id,
        gateway,
        amount: total,
        status: gateway === "cod" ? "pending" : "success",
        reference,
        mode: "sandbox",
        createdAt,
      },
    });

    const agg = aggregates[customer.id] ?? { orders: 0, spent: 0 };
    agg.orders += 1;
    agg.spent += total;
    aggregates[customer.id] = agg;
  }
  console.log(`  • ${totalOrders} orders + transactions`);

  // Roll up customer aggregates
  for (const [id, agg] of Object.entries(aggregates)) {
    await prisma.customer.update({
      where: { id },
      data: { orders: agg.orders, spent: agg.spent },
    });
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
