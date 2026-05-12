export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  description: string;
  badge?: "NEW" | "SALE" | "BEST";
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  productCount: number;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  status: "pending" | "paid" | "shipped" | "delivered";
  createdAt: string;
}
