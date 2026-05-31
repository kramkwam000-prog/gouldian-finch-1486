import { Link } from "wouter";
import { Instagram, Facebook } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Logo, Sparkle } from "./brand";

export function Footer() {
  const { t, lang } = useLang();

  const cols = [
    {
      title: t("footer.shop"),
      links: [
        { l: t("nav.women"), h: "/category/women" },
        { l: t("nav.girls"), h: "/category/girls" },
        { l: t("nav.men"), h: "/category/men" },
        { l: t("nav.beach"), h: "/category/beach" },
        { l: t("nav.offers"), h: "/offers" },
      ],
    },
    {
      title: t("footer.account"),
      links: [
        { l: t("nav.account"), h: "/account" },
        { l: t("nav.wishlist"), h: "/wishlist" },
        { l: t("nav.cart"), h: "/cart" },
      ],
    },
    {
      title: t("footer.care"),
      links: [
        { l: lang === "en" ? "Contact us" : "اتصل بنا", h: "/contact" },
        { l: lang === "en" ? "Shipping" : "الشحن", h: "/contact" },
        { l: lang === "en" ? "Returns" : "الإرجاع", h: "/contact" },
        { l: lang === "en" ? "FAQ" : "الأسئلة الشائعة", h: "/contact" },
      ],
    },
  ];

  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      {/* color strip */}
      <div className="flex h-2">
        {["#FF3B6B", "#FF6A4D", "#FFC53D", "#5FD068", "#19C5C5", "#3B6BFF", "#8B5CF6", "#C13BCB"].map(
          (c) => (
            <div key={c} className="flex-1" style={{ background: c }} />
          ),
        )}
      </div>

      <Sparkle className="absolute right-[10%] top-16 h-8 w-8 opacity-20" color="#FFC53D" />
      <Sparkle className="absolute left-[8%] top-40 h-5 w-5 opacity-20" color="#19C5C5" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {t("footer.tagline")}
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 transition-colors hover:bg-finch-magenta"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-cream/90">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((lnk) => (
                  <li key={lnk.l + lnk.h}>
                    <Link
                      to={lnk.h}
                      className="text-sm text-cream/60 transition-colors hover:text-finch-yellow"
                    >
                      {lnk.l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Gouldian Finch. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-cream/10 px-2.5 py-1 font-semibold">
              InstaPay
            </span>
            <span className="rounded-md bg-cream/10 px-2.5 py-1 font-semibold">
              valU
            </span>
            <span className="rounded-md bg-cream/10 px-2.5 py-1 font-semibold">
              Cash
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
