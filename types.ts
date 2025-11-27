export type Category = 'Giải Trí' | 'Làm Việc & Học Tập' | 'Công Cụ AI' | 'Khác';

export interface ProductOption {
  label: string; // e.g., "1 Month", "6 Months"
  multiplier: number; // Price multiplier
  durationMonths: number;
}

export interface ProductType {
  label: string; // e.g., "Private Account", "Shared Account"
  priceModifier: number; // e.g., 1.0 or 0.4
}

export interface Product {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  originalPrice?: number;
  category: Category;
  image: string;
  rating: number;
  salesCount: number;
  featured?: boolean;
  isHot?: boolean;
  types: ProductType[];
  options: ProductOption[];
  inStock?: boolean;
}

export interface CartItem {
  cartId: string;
  product: Product;
  selectedType: ProductType;
  selectedOption: ProductOption;
  finalPrice: number;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
  image: string;
  category: string;
  content: string;
  author: string;
  readTime: string;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  comment: string;
  productName: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Completed' | 'Cancelled';
  paymentMethod: string;
}