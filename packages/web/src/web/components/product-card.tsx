import { useRef } from "react";
import { Link } from "wouter";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Heart, Plus } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useWishlist } from "../lib/wishlist";
import { useCart } from "../lib/cart";

// Normalized product shape accepted from both static data and API.
export type CardProduct = {
  id: number | string;
  slug?: string;
  name: { en: string; ar: string };
  price: number;
  oldPrice?: number | null;
  image: string;
  category: string;
  badge?: { en: string; ar: string } | null;
  color?: string | null;
};

export function ProductCard({ product, index = 0 }: { product: CardProduct; index?: number }) {
  const { lang, t } = useLang();
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const ref = useRef<HTMLDivElement>(null);

  const pid = typeof product.id === "string" ? parseInt(product.id.replace(/\D/g, ""), 10) : product.id;
  const liked = has(pid);
  const href = `/product/${product.slug || pid}`;
  const accent = product.color || "var(--color-finch-magenta)";

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    add({
      productId: pid,
      slug: product.slug,
      name: product.name,
      image: product.image,
      size: null,
      color: null,
      qty: 1,
      price: product.price,
    });
  };

  const onLike = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(pid, {
      productId: pid,
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      oldPrice: product.oldPrice ?? null,
      category: product.category,
      color: product.color ?? null,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative"
    >
      <Link to={href}>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_-20px_rgba(14,21,48,0.4)]">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={product.image}
              alt={product.name[lang]}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div
              className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-20"
              style={{ background: accent }}
            />
            {product.badge && (
              <span
                className="absolute start-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-lg"
                style={{ background: accent }}
              >
                {product.badge[lang]}
              </span>
            )}
            <button
              onClick={onLike}
              className="absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur transition-transform hover:scale-110"
              aria-label="wishlist"
            >
              <Heart className={`h-[18px] w-[18px] transition-colors ${liked ? "fill-finch-red text-finch-red" : "text-ink"}`} />
            </button>

            <div className="absolute inset-x-3 bottom-3 translate-y-16 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
              <button
                onClick={quickAdd}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-cream transition-colors hover:bg-finch-magenta"
              >
                <Plus className="h-4 w-4" /> {t("new.add")}
              </button>
            </div>
          </div>
        </div>

        <div className="px-1 pt-3">
          <h3 className="font-display text-base font-semibold text-ink">{product.name[lang]}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm font-bold text-ink">
              {product.price} {t("cur")}
            </span>
            {product.oldPrice && <span className="text-xs text-ink/40 line-through">{product.oldPrice}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
