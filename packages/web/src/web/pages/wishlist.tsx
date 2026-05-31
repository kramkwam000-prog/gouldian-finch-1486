import { Link } from "wouter";
import { Heart } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useWishlist } from "../lib/wishlist";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { ProductCard } from "../components/product-card";

export default function WishlistPage() {
  const { t } = useLang();
  const { items } = useWishlist();

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6">
        <h1 className="mb-8 flex items-center gap-3 font-display text-4xl font-bold text-ink sm:text-5xl">
          <Heart className="h-9 w-9 fill-finch-red text-finch-red" /> {t("wl.title")}
        </h1>

        {items.length === 0 ? (
          <div className="grid place-items-center rounded-[2rem] bg-white py-20 text-center shadow-sm">
            <Heart className="h-14 w-14 text-ink/15" />
            <p className="mt-4 font-display text-2xl font-bold text-ink">{t("wl.empty")}</p>
            <p className="mt-1 text-ink/50">{t("wl.emptySub")}</p>
            <Link to="/category/women" className="mt-6 rounded-full bg-ink px-7 py-3 font-bold text-cream hover:bg-finch-magenta">
              {t("g.continue")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard
                key={p.productId || p.id}
                index={i}
                product={{
                  id: p.productId || p.id,
                  slug: p.slug,
                  name: p.name,
                  price: p.price,
                  oldPrice: p.oldPrice,
                  image: p.image,
                  category: p.category,
                  color: p.color,
                }}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
