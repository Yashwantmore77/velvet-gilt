export interface Product {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  price: number;
  imageUrl: string;
  gallery?: string[];
  tags: string[];
  badge?: string;
  category: string;
  contents?: { name: string; description: string; icon: string }[];
  reviews?: { author: string; rating: number; comment: string; date?: string }[];
}

export const PRODUCTS: Product[] = [];

export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find(p => p.id === id);
};
