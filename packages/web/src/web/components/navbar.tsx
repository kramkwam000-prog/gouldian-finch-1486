import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ShoppingBag, User, Menu, X, Globe, Sparkles, ChevronDown } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useWishlist } from "../lib/wishlist";
import { useWheel } from "../lib/wheel";
import { categories } from "../lib/data";
import { Logo } from "./brand";

// flat links (New + Offers) + category links resolved from data for mega-menu
const navLinks = [
  { key: "nav.new", href: "/category/women", cat: null },
  { key: "nav.women", href: "/category/women", cat: "women" },
  { key: "nav.girls", href: "/category/girls", cat: "girls" },
  { key: "nav.men", href: "/category/men", cat: "men" },
  { key: "nav.beach", href: "/category/beach", cat: "beach" },
  { key: "nav.offers", href: "/offers", cat: null },
];

export function Navbar() {
  const { t, lang, toggle } = useLang();
  const { count } = useCart();
  const { ids } = useWishlist();
  const { show } = useWheel();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null); // hovered category key
  const [acc, setAcc] = useState<string | null>(null); // mobile accordion open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(14,21,48,0.25)]"
            : "bg-transparent"
        }`}
      >
        {/* announcement marquee */}
        <div className="overflow-hidden bg-ink py-1.5 text-cream">
          <div className="marquee gap-12 text-xs font-medium tracking-wide">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex shrink-0 gap-12">
                <span className="flex items-center gap-2">
                  ✦ {t("marquee.shipping")}
                </span>
                <span className="flex items-center gap-2">
                  ✦ {t("marquee.spin")}
                </span>
                <span className="flex items-center gap-2">
                  ✦ {t("marquee.new")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="menu"
          >
            <Menu className="h-6 w-6 text-ink" />
          </button>

          <Link to="/" className="shrink-0">
            <Logo size="md" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => {
              const cat = l.cat ? categories.find((c) => c.key === l.cat) : null;
              return (
                <div
                  key={l.key}
                  className="relative"
                  onMouseEnter={() => setMega(cat ? l.cat : null)}
                  onMouseLeave={() => setMega(null)}
                >
                  <Link
                    to={l.href}
                    className={`group relative flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-finch-magenta ${
                      l.key === "nav.offers" ? "text-finch-red" : ""
                    }`}
                  >
                    {t(l.key)}
                    {cat && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                    <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-finch-magenta transition-all duration-300 group-hover:w-full" />
                  </Link>

                  <AnimatePresence>
                    {cat && mega === l.cat && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.16 }}
                        className="mega-menu start-0"
                        style={{ minWidth: cat.groups.length > 1 ? "30rem" : "16rem" }}
                      >
                        <div className={`grid gap-6 ${cat.groups.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                          {cat.groups.map((g) => (
                            <div key={g.key}>
                              <p className="mega-col-title mb-2" style={{ color: cat.color }}>
                                {g.label[lang]}
                              </p>
                              <ul className="space-y-1">
                                {g.items.map((it) => (
                                  <li key={it.key}>
                                    <Link
                                      to={`/category/${cat.key}`}
                                      onClick={() => setMega(null)}
                                      className="block rounded-lg px-2 py-1 text-sm font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-finch-magenta"
                                    >
                                      {it.label[lang]}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={show}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-finch-magenta to-finch-coral px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(193,59,203,0.7)] transition-transform hover:scale-105 md:flex"
              aria-label="spin and win"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t("nav.spin")}
            </button>
            <button
              onClick={toggle}
              className="flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
              aria-label="toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === "en" ? "ع" : "EN"}
            </button>
            <Link to="/wishlist" className="hidden sm:block">
              <IconBtn label="wishlist">
                <span className="relative">
                  <Heart className="h-5 w-5" />
                  {ids.length > 0 && (
                    <span className="absolute -end-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-finch-magenta text-[9px] font-bold text-white">
                      {ids.length}
                    </span>
                  )}
                </span>
              </IconBtn>
            </Link>
            <Link to="/account" className="hidden sm:block">
              <IconBtn label="account">
                <User className="h-5 w-5" />
              </IconBtn>
            </Link>
            <Link to="/cart">
              <IconBtn label="cart">
                <span className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {count > 0 && (
                    <span className="absolute -end-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-finch-red text-[9px] font-bold text-white">
                      {count}
                    </span>
                  )}
                </span>
              </IconBtn>
            </Link>
          </div>
        </nav>
      </motion.header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 start-0 z-[70] w-[80%] max-w-xs bg-cream p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo size="sm" />
                <button onClick={() => setOpen(false)} aria-label="close">
                  <X className="h-6 w-6 text-ink" />
                </button>
              </div>
              <div className="flex flex-col gap-1 overflow-y-auto" style={{ maxHeight: "60vh" }}>
                {navLinks.map((l, i) => {
                  const cat = l.cat ? categories.find((c) => c.key === l.cat) : null;
                  const accOpen = acc === l.key;
                  return (
                    <motion.div
                      key={l.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      <div className="flex items-center">
                        <Link
                          to={l.href}
                          onClick={() => setOpen(false)}
                          className="block flex-1 rounded-2xl px-4 py-3 font-display text-2xl font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                        >
                          {t(l.key)}
                        </Link>
                        {cat && (
                          <button
                            onClick={() => setAcc(accOpen ? null : l.key)}
                            aria-label="expand"
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink"
                          >
                            <ChevronDown className={`h-5 w-5 transition-transform ${accOpen ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>
                      <AnimatePresence>
                        {cat && accOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden ps-4"
                          >
                            {cat.groups.map((g) => (
                              <div key={g.key} className="mb-2">
                                <p className="px-2 py-1 text-xs font-bold uppercase tracking-wide" style={{ color: cat.color }}>
                                  {g.label[lang]}
                                </p>
                                <div className="flex flex-wrap gap-1.5 px-2">
                                  {g.items.map((it) => (
                                    <Link
                                      key={it.key}
                                      to={`/category/${cat.key}`}
                                      onClick={() => setOpen(false)}
                                      className="rounded-full bg-ink/5 px-3 py-1.5 text-sm font-medium text-ink/75"
                                    >
                                      {it.label[lang]}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2 border-t border-ink/10 pt-6">
                <Link to="/account" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-2xl bg-ink/5 px-4 py-3 text-sm font-semibold text-ink">
                  <User className="h-4 w-4" /> {t("nav.account")}
                </Link>
                <Link to="/wishlist" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-2xl bg-ink/5 px-4 py-3 text-sm font-semibold text-ink">
                  <Heart className="h-4 w-4" /> {t("nav.wishlist")}
                </Link>
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  show();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-finch-magenta to-finch-coral px-4 py-3.5 text-sm font-bold text-white"
              >
                <Sparkles className="h-4 w-4" /> {t("nav.spin")}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function IconBtn({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full text-ink transition-all hover:bg-ink hover:text-cream"
    >
      {children}
    </button>
  );
}
