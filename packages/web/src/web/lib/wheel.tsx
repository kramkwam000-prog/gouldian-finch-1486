import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type WheelCtx = {
  open: boolean;
  show: () => void;
  hide: () => void;
  coupon: string | null; // active won coupon code
  setCoupon: (c: string | null) => void;
};

const Ctx = createContext<WheelCtx | null>(null);
const SEEN_KEY = "gf_wheel_seen";
const COUPON_KEY = "gf_coupon";

export function WheelProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [coupon, setCouponState] = useState<string | null>(() => localStorage.getItem(COUPON_KEY));

  // Auto-open once per visitor, shortly after load.
  useEffect(() => {
    if (!localStorage.getItem(SEEN_KEY)) {
      const t = setTimeout(() => setOpen(true), 2000);
      return () => clearTimeout(t);
    }
  }, []);

  const show = () => setOpen(true);
  const hide = () => {
    setOpen(false);
    localStorage.setItem(SEEN_KEY, "1");
  };
  const setCoupon = (c: string | null) => {
    setCouponState(c);
    if (c) localStorage.setItem(COUPON_KEY, c);
    else localStorage.removeItem(COUPON_KEY);
  };

  return <Ctx.Provider value={{ open, show, hide, coupon, setCoupon }}>{children}</Ctx.Provider>;
}

export function useWheel() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWheel must be used within WheelProvider");
  return c;
}
