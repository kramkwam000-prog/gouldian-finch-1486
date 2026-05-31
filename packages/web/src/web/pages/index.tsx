import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { Hero } from "../components/hero";
import { ProductSlider3D } from "../components/product-slider-3d";
import {
  CategoryCircles,
  PromoTrio,
  PerksRibbon,
  NewArrivals,
  OffersBanner,
  MatchyBlock,
  BeachBlock,
  CustomerLove,
  InstagramFeed,
  JoinClub,
} from "../components/sections";

export default function Index() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <PromoTrio />
        <CategoryCircles />
        <PerksRibbon />
        <NewArrivals />
        <ProductSlider3D />
        <OffersBanner />
        <MatchyBlock />
        <BeachBlock />
        <CustomerLove />
        <InstagramFeed />
        <JoinClub />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
