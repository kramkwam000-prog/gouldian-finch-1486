import { Link } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useWheel } from "../lib/wheel";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";

const SHIP_FLAT = 60;
const FREE_OVER = 2000;
const COUPONS: Record<string, number> = { FINCH5: 0.05, FINCH10: 0.1, FINCH15: 0.15, FINCH20: 0.2, FINCH25: 0.25 };

export default function CartPage() {
  const { t, lang } = useLang();
  const { items, subtotal, update, remove } = useCart();
  const { coupon } = useWheel();

  const freeShipCoupon = coupon === "FREESHIP";
  const discount = coupon && COUPONS[coupon] ? Math.round(subtotal * COUPONS[coupon]) : 0;
  const shipping = items.length === 0 ? 0 : subtotal >= FREE_OVER || freeShipCoupon ? 0 : SHIP_FLAT;
  const total = Math.max(0, subtotal - discount) + shipping;

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <h1 className="mb-8 font-display text-4xl font-bold text-ink sm:text-5xl">{t("cart.title")}</h1>

        {items.length === 0 ? (
          <div className="grid place-items-center rounded-[2rem] bg-white py-20 text-center shadow-sm">
            <ShoppingBag className="h-14 w-14 text-ink/20" />
            <p className="mt-4 font-display text-2xl font-bold text-ink">{t("cart.empty")}</p>
            <p className="mt-1 text-ink/50">{t("cart.emptySub")}</p>
            <Link to="/category/women" className="mt-6 rounded-full bg-ink px-7 py-3 font-bold text-cream hover:bg-finch-magenta">
              {t("g.continue")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            {/* items */}
            <div className="space-y-4">
              {items.map((it, i) => (
                <div key={it.id ?? i} className="flex gap-4 rounded-[1.5rem] bg-white p-3 shadow-sm sm:p-4">
                  <img src={it.image} alt="" className="h-28 w-24 shrink-0 rounded-xl object-cover sm:h-32 sm:w-28" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">{it.name[lang]}</h3>
                        <p className="mt-0.5 text-xs text-ink/50">
                          {[it.size, it.color].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <button onClick={() => remove(it)} className="grid h-8 w-8 place-items-center rounded-full text-ink/40 hover:bg-finch-red/10 hover:text-finch-red" aria-label="remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 rounded-full border border-ink/15 p-0.5">
                        <button onClick={() => update(it, Math.max(1, it.qty - 1))} className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5" aria-label="minus">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold">{it.qty}</span>
                        <button onClick={() => update(it, it.qty + 1)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5" aria-label="plus">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-bold text-ink">
                        {it.price * it.qty} {t("cur")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* summary */}
            <div className="h-fit rounded-[1.75rem] bg-ink p-6 text-cream lg:sticky lg:top-28">
              <h2 className="font-display text-xl font-bold">{t("co.summary")}</h2>
              <div className="mt-5 space-y-3 text-sm">
                <Row label={t("cart.subtotal")} value={`${subtotal} ${t("cur")}`} />
                {discount > 0 && <Row label={`${t("cart.discount")} (${coupon})`} value={`- ${discount} ${t("cur")}`} accent />}
                <Row label={t("cart.shipping")} value={shipping === 0 ? t("cart.free") : `${shipping} ${t("cur")}`} />
                <div className="my-3 h-px bg-cream/15" />
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold">{t("cart.total")}</span>
                  <span className="font-display text-2xl font-bold">
                    {total} {t("cur")}
                  </span>
                </div>
              </div>
              {coupon && (
                <p className="mt-3 rounded-xl bg-finch-lime/15 px-3 py-2 text-xs font-semibold text-finch-lime">
                  🎉 {t("cart.applied")}: {coupon}
                </p>
              )}
              <Link
                to="/checkout"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-finch-magenta py-3.5 font-bold text-white transition-transform hover:scale-[1.02]"
              >
                {t("cart.checkout")} <ArrowRight className="h-5 w-5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-cream/60">{label}</span>
      <span className={accent ? "font-bold text-finch-lime" : "font-semibold"}>{value}</span>
    </div>
  );
}
