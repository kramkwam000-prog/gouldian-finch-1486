import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, type WishItem } from "./api";
import { useAuth, onLogin } from "./auth";

type WishCtx = {
  items: WishItem[];
  ids: number[];
  has: (productId: number) => boolean;
  toggle: (productId: number, fallback?: Partial<WishItem>) => Promise<void>;
};

const Ctx = createContext<WishCtx | null>(null);
const LS_KEY = "gf_wishlist"; // stores array of {productId, name, image, price, ...}

function loadLocal(): WishItem[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveLocal(items: WishItem[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<WishItem[]>(() => loadLocal());

  useEffect(() => {
    if (user) api.getWishlist().then(({ items }) => setItems(items)).catch(() => {});
    else setItems(loadLocal());
  }, [user]);

  useEffect(() => {
    onLogin(async () => {
      const local = loadLocal();
      if (local.length) {
        await api.mergeWishlist(local.map((i) => i.productId || i.id));
        localStorage.removeItem(LS_KEY);
      }
      const { items } = await api.getWishlist();
      setItems(items);
    });
  }, []);

  const has = (productId: number) => items.some((i) => (i.productId || i.id) === productId);

  const toggle = async (productId: number, fallback?: Partial<WishItem>) => {
    if (user) {
      const { items } = await api.toggleWishlist(productId);
      setItems(items);
    } else {
      const exists = has(productId);
      const next = exists
        ? items.filter((i) => (i.productId || i.id) !== productId)
        : [...items, { id: productId, productId, ...fallback } as WishItem];
      setItems(next);
      saveLocal(next);
    }
  };

  return (
    <Ctx.Provider value={{ items, ids: items.map((i) => i.productId || i.id), has, toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export function useWishlist() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWishlist must be used within WishlistProvider");
  return c;
}
