import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import { motion } from "motion/react";
import { Heart, Minus, Plus, ShoppingBag, Check, ChevronLeft } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useWishlist } from "../lib/wishlist";
import { api, type ApiProduct } from "../lib/api";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { ProductCard } from "../components/product-card";

export default function ProductPage() {
  const { idOrSlug } = useParams();
  const [, nav] = useLocation();
  const { t, lang } = useLang();
  const { add } = useCart();
  const { has, toggle } = useWishlist();

  const [product, setProduct] = useState<ApiProduct | null>(null);
  const [related, setRelated] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [size, setSize] = useState<string | null>(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setProduct(null);
    window.scrollTo(0, 0);
    api
      .product(idOrSlug!)
      .then(async ({ product }) => {
        if (!alive) return;
        setProduct(product);
        setSize(null);
        setColorIdx(0);
        setQty(1);
        setActiveImg(product.image);
        const { products } = await api.products({ category: product.category });
        if (alive) setRelated(products.filter((p) => p.id !== product.id).slice(0, 4));
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [idOrSlug]);

  // current price = size override or base
  const price = useMemo(() => {
    if (!product) return 0;
    if (size) {
      const s = product.sizes.find((x) => x.label === size);
      if (s && s.price != null) return s.price;
    }
    return product.price;
  }, [product, size]);

  // gallery: color image first, then product gallery
  const gallery = useMemo(() => {
    if (!product) return [];
    const colorImg = product.colors[colorIdx]?.image;
    const imgs = [...product.images];
    if (colorImg && !imgs.includes(colorImg)) imgs.unshift(colorImg);
    return imgs;
  }, [product, colorIdx]);

  const pickColor = (i: number) => {
    setColorIdx(i);
    if (product?.colors[i]) setActiveImg(product.colors[i].image);
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <div className="grid min-h-[60vh] place-items-center pt-32 text-ink/50">{t("g.loading")}</div>
        <Footer />
      </div>
    );
  }

  const liked = has(product.id);
  const mainImg = activeImg || product.image;

  const onAdd = (buyNow = false) => {
    if (product.sizes.length > 0 && !size) {
      setSizeError(true);
      return;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.colors[colorIdx]?.image || product.image,
      size,
      color: product.colors[colorIdx]?.name.en || null,
      qty,
      price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    if (buyNow) nav("/cart");
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6">
        {/* breadcrumb */}
        <Link
          to={`/category/${product.category}`}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 hover:text-ink"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" /> {t("g.back")}
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* gallery */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            <div className="flex gap-3 sm:flex-col">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(img)}
                  className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    mainImg === img ? "border-finch-magenta" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <motion.div
              key={mainImg}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative flex-1 overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_60px_-30px_rgba(14,21,48,0.5)]"
            >
              <img src={mainImg} alt={product.name[lang]} className="aspect-[3/4] w-full object-cover" />
              {product.badge && (
                <span
                  className="absolute start-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-lg"
                  style={{ background: product.color || "#C13BCB" }}
                >
                  {product.badge[lang]}
                </span>
              )}
            </motion.div>
          </div>

          {/* details */}
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-finch-magenta">
              {t(`nav.${product.category}`)}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
              {product.name[lang]}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-ink">
                {price} <span className="text-lg">{t("cur")}</span>
              </span>
              {product.oldPrice && (
                <span className="text-lg text-ink/40 line-through">
                  {product.oldPrice} {t("cur")}
                </span>
              )}
              {product.oldPrice && (
                <span className="rounded-full bg-finch-lime/20 px-2.5 py-1 text-xs font-bold text-finch-lime">
                  {t("pd.save")} {Math.round((1 - product.price / product.oldPrice) * 100)}%
                </span>
              )}
            </div>

            {product.desc?.[lang] && (
              <p className="mt-5 max-w-md leading-relaxed text-ink/70">{product.desc[lang]}</p>
            )}

            {/* colors */}
            {product.colors.length > 0 && (
              <div className="mt-7">
                <p className="mb-2.5 text-sm font-bold text-ink">
                  {t("pd.color")}: <span className="font-medium text-ink/60">{product.colors[colorIdx].name[lang]}</span>
                </p>
                <div className="flex gap-2.5">
                  {product.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => pickColor(i)}
                      className={`grid h-10 w-10 place-items-center rounded-full ring-2 ring-offset-2 transition ${
                        colorIdx === i ? "ring-ink" : "ring-transparent"
                      }`}
                      style={{ background: c.hex }}
                      aria-label={c.name[lang]}
                    >
                      {colorIdx === i && <Check className="h-4 w-4 text-white drop-shadow" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* sizes */}
            {product.sizes.length > 0 && (
              <div className="mt-6">
                <p className="mb-2.5 text-sm font-bold text-ink">{t("pd.size")}</p>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => {
                        setSize(s.label);
                        setSizeError(false);
                      }}
                      className={`min-w-[3.5rem] rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition ${
                        size === s.label
                          ? "border-ink bg-ink text-cream"
                          : "border-ink/15 text-ink hover:border-ink"
                      }`}
                    >
                      {s.label}
                      {s.price != null && (
                        <span className="ms-1 text-[10px] font-medium opacity-70">+{s.price - product.price}</span>
                      )}
                    </button>
                  ))}
                </div>
                {sizeError && <p className="mt-2 text-sm font-semibold text-finch-red">{t("pd.pickSize")}</p>}
              </div>
            )}

            {/* qty + add */}
            <div className="mt-7 flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border-2 border-ink/15 p-1">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5" aria-label="minus">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-bold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5" aria-label="plus">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => onAdd(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-cream transition-colors hover:bg-finch-magenta"
              >
                {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                {added ? t("pd.added") : t("pd.add")}
              </button>
              <button
                onClick={() =>
                  toggle(product.id, {
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    oldPrice: product.oldPrice,
                    category: product.category,
                    color: product.color,
                  })
                }
                className={`grid h-[52px] w-[52px] place-items-center rounded-full border-2 transition ${
                  liked ? "border-finch-red bg-finch-red/10" : "border-ink/15 hover:border-ink"
                }`}
                aria-label="wishlist"
              >
                <Heart className={`h-5 w-5 ${liked ? "fill-finch-red text-finch-red" : "text-ink"}`} />
              </button>
            </div>

            <button
              onClick={() => onAdd(true)}
              className="mt-3 w-full rounded-full border-2 border-ink py-3.5 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              {t("pd.buy")}
            </button>
          </div>
        </div>

        {/* related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-6 font-display text-3xl font-bold text-ink">{t("pd.related")}</h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
