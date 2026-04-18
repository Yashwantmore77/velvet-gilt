import { Product } from "@/data/products";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Whether we are running on the server (Node.js) or client (browser).
 */
const isServer = typeof window === 'undefined';

/** Build fetch options that are safe for both server and client contexts. */
function cacheOptions(revalidateSeconds: number): RequestInit {
  if (isServer) {
    return { next: { revalidate: revalidateSeconds } } as RequestInit;
  }
  return {};
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Fetch a list of products from our Node.js backend.
 * Supports pagination, search, and category filtering.
 */
export async function fetchProducts({
  page = 1,
  limit = 12,
  search = '',
  category = '',
  sortBy = 'createdAt',
  order = 'desc'
}: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
} = {}): Promise<ProductsResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    sortBy,
    order
  });

  if (search) params.append('search', search);
  if (category) params.append('category', category);

  const res = await fetch(`${API_URL}/products?${params.toString()}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a single product by ID (slug) from our Node.js backend.
 */
export async function fetchProductById(id: string | number): Promise<Product> {
  const res = await fetch(`${API_URL}/products/${id}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch product ${id}: ${res.statusText}`);
  }

  const data = await res.json();
  return data.product;
}

/**
 * Fetch all categories from our Node.js backend.
 */
export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${API_URL}/products/categories`, cacheOptions(86400));

  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.statusText}`);
  }

  const data = await res.json();
  return data.categories;
}

// Temporary mocks for posts and quotes until those models are built in backend
export async function fetchPosts() { return { posts: [], total: 0 }; }
export async function fetchPostById() { throw new Error('Not implemented'); }
export async function fetchQuotes() { return { quotes: [], total: 0 }; }
export async function fetchUserCart() { return []; }
export async function syncUserCart() { return null; }
