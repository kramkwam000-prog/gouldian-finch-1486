import { Link } from "wouter";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { WhatsAppButton } from "../components/whatsapp";
import { useLang } from "../lib/i18n";
import { BirdMark } from "../components/brand";

export default function Placeholder({ title }: { title?: string }) {
  const { lang } = useLang();
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="grid min-h-screen place-items-center px-6 pt-32 text-center">
        <div>
          <BirdMark className="mx-auto h-20 w-20" />
          <h1 className="mt-6 font-display text-5xl font-bold text-ink sm:text-7xl">
            {title || (lang === "en" ? "Coming Soon" : "قريباً")}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-ink/60">
            {lang === "en"
              ? "This section is being crafted. The homepage is ready — explore it first."
              : "هذا القسم قيد التجهيز. الصفحة الرئيسية جاهزة — استكشفها أولاً."}
          </p>
          <Link
            to="/"
            className="mt-8 inline-block rounded-full bg-ink px-8 py-4 font-bold text-cream transition-transform hover:scale-105"
          >
            {lang === "en" ? "Back to Home" : "العودة للرئيسية"}
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
