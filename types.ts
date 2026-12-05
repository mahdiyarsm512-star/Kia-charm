export type Language = 'fa' | 'en';

export type ProductCategory = 'women-bags' | 'women-shoes' | 'men-shoes';

export interface ProductSpec {
  label: { fa: string; en: string };
  value: { fa: string; en: string };
}

export interface Product {
  id: string;
  category: ProductCategory;
  image: string;
  gallery: string[];
  priceToman: number;
  name: { fa: string; en: string };
  description: { fa: string; en: string };
  colors: { fa: string; en: string }[];
  sizes?: number[];
  specs: ProductSpec[];
}

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  size?: number;
  color?: { fa: string; en: string };
}
