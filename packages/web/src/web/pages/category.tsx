import { useEffect, useMemo, useState } from "react";
import { useParams } from "wouter";
import { motion } from "motion/react";
import { useLang } from "../lib/i18n";
import { api, type ApiProduct } from "../lib/api";
import { categories } from "../lib/data";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { ProductCard } from "../components/product-card";
import { Sparkle, Burst } from "../components/brand";

export default function CategoryPage() {
  const { key } = useParams();
  const { t, lang } = useLang();
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("new");
  const [group, setGroup] = useState<string>("all"); // sub_group: summer/winter/all
  const [sub, setSub] = useState<string>("all"); // subcategory item key

  const cat = categories.find((c) => c.key === key);
  const hasGroups = !!cat && cat.groups.length > 1;

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setGroup("all");
    setSub("all");
    window.scrollTo(0, 0);
    api
      .products(key ? { category: key } : {})
      .then(({ products }) => alive && setProducts(products))
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [key]);

  // active group object (for sub-chips)
  const activeGroup = useMemo(() => {
    if (!cat) return null;
    if (group === "all") return null;
    return cat.groups.find((g) => g.key === group) || null;
  }, [cat, group]);

  // subcategory chips: union of current group's items (or all groups when "all")
  const subChips = useMemo(() => {
    if (!cat) return [];
    const groups = activeGroup ? [activeGroup] : cat.groups;
    const seen = new Set<string>();
    const out: { key: string; label: { en: string; ar: string } }[] = [];
    for (const g of groups)
      for (const it of g.items)
        if (!seen.has(it.key)) {
          seen.add(it.key);
          out.push(it);
        }
    return out;
  }, [cat, activeGroup]);

  const filtered = useMemo(() => {
    let arr = [...products];
    if (group !== "all") arr = arr.filter((p) => p.subGroup === group);
    if (sub !== "all") arr = arr.filter((p) => p.subcategory === sub);
    if (sort === "priceLow") arr.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") arr.sort((a, b) => b.price - a.price);
    return arr;
  }, [products, sort, group, sub]);

  const title = cat ? cat.label[lang] : t("cat.all");
  const accent = cat?.color || "var(--color-finch-magenta)";
  const accent2 = cat?.color2 || "var(--color-finch-coral)";

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="pt-24 sm:pt-28">
        {/* distinct gradient hero per category */}
        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(120deg, ${accent}, ${accent2})`, opacity: 0.14 }}
          />
          <div
            className="absolute -right-16 -top-10 h-64 w-64 rounded-full blur-3xl"
            style={{ background: accent, opacity: 0.25 }}
          />
          <Sparkle className="absolute left-[8%] top-10 hidden h-7 w-7 wiggle sm:block" color={accent2 as string} />
          <Burst className="absolute right-[12%] bottom-6 hidden h-9 w-9 spin-slow sm:block" color={accent as string} />
          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white"
              style={{ background: accent }}
            >
              {cat ? cat.desc[lang] : t("cat.all")}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-3 font-display text-5xl font-bold leading-none text-ink sm:text-7xl"
            >
              {title}
            </motion.h1>
          </div>
        </div>

        {/* sub-group tabs (only when category has >1 group, e.g. Women Summer/Winter) */}
        {hasGroups && (
          <div className="sticky top-[68px] z-30 border-b border-ink/10 bg-cream/90 backdrop-blur sm:top-[76px]">
            <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
              {[{ key: "all", label: { en: "All", ar: "الكل" } }, ...cat!.groups].map((g) => {
                const on = group === g.key;
                return (
                  <button
                    key={g.key}
                    onClick={() => {
                      setGroup(g.key);
                      setSub("all");
                    }}
                    className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                      on ? "text-white" : "border-2 border-ink/15 text-ink/70 hover:border-ink"
                    }`}
                    style={on ? { background: accent } : undefined}
                  >
                    {g.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6">
          {/* subcategory chips */}
          {subChips.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                onClick={() => setSub("all")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  sub === "all" ? "bg-ink text-cream" : "border-2 border-ink/15 text-ink/70 hover:border-ink"
                }`}
              >
                {lang === "en" ? "All" : "الكل"}
              </button>
              {subChips.map((it) => {
                const on = sub === it.key;
                return (
                  <button
                    key={it.key}
                    onClick={() => setSub(it.key)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      on ? "bg-ink text-cream" : "border-2 border-ink/15 text-ink/70 hover:border-ink"
                    }`}
                  >
                    {it.label[lang]}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-4">
            <p className="text-sm font-semibold text-ink/60">
              {filtered.length} {t("cat.count")}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-ink/50">{t("cat.sortBy")}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink outline-none"
              >
                <option value="new">{t("cat.sort.new")}</option>
                <option value="priceLow">{t("cat.sort.priceLow")}</option>
                <option value="priceHigh">{t("cat.sort.priceHigh")}</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-[1.75rem] bg-ink/5" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="grid place-items-center py-24 text-ink/40">{t("g.empty")}</div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
