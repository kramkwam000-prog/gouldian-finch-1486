import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useLang } from "../lib/i18n";
import { products as defaultProducts } from "../lib/data";

type SliderItem = {
  id: string;
  name: { en: string; ar: string };
  price: number;
  image: string;
  oldPrice?: number;
};

// Cinematic coverflow-style 3D product carousel.
export function ProductSlider3D({
  items: itemsProp,
  title,
  kicker,
}: {
  items?: SliderItem[];
  title?: string;
  kicker?: string;
} = {}) {
  const { t, lang } = useLang();
  const items = (itemsProp ?? defaultProducts.slice(0, 7)) as SliderItem[];
  const [active, setActive] = useState(0);

  const go = (dir: number) => setActive((a) => (a + dir + items.length) % items.length);

  return (
    <section className="relative overflow-hidden bg-ink py-16 text-cream sm:py-24">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-finch-magenta/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-finch-teal/30 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink">
          {kicker ?? t("matchy.tag")}
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{title ?? t("new.title")}</h2>

        {/* stage */}
        <div className="relative mt-12 flex h-[440px] items-center justify-center" style={{ perspective: 1400 }}>
          {items.map((p, i) => {
            let offset = i - active;
            if (offset > items.length / 2) offset -= items.length;
            if (offset < -items.length / 2) offset += items.length;
            const abs = Math.abs(offset);
            if (abs > 2) return null;
            return (
              <motion.div
                key={p.id}
                animate={{
                  x: `${offset * 56}%`,
                  scale: offset === 0 ? 1 : 0.78 - (abs - 1) * 0.06,
                  rotateY: offset === 0 ? 0 : offset > 0 ? -32 : 32,
                  zIndex: 10 - abs,
                  opacity: abs > 1 ? 0.35 : 1,
                  filter: offset === 0 ? "brightness(1)" : "brightness(0.6)",
                }}
                transition={{ type: "spring", stiffness: 170, damping: 26 }}
                className="absolute h-[400px] w-[280px] cursor-pointer overflow-hidden rounded-[2rem] border-4 border-cream/10 shadow-2xl"
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => (offset === 0 ? null : setActive(i))}
              >
                <img src={p.image} alt={p.name[lang]} className="h-full w-full object-cover" />
                {offset === 0 && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 text-start">
                    <h3 className="font-display text-xl font-bold">{p.name[lang]}</h3>
                    <p className="mt-0.5 font-bold text-finch-yellow">
                      {p.price} {t("cur")}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20" aria-label="prev">
            <ChevronLeft className="h-6 w-6 rtl:rotate-180" />
          </button>
          <AnimatePresence mode="wait">
            <Link key={items[active].id} to={`/product/${items[active].id.replace("p", "")}`}>
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-full bg-finch-magenta px-7 py-3.5 font-bold text-white transition-transform hover:scale-105"
              >
                {t("common.shopNow")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </motion.span>
            </Link>
          </AnimatePresence>
          <button onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20" aria-label="next">
            <ChevronRight className="h-6 w-6 rtl:rotate-180" />
          </button>
        </div>

        {/* dots */}
        <div className="mt-6 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-finch-yellow" : "w-2 bg-cream/30"}`}
              aria-label={`slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
