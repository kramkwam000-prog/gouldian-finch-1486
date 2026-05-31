import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { LogOut, Package, User } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useAuth } from "../lib/auth";
import { api, type GfOrder } from "../lib/api";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export default function AccountPage() {
  const { t, lang } = useLang();
  const { user, loading, logout } = useAuth();
  const [, nav] = useLocation();
  const [orders, setOrders] = useState<GfOrder[]>([]);

  useEffect(() => {
    if (!loading && !user) nav("/login");
  }, [loading, user, nav]);

  useEffect(() => {
    if (user) api.getOrders().then(({ orders }) => setOrders(orders)).catch(() => {});
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <div className="grid min-h-[60vh] place-items-center pt-28 text-ink/40">{t("g.loading")}</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6">
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-ink p-7 text-cream">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-finch-magenta to-finch-coral">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-cream/60">{t("ac.hi")} 👋</p>
              <h1 className="font-display text-2xl font-bold">{user.name}</h1>
              <p className="text-sm text-cream/60">{user.email}</p>
            </div>
          </div>
          <button
            onClick={async () => {
              await logout();
              nav("/");
            }}
            className="flex items-center gap-2 rounded-full border border-cream/20 px-5 py-2.5 text-sm font-bold transition hover:bg-cream/10"
          >
            <LogOut className="h-4 w-4" /> {t("ac.logout")}
          </button>
        </div>

        {/* orders */}
        <section className="mt-8">
          <h2 className="mb-4 flex items-center gap-2 font-display text-2xl font-bold text-ink">
            <Package className="h-6 w-6 text-finch-magenta" /> {t("ac.orders")}
          </h2>

          {orders.length === 0 ? (
            <div className="grid place-items-center rounded-[1.75rem] bg-white py-16 text-center shadow-sm">
              <p className="text-ink/50">{t("ac.noOrders")}</p>
              <Link to="/category/women" className="mt-4 rounded-full bg-ink px-6 py-2.5 font-bold text-cream hover:bg-finch-magenta">
                {t("g.continue")}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o.id} className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-3">
                    <div>
                      <p className="font-display text-lg font-bold text-ink">#{o.id}</p>
                      <p className="text-xs text-ink/50">{new Date(o.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className="rounded-full bg-finch-yellow/20 px-3 py-1 text-xs font-bold text-ink">
                      {t(`ac.status.${o.status}`) !== `ac.status.${o.status}` ? t(`ac.status.${o.status}`) : o.status}
                    </span>
                    <span className="font-display text-lg font-bold text-finch-magenta">
                      {o.total} {t("cur")}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {o.items.map((it, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <img src={it.image} alt="" className="h-12 w-10 rounded-lg object-cover" />
                        <div className="text-xs">
                          <p className="font-semibold text-ink">{it.name[lang]}</p>
                          <p className="text-ink/50">×{it.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
