import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "motion/react";
import { Check, Truck, ShieldCheck, Loader2 } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useWheel } from "../lib/wheel";
import { api } from "../lib/api";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

const SHIP_FLAT = 60;
const FREE_OVER = 2000;
const COUPONS: Record<string, number> = { FINCH5: 0.05, FINCH10: 0.1, FINCH15: 0.15, FINCH20: 0.2, FINCH25: 0.25 };

const GOVS = [
  "Cairo", "Giza", "Alexandria", "Dakahlia", "Sharqia", "Qalyubia", "Gharbia",
  "Monufia", "Beheira", "Kafr El Sheikh", "Damietta", "Port Said", "Ismailia",
  "Suez", "Faiyum", "Beni Suef", "Minya", "Asyut", "Sohag", "Qena", "Luxor",
  "Aswan", "Red Sea", "New Valley", "Matrouh", "North Sinai", "South Sinai",
];

export default function CheckoutPage() {
  const { t, lang } = useLang();
  const { items, subtotal, clear } = useCart();
  const { coupon, setCoupon } = useWheel();
  const [, nav] = useLocation();

  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", governorate: "", city: "", address: "", notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: number; total: number } | null>(null);

  const freeShipCoupon = coupon === "FREESHIP";
  const discount = coupon && COUPONS[coupon] ? Math.round(subtotal * COUPONS[coupon]) : 0;
  const shipping = subtotal >= FREE_OVER || freeShipCoupon ? 0 : SHIP_FLAT;
  const total = Math.max(0, subtotal - discount) + shipping;

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.fullName || !form.phone || !form.governorate || !form.address) {
      setError(t("g.required"));
      return;
    }
    setSubmitting(true);
    try {
      const { order } = await api.createOrder({
        ...form,
        coupon: coupon || "",
        items: items.map((i) => ({ productId: i.productId, size: i.size, color: i.color, qty: i.qty })),
      });
      await clear();
      setCoupon(null);
      setDone({ id: order.id, total: order.total });
      window.scrollTo(0, 0);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <main className="mx-auto grid min-h-[70vh] max-w-xl place-items-center px-4 pt-28">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full rounded-[2rem] bg-white p-10 text-center shadow-xl"
          >
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-finch-lime/15">
              <Check className="h-10 w-10 text-finch-lime" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold text-ink">{t("co.success")}</h1>
            <p className="mt-2 text-ink/60">{t("co.successSub")}</p>
            <div className="mt-5 rounded-2xl bg-cream p-4">
              <p className="text-sm text-ink/50">{t("co.orderNo")}</p>
              <p className="font-display text-2xl font-bold text-ink">#{done.id}</p>
              <p className="mt-1 font-bold text-finch-magenta">
                {done.total} {t("cur")}
              </p>
            </div>
            <Link to="/" className="mt-6 inline-block rounded-full bg-ink px-8 py-3 font-bold text-cream hover:bg-finch-magenta">
              {t("g.home")}
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <main className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 pt-28 text-center">
          <div>
            <p className="font-display text-2xl font-bold text-ink">{t("cart.empty")}</p>
            <Link to="/category/women" className="mt-5 inline-block rounded-full bg-ink px-7 py-3 font-bold text-cream">
              {t("g.continue")}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const input = "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none focus:border-finch-magenta";

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <h1 className="mb-8 font-display text-4xl font-bold text-ink sm:text-5xl">{t("co.title")}</h1>

        <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-7">
            {/* contact */}
            <section className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-display text-xl font-bold text-ink">{t("co.contact")}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={input} placeholder={t("co.name")} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
                <input className={input} placeholder={t("co.phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                <input className={`${input} sm:col-span-2`} placeholder={t("co.email")} value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>
            </section>

            {/* address */}
            <section className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-display text-xl font-bold text-ink">{t("co.shipTo")}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <select className={input} value={form.governorate} onChange={(e) => set("governorate", e.target.value)}>
                  <option value="">{t("co.gov")}</option>
                  {GOVS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <input className={input} placeholder={t("co.city")} value={form.city} onChange={(e) => set("city", e.target.value)} />
                <textarea className={`${input} sm:col-span-2`} rows={2} placeholder={t("co.address")} value={form.address} onChange={(e) => set("address", e.target.value)} />
                <textarea className={`${input} sm:col-span-2`} rows={2} placeholder={t("co.notes")} value={form.notes} onChange={(e) => set("notes", e.target.value)} />
              </div>
            </section>

            {/* payment */}
            <section className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-display text-xl font-bold text-ink">{t("co.payment")}</h2>
              <div className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-ink/5 p-4">
                <Truck className="h-6 w-6 text-finch-magenta" />
                <div>
                  <p className="font-bold text-ink">{t("co.cod")}</p>
                  <p className="text-sm text-ink/50">{t("co.codSub")}</p>
                </div>
                <Check className="ms-auto h-5 w-5 text-finch-lime" />
              </div>
            </section>
          </div>

          {/* summary */}
          <div className="h-fit rounded-[1.75rem] bg-ink p-6 text-cream lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-bold">{t("co.summary")}</h2>
            <div className="mt-4 max-h-56 space-y-3 overflow-auto pe-1">
              {items.map((it, i) => (
                <div key={it.id ?? i} className="flex items-center gap-3">
                  <img src={it.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                  <div className="flex-1 text-sm">
                    <p className="font-semibold">{it.name[lang]}</p>
                    <p className="text-xs text-cream/50">
                      {[it.size, it.color].filter(Boolean).join(" · ")} × {it.qty}
                    </p>
                  </div>
                  <span className="text-sm font-bold">{it.price * it.qty}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-cream/15 pt-4 text-sm">
              <div className="flex justify-between text-cream/60"><span>{t("cart.subtotal")}</span><span>{subtotal} {t("cur")}</span></div>
              {discount > 0 && <div className="flex justify-between text-finch-lime"><span>{t("cart.discount")}</span><span>- {discount} {t("cur")}</span></div>}
              <div className="flex justify-between text-cream/60"><span>{t("cart.shipping")}</span><span>{shipping === 0 ? t("cart.free") : `${shipping} ${t("cur")}`}</span></div>
              <div className="flex items-center justify-between pt-2 font-display text-xl font-bold">
                <span>{t("cart.total")}</span><span>{total} {t("cur")}</span>
              </div>
            </div>

            {error && <p className="mt-3 rounded-xl bg-finch-red/15 px-3 py-2 text-sm font-semibold text-finch-red">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-finch-magenta py-3.5 font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
              {t("co.place")}
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
}
