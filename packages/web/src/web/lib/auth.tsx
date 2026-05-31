import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { api, type User } from "./api";

type AuthCtx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (b: { name: string; email: string; phone?: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

// Hooks dispatched after login so cart/wishlist can sync guest data.
type SyncFn = () => void | Promise<void>;
const syncHooks: SyncFn[] = [];
export function onLogin(fn: SyncFn) {
  syncHooks.push(fn);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const { user } = await api.me();
      setUser(user);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [refresh]);

  const runSync = async () => {
    for (const fn of syncHooks) {
      try {
        await fn();
      } catch {
        /* ignore */
      }
    }
  };

  const login = async (email: string, password: string) => {
    const { user } = await api.login(email, password);
    setUser(user);
    await runSync();
  };

  const register = async (b: { name: string; email: string; phone?: string; password: string }) => {
    const { user } = await api.register(b);
    setUser(user);
    await runSync();
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
