import { motion } from "motion/react";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Sparkle } from "./brand";

export function Hero() {
  const { t, lang } = useLang();

  const words = t("hero.title3").split(" ");

  return (
    <section className="grain relative overflow-hidden pt-24 sm:pt-28">
      {/* animated mesh-gradient backdrop in logo colors */}
      <div className="hero-mesh" aria-hidden />
      {/* floating glow orbs */}
      <div className="hero-orb" style={{ left: "-6rem", top: "8rem", width: "22rem", height: "22rem", background: "#C13BCB" }} />
      <div className="hero-orb" style={{ right: "-5rem", top: "3rem", width: "18rem", height: "18rem", background: "#FFC53D", animationDelay: "2s" }} />
      <div className="hero-orb" style={{ bottom: "2rem", left: "32%", width: "16rem", height: "16rem", background: "#19C5C5", animationDelay: "4s" }} />

      <Sparkle className="absolute left-[15%] top-40 h-8 w-8 animate-pulse" color="#FF3B6B" />
      <Sparkle className="absolute right-[28%] top-28 h-5 w-5" color="#5FD068" />
      <Sparkle className="absolute bottom-1/4 right-[12%] h-7 w-7 animate-pulse" color="#3B6BFF" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 pb-12 sm:gap-10 sm:pb-16 lg:grid-cols-[1.1fr_1fr]">
        {/* left copy */}
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-xs font-bold text-ink"
          >
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-finch-yellow text-finch-yellow" />
              ))}
            </span>
            {t("hero.kicker")}
          </motion.span>

          <h1
            className="hero-title-glow mt-5 font-display font-bold leading-[0.85] text-ink sm:mt-6"
            style={{ fontSize: "clamp(3rem, 11vw, 7rem)" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block"
            >
              {t("hero.title1")}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25, type: "spring" }}
              className="rainbow-text block"
            >
              {t("hero.title2")}
            </motion.span>
            <span
              className="mt-2 block font-medium text-ink/80"
              style={{ fontSize: "clamp(1.3rem, 4.5vw, 2.4rem)" }}
            >
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                  className="me-2 inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 max-w-md text-base text-ink/70"
          >
            {t("hero.sub")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/category/women"
              className="group flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-cream transition-transform hover:scale-105"
            >
              {t("hero.cta1")}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/offers"
              className="rounded-full border-2 border-ink px-7 py-4 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              {t("hero.cta2")}
            </Link>
          </motion.div>
        </div>

        {/* right image collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative h-[420px] sm:h-[520px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute end-0 top-0 h-[75%] w-[58%] overflow-hidden rounded-[2rem] border-4 border-ink shadow-2xl"
          >
            <img src="/assets/products/women-1.jpg" alt="" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-0 start-0 h-[58%] w-[50%] overflow-hidden rounded-[2rem] border-4 border-ink shadow-2xl"
          >
            <img src="/assets/products/set-1.jpg" alt="" className="h-full w-full object-cover" />
          </motion.div>
          {/* badge */}
          <motion.div
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 end-2 z-10 grid h-24 w-24 place-items-center rounded-full bg-finch-yellow text-center font-display text-xs font-bold leading-tight text-ink shadow-xl"
          >
            {t("hero.badge")}
          </motion.div>
        </motion.div>
      </div>

      {/* color marquee strip */}
      <div className="overflow-hidden border-y-2 border-ink bg-finch-red py-3">
        <div className="marquee gap-8">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8">
              {["SUMMER", "WINTER", "BEACH", "SETS", "DRESSES", "HOODIES"].map((w) => (
                <span key={w} className="flex items-center gap-8 font-display text-2xl font-bold text-cream">
                  {w}
                  <Sparkle className="h-5 w-5" color="#FFC53D" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
