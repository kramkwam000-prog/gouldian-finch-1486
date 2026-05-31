// Lightweight fetch wrapper for the PHP API.
// In dev, Vite proxies /api -> http://127.0.0.1:8787 (see vite.config.ts).
// In production the React build and /api live under the same origin.

export type Dict = { en: string; ar: string };

export type ApiProduct = {
  id: number;
  slug: string;
  name: Dict;
  desc: Dict;
  price: number;
  oldPrice: number | null;
  category: string;
  subcategory: string | null;
  subGroup: string | null;
  badge: Dict | null;
  color: string | null;
  image: string;
  images: string[];
  sizes: { label: string; price: number | null }[];
  colors: { name: Dict; hex: string; image: string }[];
  featured: boolean;
};

export type CartItem = {
  id?: number;
  productId: number;
  slug?: string;
  name: Dict;
  image: string;
  size: string | null;
  color: string | null;
  qty: number;
  price: number;
};

export type WishItem = {
  id: number;
  productId: number;
  slug?: string;
  name: Dict;
  image: string;
  price: number;
  oldPrice: number | null;
  category: string;
  color: string | null;
};

export type User = { id: number; name: string; email: string; phone: string | null };

async function req<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || "Request failed");
  return data as T;
}

// ── Offline fallback ───────────────────────────────────────────────
// When the PHP API isn't reachable (Runable preview / pure-static host)
// product browsing still works by reading the bundled static catalog.
import { CATALOG } from "./catalog";

function filterCatalog(params: Record<string, string>): ApiProduct[] {
  let arr = [...CATALOG];
  if (params.category) arr = arr.filter((p) => p.category === params.category);
  if (params.subcategory) arr = arr.filter((p) => p.subcategory === params.subcategory);
  if (params.subGroup) arr = arr.filter((p) => p.subGroup === params.subGroup);
  if (params.featured) arr = arr.filter((p) => p.featured);
  if (params.q) {
    const q = params.q.toLowerCase();
    arr = arr.filter(
      (p) => p.name.en.toLowerCase().includes(q) || p.name.ar.includes(params.q),
    );
  }
  return arr;
}

function findCatalog(idOrSlug: string | number): ApiProduct | null {
  const s = String(idOrSlug);
  return CATALOG.find((p) => String(p.id) === s || p.slug === s) || null;
}

export const api = {
  // products (fall back to the bundled catalog if the API is down)
  products: async (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    try {
      return await req<{ products: ApiProduct[] }>(`/products${qs ? `?${qs}` : ""}`);
    } catch {
      return { products: filterCatalog(params) };
    }
  },
  product: async (idOrSlug: string | number) => {
    try {
      return await req<{ product: ApiProduct }>(`/products/${idOrSlug}`);
    } catch {
      const product = findCatalog(idOrSlug);
      if (!product) throw new Error("Product not found");
      return { product };
    }
  },

  // auth
  me: () => req<{ user: User | null }>(`/auth/me`),
  login: (email: string, password: string) =>
    req<{ user: User }>(`/auth/login`, { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (b: { name: string; email: string; phone?: string; password: string }) =>
    req<{ user: User }>(`/auth/register`, { method: "POST", body: JSON.stringify(b) }),
  logout: () => req<{ ok: boolean }>(`/auth/logout`, { method: "POST" }),

  // cart
  getCart: () => req<{ items: CartItem[] }>(`/cart`),
  addCart: (b: { productId: number; size: string | null; color: string | null; qty: number }) =>
    req<{ items: CartItem[] }>(`/cart`, { method: "POST", body: JSON.stringify(b) }),
  updateCart: (id: number, qty: number) =>
    req<{ items: CartItem[] }>(`/cart/${id}`, { method: "PUT", body: JSON.stringify({ qty }) }),
  removeCart: (id: number) => req<{ items: CartItem[] }>(`/cart/${id}`, { method: "DELETE" }),
  clearCart: () => req<{ items: CartItem[] }>(`/cart/clear`, { method: "POST" }),
  mergeCart: (items: CartItem[]) =>
    req<{ items: CartItem[] }>(`/cart/merge`, { method: "POST", body: JSON.stringify({ items }) }),

  // wishlist
  getWishlist: () => req<{ items: WishItem[] }>(`/wishlist`),
  toggleWishlist: (productId: number) =>
    req<{ active: boolean; items: WishItem[] }>(`/wishlist/toggle`, {
      method: "POST",
      body: JSON.stringify({ productId }),
    }),
  mergeWishlist: (ids: number[]) =>
    req<{ items: WishItem[] }>(`/wishlist/merge`, { method: "POST", body: JSON.stringify({ ids }) }),

  // orders
  createOrder: (b: Record<string, unknown>) =>
    req<{ order: { id: number; subtotal: number; shipping: number; discount: number; total: number } }>(`/orders`, {
      method: "POST",
      body: JSON.stringify(b),
    }),
  getOrders: () => req<{ orders: GfOrder[] }>(`/orders`),
};

export type GfOrder = {
  id: number;
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: string;
  createdAt: string;
  items: { name: Dict; image: string; size: string | null; color: string | null; qty: number; price: number }[];
};
