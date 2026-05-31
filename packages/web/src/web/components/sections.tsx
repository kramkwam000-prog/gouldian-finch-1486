import { useRef } from "react";
import { motion } from "motion/react";
import { Link } from "wouter";
import {
  Truck,
  ShieldCheck,
  Sparkles,
  Headphones,
  ArrowRight,
  Star,
  Gift,
  Tag,
  Instagram,
  Quote,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { categories, products, testimonials, instagramFeed } from "../lib/data";
import { ProductCard } from "./product-card";
import {
  Sparkle,
  Squiggle,
  Burst,
  Arc,
  Target,
  Zigzag,
} from "./brand";

/* ============================================================
   1. Category circles — small round avatars (like reference)
   ============================================================ */
export function CategoryCircles() {
  const { t, lang } = useLang();
  // each category gets a distinct shape + ring treatment
  const shapes = ["cat-tile-circle", "cat-tile-oval", "cat-tile-squircle", "cat-tile-hex"];
  const sliderRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });

  const scrollBy = (dir: number) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.7), behavior: "smooth" });
  };

  // pointer drag-to-scroll
  const onDown = (e: React.PointerEvent) => {
    const el = sliderRef.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, scroll: el.scrollLeft, moved: false };
    el.classList.add("dragging");
  };
  const onMove = (e: React.PointerEvent) => {
    const el = sliderRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const onUp = () => {
    const el = sliderRef.current;
    if (el) el.classList.remove("dragging");
    drag.current.down = false;
  };

  return (
    <section
      id="categories"
      className="section-anchor relative overflow-hidden bg-cream py-16 sm:py-24"
    >
      <Squiggle className="absolute left-[8%] top-10 hidden h-5 w-24 sm:block" color="#19C5C5" />
      <Burst className="absolute right-[10%] top-12 hidden h-8 w-8 wiggle sm:block" color="#FFC53D" />
      <div className="dotgrid pointer-events-none absolute inset-0 text-ink/[0.04]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHead kicker={t("cat.sub")} title={t("cat.title")} align="start" />
          <div className="hidden shrink-0 items-center gap-2 pb-4 sm:flex">
            <button aria-label="prev" className="cat-arrow" onClick={() => scrollBy(-1)}>
              <ArrowRight className="h-5 w-5 rotate-180 rtl:rotate-0" />
            </button>
            <button aria-label="next" className="cat-arrow" onClick={() => scrollBy(1)}>
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* touch-drag horizontal slider */}
        <div
          ref={sliderRef}
          className="cat-slider"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        >
          {categories.map((c, i) => {
            const shape = shapes[i % shapes.length];
            return (
              <div key={c.key} className="cat-slide">
                <Link
                  to={`/category/${c.key}`}
                  onClick={(e) => { if (drag.current.moved) e.preventDefault(); }}
                  className="group flex select-none flex-col items-center gap-3.5"
                  draggable={false}
                >
                  <div className="relative" style={{ width: "clamp(8.5rem, 60vw, 12rem)", height: "clamp(8.5rem, 60vw, 12rem)" }}>
                    <div
                      className={`absolute -inset-2.5 border-[3px] border-dashed opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:[animation:spin-slow_9s_linear_infinite] ${shape}`}
                      style={{ borderColor: c.color }}
                    />
                    <div
                      className={`absolute -inset-1 -z-10 opacity-50 blur-xl transition-opacity group-hover:opacity-90 ${shape}`}
                      style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color2})` }}
                    />
                    <div
                      className={`relative grid h-full w-full place-items-center overflow-hidden transition-transform group-hover:-translate-y-1.5 group-hover:scale-[1.04] ${shape}`}
                      style={{ boxShadow: `0 0 0 4px ${c.color}, 0 18px 36px -14px ${c.color}` }}
                    >
                      <img
                        src={c.image}
                        alt={c.label[lang]}
                        draggable={false}
                        className="h-full w-full select-none object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-finch-magenta sm:text-xl">
                      {c.label[lang]}
                    </h3>
                    <p className="text-xs font-medium text-ink/50">{c.desc[lang]}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
        <p className="mt-1 text-center text-xs font-medium text-ink/40 sm:hidden">
          {lang === "en" ? "← swipe to explore →" : "← اسحب للاستكشاف →"}
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   2. Promo trio — Spin / Offer / Shipping (one row)
   ============================================================ */
export function PromoTrio() {
  const { t } = useLang();
  const cards = [
    {
      tag: "promo.spin.tag",
      title: "promo.spin.title",
      btn: "promo.spin.btn",
      to: "#wheel",
      shapeClass: "promo-shape-1",
      icon: Gift,
      deco: <Target className="absolute -right-6 -bottom-6 h-32 w-32 opacity-20 spin-slow" color="#fff" />,
    },
    {
      tag: "promo.offer.tag",
      title: "promo.offer.title",
      btn: "promo.offer.btn",
      to: "/offers",
      shapeClass: "promo-shape-2",
      icon: Tag,
      deco: <Burst className="absolute -right-4 -top-4 h-24 w-24 opacity-25 spin-slow" color="#fff" />,
    },
    {
      tag: "promo.ship.tag",
      title: "promo.ship.title",
      btn: "promo.ship.btn",
      to: "/new",
      shapeClass: "promo-shape-3",
      icon: Truck,
      deco: <Zigzag className="absolute inset-x-4 bottom-5 h-5 opacity-30" color="#fff" />,
    },
  ];
  return (
    <section className="relative bg-cream pb-6 pt-10 sm:pt-14">
      <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <motion.a
            key={c.tag}
            href={c.to}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`lift group promo-shape ${c.shapeClass} p-7`}
          >
            <span className="promo-deco" />
            {c.deco}
            <div className="relative">
              <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-2xl bg-white/25 backdrop-blur">
                <c.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-90">
                {t(c.tag)}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight">
                {t(c.title)}
              </h3>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold">
                {t(c.btn)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   3. Perks ribbon — single fluid row on ALL screens.
   Blobs sit side-by-side, finch large & centered. Everything
   scales with clamp() so it fits a 360px phone up to 4K with
   the same composition — no stacking, no horizontal scroll.
   ============================================================ */
export function PerksRibbon() {
  const { t } = useLang();
  const left = [
    { icon: Truck, title: "perks.fast", sub: "perks.fastSub", shapeClass: "perk-shape-hex" },
    { icon: ShieldCheck, title: "perks.secure", sub: "perks.secureSub", shapeClass: "perk-shape-diamond" },
  ];
  const right = [
    { icon: Sparkles, title: "perks.quality", sub: "perks.qualitySub", shapeClass: "perk-shape-squircle" },
    { icon: Headphones, title: "perks.support", sub: "perks.supportSub", shapeClass: "perk-shape-blob" },
  ];

  const Blob = ({
    item,
    delay,
  }: {
    item: { icon: typeof Truck; title: string; sub: string; shapeClass: string };
    delay: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 220, damping: 18, delay }}
      className="group relative flex flex-1 flex-col items-center justify-center text-center text-ink"
      style={{
        padding: "clamp(0.5rem, 2.4vw, 1.2rem) clamp(0.3rem, 1.6vw, 1rem)",
        gap: "clamp(0.4rem, 1.4vw, 0.85rem)",
        minWidth: 0,
      }}
    >
      <div
        className={`perk-shape ${item.shapeClass} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
        style={{ width: "clamp(2.8rem, 12vw, 4rem)", height: "clamp(2.8rem, 12vw, 4rem)" }}
      >
        <item.icon style={{ width: "clamp(1.1rem, 4.4vw, 1.7rem)", height: "clamp(1.1rem, 4.4vw, 1.7rem)" }} />
      </div>
      <div className="leading-tight">
        <p
          className="font-display font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.6rem, 2.3vw, 0.95rem)" }}
        >
          {t(item.title)}
        </p>
        <p className="text-ink/55" style={{ fontSize: "clamp(0.5rem, 1.8vw, 0.78rem)" }}>
          {t(item.sub)}
        </p>
      </div>
    </motion.div>
  );

  return (
    <section className="relative overflow-hidden px-3 py-12 sm:px-6 sm:py-16">
      <Squiggle className="absolute left-[6%] top-8 hidden h-5 w-20 sm:block" color="#19C5C5" />
      <Burst className="absolute right-[7%] top-10 hidden h-8 w-8 wiggle sm:block" color="#FFC53D" />
      <div className="mx-auto max-w-7xl">
        <div className="flex items-stretch" style={{ gap: "clamp(0.3rem, 1.2vw, 1rem)" }}>
          {/* left blob cluster */}
          <Blob item={left[0]} delay={0} />
          <Blob item={left[1]} delay={0.08} />

          {/* center finch in spinning dotted ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.16 }}
            className="relative grid shrink-0 place-items-center self-center"
            style={{ width: "clamp(4.5rem, 20vw, 9rem)", height: "clamp(4.5rem, 20vw, 9rem)" }}
          >
            <div className="absolute inset-0 rounded-full bg-finch-yellow/15 blur-xl" />
            <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-finch-yellow/70 [animation:spin-slow_14s_linear_infinite]" />
            <div className="absolute inset-[10%] rounded-full bg-ink/95 shadow-inner" />
            <img
              src="/assets/images/finch-bird.png"
              alt="Gouldian Finch"
              className="relative float-y object-contain drop-shadow"
              style={{
                width: "clamp(2.8rem, 13vw, 6rem)",
                height: "clamp(2.8rem, 13vw, 6rem)",
              }}
            />
          </motion.div>

          {/* right blob cluster */}
          <Blob item={right[0]} delay={0.24} />
          <Blob item={right[1]} delay={0.32} />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   4. New arrivals
   ============================================================ */
export function NewArrivals() {
  const { t, lang } = useLang();
  const list = products.slice(0, 8);
  // duplicate the list so the -50% translate loops seamlessly
  const track = [...list, ...list];
  return (
    <section
      id="new"
      className="section-anchor relative overflow-hidden bg-cream py-16 sm:py-24"
    >
      <Sparkle className="absolute left-[6%] top-24 h-7 w-7 opacity-40 wiggle" color="#C13BCB" />
      <Squiggle className="absolute right-[8%] top-28 hidden h-5 w-24 sm:block" color="#FF6A4D" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4">
          <SectionHead kicker={t("hero.badge")} title={t("new.title")} align="start" />
          <Link
            to="/new"
            className="hidden shrink-0 items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-cream sm:flex"
          >
            {t("new.all")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {/* continuous auto-scrolling marquee — pauses on hover */}
      <div className="auto-scroll-wrap group relative w-full overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-24" />
        <div className="auto-track gap-4 px-3 sm:gap-6 sm:px-6">
          {track.map((p, i) => (
            <Link
              key={`${p.id}-${i}`}
              to={`/product/${p.id.replace("p", "")}`}
              className="lift group/card relative block w-[42vw] max-w-[260px] shrink-0 overflow-hidden rounded-[1.5rem] bg-white shadow-[0_14px_30px_-16px_rgba(14,21,48,0.3)] sm:w-[260px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                />
                {p.badge && (
                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
                    style={{ background: p.color }}
                  >
                    {p.badge[lang]}
                  </span>
                )}
              </div>
              <div className="p-4 text-start">
                <h3 className="truncate font-display text-base font-bold text-ink">{p.name[lang]}</h3>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-bold text-finch-magenta">{p.price} {t("cur")}</span>
                  {p.oldPrice && <span className="text-xs text-ink/40 line-through">{p.oldPrice}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   5. Offers banner
   ============================================================ */
export function OffersBanner() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-finch-red py-20 text-cream sm:py-24">
      <div className="pointer-events-none absolute -right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-finch-yellow/30 blur-[80px]" />
      <Burst className="absolute right-[16%] top-12 h-12 w-12 spin-slow" color="#FFC53D" />
      <Sparkle className="absolute left-[14%] bottom-16 h-7 w-7 wiggle" color="#FBF7F0" />
      <Target className="absolute left-[6%] top-1/3 hidden h-20 w-20 opacity-30 sm:block" color="#FBF7F0" />

      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="sticker rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink"
        >
          {t("offers.tag")}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 font-display text-6xl font-bold leading-[0.9] sm:text-8xl"
        >
          {t("offers.title")}
        </motion.h2>
        <p className="mt-4 max-w-md text-cream/80">{t("offers.sub")}</p>
        <Link
          to="/offers"
          className="lift mt-8 rounded-full bg-cream px-8 py-4 font-display text-lg font-bold text-ink"
        >
          {t("offers.btn")}
        </Link>
      </div>
    </section>
  );
}

/* ============================================================
   6. Matchy Matchy block
   ============================================================ */
export function MatchyBlock() {
  const { t, lang } = useLang();
  return (
    <section className="relative overflow-hidden bg-finch-yellow/15 py-16 sm:py-24">
      <div className="dotgrid pointer-events-none absolute inset-0 text-finch-yellow/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <div className="order-1">
          <span className="sticker inline-flex items-center gap-1.5 rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink">
            <Sparkles className="h-3.5 w-3.5" /> {t("matchy.tag")}
          </span>
          <h2 className="mt-5 font-display text-5xl font-bold leading-[0.95] text-ink sm:text-6xl">
            {t("matchy.title")}
          </h2>
          <p className="mt-4 max-w-md text-ink/70">{t("matchy.sub")}</p>
          <Link
            to="/category/women"
            className="lift mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-cream"
          >
            {t("matchy.btn")} <ArrowRight className="h-5 w-5 rtl:rotate-180" />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative order-2 grid grid-cols-2 gap-4"
        >
          <Arc className="absolute -left-6 -top-6 h-12 w-28 opacity-60" color="#FF3B6B" />
          <img
            src="/assets/products/women-2.jpg"
            alt=""
            className="aspect-[3/4] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <img
            src="/assets/products/girls-2.jpg"
            alt=""
            className="mt-8 aspect-[3/4] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <Burst className="absolute -right-3 bottom-10 h-10 w-10 wiggle" color="#19C5C5" />
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   7. Beach split block
   ============================================================ */
export function BeachBlock() {
  const { t, lang } = useLang();
  return (
    <section className="relative overflow-hidden bg-finch-teal/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative order-2 grid grid-cols-2 gap-4 lg:order-1"
        >
          <img
            src="/assets/products/beach-1.jpg"
            alt=""
            className="aspect-[3/4] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <img
            src="/assets/products/beach-2.jpg"
            alt=""
            className="mt-8 aspect-[3/4] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <Sparkle className="absolute -right-2 top-1/3 h-7 w-7 wiggle" color="#FFC53D" />
        </motion.div>
        <div className="order-1 lg:order-2">
          <span className="sticker inline-block rounded-full bg-finch-teal px-4 py-1.5 text-xs font-bold text-white">
            {lang === "en" ? "Sun & Sea" : "شمس وبحر"}
          </span>
          <h2 className="mt-5 font-display text-5xl font-bold leading-[0.95] text-ink sm:text-6xl">
            {t("nav.beach")}
          </h2>
          <p className="mt-4 max-w-md text-ink/70">
            {lang === "en"
              ? "Breezy kaftans, matching sets and resort vibes for Women, Men and Kids — built for golden days by the water."
              : "قفاطين خفيفة وأطقم متناسقة وأجواء المنتجعات للنساء والرجال والأطفال — لأيامك الذهبية على البحر."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Women", "Men", "Kids", "Matching Sets"].map((tag, i) => (
              <span
                key={tag}
                className="rounded-full border-2 px-4 py-1.5 text-sm font-semibold text-ink"
                style={{ borderColor: ["#19C5C5", "#3B6BFF", "#FFC53D", "#FF6A4D"][i] }}
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to="/category/beach"
            className="lift mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-cream"
          >
            {t("common.discover")} <ArrowRight className="h-5 w-5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   8. Customer love — testimonials
   ============================================================ */
export function CustomerLove() {
  const { t, lang } = useLang();
  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <Zigzag className="absolute left-1/2 top-12 hidden h-5 w-40 -translate-x-1/2 sm:block" color="#5FD068" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead kicker={t("love.tag")} title={t("love.title")} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((tm, i) => (
            <motion.div
              key={tm.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="lift relative rounded-[1.75rem] border-2 border-ink bg-white p-7"
              style={{ boxShadow: `6px 6px 0 ${tm.color}` }}
            >
              <Quote
                className="absolute right-6 top-6 h-10 w-10 opacity-15"
                style={{ color: tm.color }}
                fill="currentColor"
              />
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: tm.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-finch-yellow text-finch-yellow" />
                ))}
              </div>
              <p className="text-ink/80">"{tm.text[lang]}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-full font-display font-bold text-white"
                  style={{ background: tm.color }}
                >
                  {tm.name[0]}
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink">{tm.name}</p>
                  <p className="text-xs text-ink/50">{tm.city[lang]}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   9. Instagram feed
   ============================================================ */
export function InstagramFeed() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-cream sm:py-24">
      <div className="gridlines pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col items-center text-center">
          <Instagram className="h-8 w-8 text-finch-magenta" />
          <p className="mt-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-finch-yellow">
            {t("ig.tag")}
          </p>
          <h2 className="mt-1 font-display text-4xl font-bold sm:text-5xl">
            {t("ig.title")}
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {instagramFeed.map((src, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors group-hover:bg-ink/40">
                <Instagram className="h-7 w-7 scale-0 text-white transition-transform group-hover:scale-100" />
              </div>
            </motion.a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="lift inline-flex items-center gap-2 rounded-full bg-finch-magenta px-7 py-3.5 font-bold text-white"
          >
            <Instagram className="h-5 w-5" /> {t("ig.btn")}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   10. Join the club — newsletter
   ============================================================ */
export function JoinClub() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-20">
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="conic-ring relative overflow-hidden rounded-[2.5rem] p-[3px]">
          <div className="relative overflow-hidden rounded-[2.4rem] bg-ink px-6 py-14 text-center text-cream sm:px-12">
            <Burst className="absolute left-8 top-8 h-10 w-10 spin-slow opacity-70" color="#FFC53D" />
            <Sparkle className="absolute right-10 bottom-10 h-7 w-7 wiggle" color="#19C5C5" />
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {t("club.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-cream/70">{t("club.sub")}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                placeholder={t("club.ph")}
                className="h-12 flex-1 rounded-full border-0 bg-white/10 px-5 text-cream placeholder:text-cream/40 outline-none focus:bg-white/15"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-full bg-finch-yellow px-7 font-display font-bold text-ink transition-transform hover:scale-105"
              >
                {t("club.btn")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Shared section head
   ============================================================ */
function SectionHead({
  kicker,
  title,
  align = "center",
}: {
  kicker: string;
  title: string;
  align?: "center" | "start";
}) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : "text-start"}`}>
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-sm font-bold uppercase tracking-[0.2em] text-finch-magenta"
      >
        {kicker}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`mt-2 font-display text-5xl font-bold text-ink sm:text-6xl ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        {title}
      </motion.h2>
    </div>
  );
}
