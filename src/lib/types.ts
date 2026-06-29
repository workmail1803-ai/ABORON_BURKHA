// Plain, serializable shapes passed from server components to client.

export interface ProductDTO {
  id: string;
  slug: string;
  name: string;
  nameBn: string | null;
  category: string;
  description: string;
  fabric: string;
  price: number;
  compareAt: number | null;
  colors: string[];
  sizes: string[];
  images: string[];
  stock: number;
  rating: number;
  featured: boolean;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  size: string;
  color: string;
  image: string;
  category: string;
}

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  size: string;
  color: string;
  image: string;
}

export interface OrderDTO {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string | null;
  division: string;
  district: string;
  address: string;
  note: string | null;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  transactionId: string | null;
  status: string;
  createdAt: string;
}
