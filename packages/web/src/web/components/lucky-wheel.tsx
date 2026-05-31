import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Sparkles, Lock } from "lucide-react";
import { useLang } from "../lib/i18n";
import { wheelPrizes } from "../lib/data";
import { Sparkle } from "./brand";

const SEG = wheelPrizes.length;
const ARC = 360 / SEG;

export function LuckyWheel() {
  const { t, lang } = useLang();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const audioRef = useRef(false);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWon(null);
    const winningIndex = Math.floor(Math.random() * SEG);
    const turns = 5 + Math.floor(Math.random() * 3);
    // pointer is at top (0deg). center segment under pointer.
    const target =
      360 * turns - (winningIndex * ARC + ARC / 2);
    const next = rotation - (rotation % 360) + target;
    setRotation(next);

    setTimeout(() => {
      setSpinning(false);
      setWon(winningIndex);
      if (!audioRef.current) audioRef.current = true;
      confetti({
        particleColors: undefined,
        particleCount: 140,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#FF3B6B", "#FFC53D", "#5FD068", "#19C5C5", "#3B6BFF", "#8B5CF6"],
      });
    }, 4200);
  };

  return (
    <section id="wheel" className="section-anchor relative overflow-hidden bg-ink py-20 text-cream sm:py-28">
      {/* glow blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-finch-violet/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-finch-teal/30 blur-[100px]" />
      <Sparkle className="absolute left-[12%] top-16 h-6 w-6 opacity-40" color="#FFC53D" />
      <Sparkle className="absolute right-[14%] top-32 h-4 w-4 opacity-40" color="#FF3B6B" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        {/* copy */}
        <div className="text-center md:text-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink">
            <Sparkles className="h-4 w-4" /> {t("wheel.tag")}
          </span>
          <h2 className="mt-5 font-display text-5xl font-bold leading-[0.95] sm:text-6xl">
            {t("wheel.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/70 md:mx-0">
            {t("wheel.sub")}
          </p>

          {won !== null ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-7 inline-block rounded-3xl bg-ink-2 p-6 ring-1 ring-cream/10"
            >
              <p className="text-sm text-cream/60">{t("wheel.won")}</p>
              <p
                className="my-1 font-display text-4xl font-bold"
                style={{ color: wheelPrizes[won].color }}
              >
                {wheelPrizes[won].label[lang]}
              </p>
              <Link
                to="/register"
                className="mt-2 flex items-center gap-2 rounded-full bg-finch-magenta px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                <Lock className="h-4 w-4" /> {t("wheel.signup")}
              </Link>
            </motion.div>
          ) : (
            <div className="mt-7">
              <button
                onClick={spin}
                disabled={spinning}
                className="rounded-full bg-finch-magenta px-8 py-4 font-display text-lg font-bold text-white shadow-[0_15px_40px_-10px_rgba(193,59,203,0.7)] transition-transform hover:scale-105 disabled:opacity-60"
              >
                {spinning ? "..." : t("wheel.btn")}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-cream/50 md:justify-start">
                <Lock className="h-3 w-3" /> {t("wheel.note")}
              </p>
            </div>
          )}
        </div>

        {/* wheel */}
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          {/* pointer */}
          <div className="absolute left-1/2 top-1 z-20 -translate-x-1/2">
            <div className="h-0 w-0 border-x-[14px] border-t-[26px] border-x-transparent border-t-finch-yellow drop-shadow-lg" />
          </div>

          <motion.svg
            viewBox="0 0 200 200"
            animate={{ rotate: rotation }}
            transition={{ duration: 4.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full drop-shadow-2xl"
          >
            {wheelPrizes.map((p, i) => {
              const a0 = (i * ARC - 90) * (Math.PI / 180);
              const a1 = ((i + 1) * ARC - 90) * (Math.PI / 180);
              const x0 = 100 + 100 * Math.cos(a0);
              const y0 = 100 + 100 * Math.sin(a0);
              const x1 = 100 + 100 * Math.cos(a1);
              const y1 = 100 + 100 * Math.sin(a1);
              const mid = (i * ARC + ARC / 2 - 90) * (Math.PI / 180);
              const tx = 100 + 62 * Math.cos(mid);
              const ty = 100 + 62 * Math.sin(mid);
              return (
                <g key={i}>
                  <path
                    d={`M100,100 L${x0},${y0} A100,100 0 0,1 ${x1},${y1} Z`}
                    fill={p.color}
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill="#fff"
                    fontSize="8"
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${i * ARC + ARC / 2}, ${tx}, ${ty})`}
                  >
                    {p.label.en}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="100" fill="none" stroke="#FBF7F0" strokeWidth="3" />
          </motion.svg>

          {/* hub */}
          <div className="absolute left-1/2 top-1/2 z-10 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream shadow-lg">
            <Sparkles className="h-6 w-6 text-finch-magenta" />
          </div>
        </div>
      </div>
    </section>
  );
}
