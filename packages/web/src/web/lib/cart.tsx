import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { api, type CartItem } from "./api";
import { useAuth, onLogin } from "./auth";

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: CartItem) => Promise<void>;
  update: (line: CartItem, qty: number) => Promise<void>;
  remove: (line: CartItem) => Promise<void>;
  clear: () => Promise<void>;
};

const Ctx = createContext<CartCtx | null>(null);
const LS_KEY = "gf_cart";

function loadLocal(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveLocal(items: CartItem[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}
function sameLine(a: CartItem, b: CartItem) {
  return a.productId === b.productId && a.size === b.size && a.color === b.color;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => loadLocal());

  // Load server cart when user becomes available.
  const pull = useCallback(async () => {
    if (!user) return;
    const { items } = await api.getCart();
    setItems(items);
  }, [user]);

  useEffect(() => {
    if (user) pull();
    else setItems(loadLocal());
  }, [user, pull]);

  // On login: merge guest localStorage cart into server, then pull.
  useEffect(() => {
    onLogin(async () => {
      const local = loadLocal();
      if (local.length) {
        await api.mergeCart(local);
        localStorage.removeItem(LS_KEY);
      }
      const { items } = await api.getCart();
      setItems(items);
    });
  }, []);

  const add = async (item: CartItem) => {
    if (user) {
      const { items } = await api.addCart({
        productId: item.productId,
        size: item.size,
        color: item.color,
        qty: item.qty,
      });
      setItems(items);
    } else {
      const next = [...items];
      const i = next.findIndex((l) => sameLine(l, item));
      if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + item.qty };
      else next.push(item);
      setItems(next);
      saveLocal(next);
    }
  };

  const update = async (line: CartItem, qty: number) => {
    if (user && line.id) {
      const { items } = await api.updateCart(line.id, qty);
      setItems(items);
    } else {
      const next = items.map((l) => (sameLine(l, line) ? { ...l, qty } : l));
      setItems(next);
      saveLocal(next);
    }
  };

  const remove = async (line: CartItem) => {
    if (user && line.id) {
      const { items } = await api.removeCart(line.id);
      setItems(items);
    } else {
      const next = items.filter((l) => !sameLine(l, line));
      setItems(next);
      saveLocal(next);
    }
  };

  const clear = async () => {
    if (user) {
      const { items } = await api.clearCart();
      setItems(items);
    } else {
      setItems([]);
      saveLocal([]);
    }
  };

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <Ctx.Provider value={{ items, count, subtotal, add, update, remove, clear }}>{children}</Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}
