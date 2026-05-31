import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, Truck, RefreshCw, BadgeCheck, ArrowRight, Flame } from "lucide-react";
import { useLang } from "../lib/i18n";
import { api, type ApiProduct } from "../lib/api";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { ProductSlider3D } from "../components/product-slider-3d";
import { useWheel } from "../lib/wheel";

// Sale ends 3 days from first visit (persisted).
function useCountdown() {
  const [end] = useState(() => {
    const saved = localStorage.getItem("gf_sale_end");
    if (saved) return parseInt(saved, 10);
    const e = Date.now() + 3 * 24 * 60 * 60 * 1000;
    localStorage.setItem("gf_sale_end", String(e));
    return e;
  });
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, end - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

// Reusable scroll-reveal wrapper — content drops in from above as you scroll.
function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  from?: "up" | "down" | "left" | "right";
  className?: string;
}) {
  const offset =
    from === "up"
      ? { y: -60 }
      : from === "down"
        ? { y: 60 }
        : from === "left"
          ? { x: -60 }
          : { x: 60 };
  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 110, damping: 18, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function OffersPage() {
  const { t, lang } = useLang();
  const { show } = useWheel();
  const c = useCountdown();
  const [deals, setDeals] = useState<ApiProduct[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  useEffect(() => {
    api
      .products()
      .then(({ products }) => setDeals(products.filter((p) => p.oldPrice)))
      .catch(() => {});
  }, []);

  // hero product = biggest discount
  const hero = [...deals].sort(
    (a, b) =>
      (b.oldPrice! - b.price) / b.oldPrice! - (a.oldPrice! - a.price) / a.oldPrice!,
  )[0];

  const pct = hero ? Math.round(((hero.oldPrice! - hero.price) / hero.oldPrice!) * 100) : 0;
  const save = hero ? hero.oldPrice! - hero.price : 0;

  const units = [
    { v: c.days, l: t("op.days") },
    { v: c.hours, l: t("op.hours") },
    { v: c.mins, l: t("op.mins") },
    { v: c.secs, l: t("op.secs") },
  ];

  const sliderItems = deals.map((p) => ({
    id: String(p.id),
    name: p.name,
    price: p.price,
    oldPrice: p.oldPrice ?? undefined,
    image: p.image,
  }));

  const perks = [
    { icon: Truck, txt: t("op.why1") },
    { icon: RefreshCw, txt: t("op.why2") },
    { icon: BadgeCheck, txt: t("op.why3") },
  ];

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <main>
        {/* ── cinematic title hero ── */}
        <section className="relative overflow-hidden bg-ink pt-28 pb-16 text-cream sm:pt-32 sm:pb-20">
          <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-finch-magenta/40 blur-[120px]" />
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-finch-teal/40 blur-[120px]" />
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-finch-violet/25 blur-[100px]" />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink"
            >
              <Sparkles className="h-4 w-4" /> {t("offers.tag")}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: -40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.1 }}
              className="mt-5 font-display font-bold leading-[0.88]"
              style={{ fontSize: "clamp(3rem, 11vw, 7rem)" }}
            >
              <span className="rainbow-text">{t("op.title")}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mx-auto mt-4 max-w-lg text-lg text-cream/70"
            >
              {t("op.sub")}
            </motion.p>

            {/* countdown */}
            <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-cream/50">{t("op.ends")}</p>
            <div className="mt-4 flex justify-center gap-3 sm:gap-5">
              {units.map((u, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="min-w-[64px] rounded-2xl bg-cream/5 px-3 py-4 ring-1 ring-cream/10 backdrop-blur sm:min-w-[88px]"
                >
                  <div className="font-display text-3xl font-bold tabular-nums sm:text-5xl">
                    {String(u.v).padStart(2, "0")}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-cream/50 sm:text-xs">{u.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BIG hero product (parallax cinematic spotlight) ── */}
        {hero && (
          <section ref={heroRef} className="relative overflow-hidden bg-ink pb-20 text-cream sm:pb-28">
            {/* spotlight glow behind product */}
            <div className="pointer-events-none absolute left-1/2 top-1/4 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-finch-coral/25 blur-[130px]" />
            <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 lg:grid-cols-2 lg:gap-12">
              {/* product image with parallax + floating discount */}
              <motion.div style={{ y: imgY }} className="relative order-1">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 90, damping: 16 }}
                  className="relative mx-auto max-w-[26rem] overflow-hidden rounded-[2.5rem] border-4 border-cream/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
                >
                  <motion.img
                    style={{ scale: imgScale }}
                    src={hero.image}
                    alt={hero.name[lang]}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </motion.div>
                {/* floating % badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: -12 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.3 }}
                  className="absolute -right-3 -top-3 grid h-24 w-24 place-items-center rounded-full bg-finch-magenta text-center shadow-2xl sm:-right-5 sm:-top-5 sm:h-28 sm:w-28"
                >
                  <div>
                    <div className="font-display text-3xl font-bold leading-none text-white sm:text-4xl">-{pct}%</div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-white/80">{t("op.off")}</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* details slide-in */}
              <motion.div style={{ y: textY }} className="order-2 text-start">
                <Reveal from="right">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-finch-coral/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-finch-coral">
                    <Flame className="h-3.5 w-3.5" /> {t("op.heroKicker")}
                  </span>
                </Reveal>
                <Reveal from="right" delay={0.05}>
                  <h2 className="mt-4 font-display font-bold leading-[0.95]" style={{ fontSize: "clamp(2.2rem, 6vw, 3.75rem)" }}>
                    {hero.name[lang]}
                  </h2>
                </Reveal>
                <Reveal from="right" delay={0.1}>
                  <p className="mt-3 max-w-md text-cream/70">{hero.desc[lang]}</p>
                </Reveal>
                <Reveal from="right" delay={0.15}>
                  <div className="mt-6 flex items-end gap-4">
                    <span className="font-display text-5xl font-bold text-finch-yellow">{hero.price}</span>
                    <span className="pb-1 text-sm font-semibold text-cream/40">{t("cur")}</span>
                    <span className="pb-1.5 text-xl text-cream/35 line-through">{hero.oldPrice}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-finch-coral">
                    {t("op.save")} {save} {t("cur")}
                  </p>
                </Reveal>
                <Reveal from="up" delay={0.2}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/product/${hero.id}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-finch-magenta px-8 py-4 font-display text-lg font-bold text-white shadow-[0_15px_40px_-10px_rgba(193,59,203,0.7)] transition-transform hover:scale-105"
                    >
                      {t("op.grab")}
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </Link>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/5 px-4 py-2 text-xs font-semibold text-cream/60 ring-1 ring-cream/10">
                      <Flame className="h-3.5 w-3.5 text-finch-coral" /> {t("op.limited")}
                    </span>
                  </div>
                </Reveal>
              </motion.div>
            </div>

            {/* trust perks strip */}
            <div className="relative mx-auto mt-16 grid max-w-4xl gap-4 px-6 sm:grid-cols-3">
              {perks.map((p, i) => (
                <Reveal key={i} from="up" delay={i * 0.08}>
                  <div className="flex items-center gap-3 rounded-2xl bg-cream/5 px-5 py-4 ring-1 ring-cream/10">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-finch-teal/20 text-finch-teal">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-medium text-cream/80">{p.txt}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* spin CTA banner */}
            <div className="relative mx-auto mt-10 max-w-4xl px-6">
              <Reveal from="up">
                <button
                  onClick={show}
                  className="group flex w-full items-center justify-between gap-4 overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-finch-violet via-finch-magenta to-finch-coral px-6 py-5 text-start transition-transform hover:scale-[1.01] sm:px-8"
                >
                  <span className="font-display text-lg font-bold text-white sm:text-2xl">{t("op.spin")}</span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/25 transition-transform group-hover:rotate-90">
                    <Sparkles className="h-6 w-6 text-white" />
                  </span>
                </button>
              </Reveal>
            </div>
          </section>
        )}

        {/* ── 3D slider: more deals from all categories ── */}
        {sliderItems.length > 0 && (
          <ProductSlider3D items={sliderItems} title={t("op.moreDeals")} kicker={t("op.moreSub")} />
        )}

        {!hero && deals.length === 0 && (
          <div className="grid place-items-center py-32 text-cream/40">{t("g.empty")}</div>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
