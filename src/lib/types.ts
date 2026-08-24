export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: ProductVariant[];
  featured?: boolean;
  source?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface CategoryConfig {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}
