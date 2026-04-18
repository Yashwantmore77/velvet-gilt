export interface DummyProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail?: string;
}

export interface DummyProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  tags: string[];
  brand?: string;
  thumbnail: string;
  images: string[];
  reviews?: DummyProductReview[];
}

export interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

export interface DummyPost {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface DummyQuote {
  id: number;
  quote: string;
  author: string;
}

export interface DummyCartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedPrice: number;
  thumbnail: string;
}

export interface DummyCart {
  id: number;
  products: DummyCartItem[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface SyncCartResponse extends DummyCart {}

const API_URL = process.env.NEXT_PUBLIC_DUMMYJSON_API_URL || 'https://dummyjson.com';

/**
 * Whether we are running on the server (Node.js) or client (browser).
 * The `next: { revalidate }` fetch option is a Next.js server-only extension.
 * On the client, the browser's native fetch doesn't understand it and will fail.
 */
const isServer = typeof window === 'undefined';

/** Build fetch options that are safe for both server and client contexts. */
function cacheOptions(revalidateSeconds: number): RequestInit {
  if (isServer) {
    return { next: { revalidate: revalidateSeconds } } as RequestInit;
  }
  return {};
}

/**
 * Fetch a list of products from DummyJSON.
 * Supports pagination, search, and category filtering.
 */
export async function fetchProducts({
  skip = 0,
  limit = 10,
  search = '',
  category = '',
  sortBy = '',
  order = 'asc'
}: {
  skip?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}): Promise<DummyProductsResponse> {
  let endpoint = `/products`;
  
  const sortParams = sortBy ? `&sortBy=${encodeURIComponent(sortBy)}&order=${order}` : '';

  if (search) {
    endpoint = `/products/search?q=${encodeURIComponent(search)}&skip=${skip}&limit=${limit}${sortParams}`;
  } else if (category) {
    endpoint = `/products/category/${encodeURIComponent(category)}?skip=${skip}&limit=${limit}${sortParams}`;
  } else {
    endpoint = `/products?skip=${skip}&limit=${limit}${sortParams}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a single product by ID from DummyJSON.
 */
export async function fetchProductById(id: string | number): Promise<DummyProduct> {
  const res = await fetch(`${API_URL}/products/${id}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch product ${id}: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch all categories from DummyJSON.
 */
export async function fetchCategories(): Promise<{ slug: string; name: string; url: string }[]> {
  const res = await fetch(`${API_URL}/products/categories`, cacheOptions(86400));

  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a list of posts from DummyJSON.
 */
export async function fetchPosts(limit = 10, skip = 0): Promise<{ posts: DummyPost[]; total: number }> {
  const res = await fetch(`${API_URL}/posts?limit=${limit}&skip=${skip}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a single post by ID from DummyJSON.
 */
export async function fetchPostById(id: string | number): Promise<DummyPost> {
  const res = await fetch(`${API_URL}/posts/${id}`, cacheOptions(3600));

  if (!res.ok) {
    throw new Error(`Failed to fetch post ${id}: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a list of community quotes from DummyJSON.
 */
export async function fetchQuotes(limit = 10): Promise<{ quotes: DummyQuote[]; total: number }> {
  const res = await fetch(`${API_URL}/quotes?limit=${limit}`, cacheOptions(86400));

  if (!res.ok) {
    throw new Error(`Failed to fetch quotes: ${res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch a specific user's cart from DummyJSON.
 */
export async function fetchUserCart(userId: number): Promise<DummyCart[]> {
  const res = await fetch(`${API_URL}/carts/user/${userId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch cart for user ${userId}: ${res.statusText}`);
  }

  const data = await res.json();
  return data.carts;
}

/**
 * Add or update a server-side cart for a user.
 */
export async function syncUserCart(userId: number, products: { id: number, quantity: number }[]): Promise<SyncCartResponse> {
  const res = await fetch(`${API_URL}/carts/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId,
      products
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to sync cart for user ${userId}: ${res.statusText}`);
  }

  return res.json();
}
