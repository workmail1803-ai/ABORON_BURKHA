// Shared, framework-agnostic domain constants for ABORON.

export type CategoryId =
  | "burkha"
  | "abaya"
  | "hijab"
  | "niqab"
  | "khimar"
  | "accessories";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  labelBn: string;
  blurb: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "burkha",
    label: "Burkha",
    labelBn: "বোরকা",
    blurb: "Full-length coverage, everyday to occasion",
  },
  {
    id: "abaya",
    label: "Abaya",
    labelBn: "আবায়া",
    blurb: "Flowing Dubai & Saudi silhouettes",
  },
  {
    id: "hijab",
    label: "Hijab",
    labelBn: "হিজাব",
    blurb: "Jersey, georgette & chiffon scarves",
  },
  {
    id: "niqab",
    label: "Niqab",
    labelBn: "নিকাব",
    blurb: "Breathable single & multi-layer veils",
  },
  {
    id: "khimar",
    label: "Khimar",
    labelBn: "খিমার",
    blurb: "Prayer & instant overhead khimars",
  },
  {
    id: "accessories",
    label: "Accessories",
    labelBn: "এক্সেসরিজ",
    blurb: "Caps, pins, magnets & volumizers",
  },
];

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
);

export const SIZES = ["S", "M", "L", "XL"] as const;

export type GatewayId = "bkash" | "nagad" | "card" | "cod";

export interface GatewayMeta {
  id: GatewayId;
  label: string;
  tagline: string;
  accent: string; // hex used for badges/charts
  accentSoft: string;
}

export const GATEWAYS: GatewayMeta[] = [
  {
    id: "bkash",
    label: "bKash",
    tagline: "Mobile wallet",
    accent: "#E2136E",
    accentSoft: "#FBE3EE",
  },
  {
    id: "nagad",
    label: "Nagad",
    tagline: "Mobile wallet",
    accent: "#EC1C24",
    accentSoft: "#FCE4E4",
  },
  {
    id: "card",
    label: "Visa / Mastercard",
    tagline: "Debit & credit card",
    accent: "#1A1F71",
    accentSoft: "#E3E5F2",
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    tagline: "Pay when you receive",
    accent: "#788C5D",
    accentSoft: "#E8EDDF",
  },
];

export const GATEWAY_LABEL: Record<string, string> = Object.fromEntries(
  GATEWAYS.map((g) => [g.id, g.label]),
);

export const GATEWAY_ACCENT: Record<string, string> = Object.fromEntries(
  GATEWAYS.map((g) => [g.id, g.accent]),
);

export const ORDER_STATUSES = [
  "processing",
  "packed",
  "shipped",
  "delivered",
] as const;

export const ORDER_STATUS_LABEL: Record<string, string> = {
  processing: "Processing",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

// Bangladesh divisions with a representative subset of districts.
export const DIVISIONS: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Tangail", "Manikganj", "Munshiganj"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Noakhali", "Bandarban"],
  Khulna: ["Khulna", "Jashore", "Satkhira", "Kushtia", "Bagerhat", "Magura"],
  Rajshahi: ["Rajshahi", "Bogura", "Pabna", "Sirajganj", "Natore", "Naogaon"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Barishal: ["Barishal", "Bhola", "Patuakhali", "Pirojpur", "Jhalokati"],
  Rangpur: ["Rangpur", "Dinajpur", "Kurigram", "Nilphamari", "Gaibandha", "Thakurgaon"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

export const DIVISION_NAMES = Object.keys(DIVISIONS);

export const FREE_SHIPPING_THRESHOLD = 5000;

export function shippingFor(division: string, subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return division === "Dhaka" ? 60 : 120;
}

export const STORE = {
  name: "ABORON",
  tagline: "Modest. Refined. Yours.",
  taglineBn: "শালীনতায় আভিজাত্য",
  phone: "01XXXXXXXXX",
  email: "hello@aboron.example",
  address: "Level 3, Boutique Arcade, 27 Elephant Road, Dhaka 1205",
  hours: "Sat–Thu, 10:00 AM – 9:00 PM",
};
