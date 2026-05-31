import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Sparkles, X, Gift, Copy, Check, Lock, UserPlus } from "lucide-react";
import { useLang } from "../lib/i18n";
import { wheelPrizes } from "../lib/data";
import { useWheel } from "../lib/wheel";
import { useAuth } from "../lib/auth";

const SEG = wheelPrizes.length;
const ARC = 360 / SEG;

export function WheelModal() {
  const { t, lang, dir } = useLang();
  const { open, hide, setCoupon } = useWheel();
  const { user } = useAuth();
  const [, nav] = useLocation();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const lock = useRef(false);
  const prizeRef = useRef<(typeof wheelPrizes)[number] | null>(null);

  // Won while logged out → stash the coupon, close modal and open the
  // dedicated signup page where phone number is required.
  const goRegister = () => {
    if (prizeRef.current?.coupon) {
      // Persist as a pending coupon so it activates right after signup.
      localStorage.setItem("gf_pending_coupon", prizeRef.current.coupon);
      setCoupon(prizeRef.current.coupon);
    }
    hide();
    nav("/register?from=wheel");
  };

  const spin = () => {
    if (spinning || lock.current) return;
    setSpinning(true);
    setWon(null);
    // Bias toward a winning (non "try again") segment for delight.
    const winners = wheelPrizes.map((p, i) => (p.coupon ? i : -1)).filter((i) => i >= 0);
    const winningIndex = winners[Math.floor(Math.random() * winners.length)];
    const turns = 5 + Math.floor(Math.random() * 3);
    const target = 360 * turns - (winningIndex * ARC + ARC / 2);
    const next = rotation - (rotation % 360) + target;
    setRotation(next);

    setTimeout(() => {
      setSpinning(false);
      setWon(winningIndex);
      const prize = wheelPrizes[winningIndex];
      prizeRef.current = prize;
      if (prize.coupon) {
        // Only save the coupon now if already signed in.
        // Otherwise it's claimed after the signup gate.
        if (user) setCoupon(prize.coupon);
        lock.current = true;
      }
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#FF3B6B", "#FFC53D", "#5FD068", "#19C5C5", "#3B6BFF", "#8B5CF6", "#C13BCB"],
      });
    }, 4200);
  };

  const prize = won !== null ? wheelPrizes[won] : null;

  const copyCode = async () => {
    if (!prize?.coupon) return;
    try {
      await navigator.clipboard.writeText(prize.coupon);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          dir={dir}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/70 p-4 backdrop-blur-md"
          onClick={hide}
        >
          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-ink text-cream shadow-2xl ring-1 ring-cream/10"
          >
            {/* glow blobs */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-finch-violet/40 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-finch-teal/40 blur-[80px]" />

            <button
              onClick={hide}
              aria-label="close"
              className="absolute end-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative px-6 pb-8 pt-9 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-finch-yellow px-4 py-1.5 text-xs font-bold text-ink">
                <Sparkles className="h-4 w-4" /> {t("wheel.tag")}
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-none">{t("wheel.title")}</h2>
              <p className="mx-auto mt-2 max-w-xs text-sm text-cream/65">{t("wheel.sub")}</p>

              {/* wheel */}
              <div className="relative mx-auto mt-6 aspect-square w-full max-w-[300px]">
                <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
                  <div className="h-0 w-0 border-x-[13px] border-t-[24px] border-x-transparent border-t-finch-yellow drop-shadow-lg" />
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
                    const tx = 100 + 64 * Math.cos(mid);
                    const ty = 100 + 64 * Math.sin(mid);
                    return (
                      <g key={i}>
                        <path d={`M100,100 L${x0},${y0} A100,100 0 0,1 ${x1},${y1} Z`} fill={p.color} />
                        <text
                          x={tx}
                          y={ty}
                          fill="#fff"
                          fontSize="8.5"
                          fontWeight="800"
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
                <button
                  onClick={spin}
                  disabled={spinning || won !== null}
                  className="absolute left-1/2 top-1/2 z-10 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream font-display text-[11px] font-bold text-ink shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
                >
                  {spinning ? <Sparkles className="h-6 w-6 animate-spin text-finch-magenta" /> : t("wheel.btn")}
                </button>
              </div>

              {/* result */}
              <div className="mt-6 min-h-[88px]">
                <AnimatePresence mode="wait">
                  {prize ? (
                    <motion.div
                      key="result"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="rounded-3xl bg-cream/5 p-4 ring-1 ring-cream/10"
                    >
                      {prize.coupon ? (
                        user ? (
                          /* logged in → reveal & copy the coupon */
                          <>
                            <p className="text-xs text-cream/60">{t("wheel.won")}</p>
                            <p className="my-0.5 font-display text-3xl font-bold" style={{ color: prize.color }}>
                              {prize.label[lang]}
                            </p>
                            <button
                              onClick={copyCode}
                              className="mt-1 inline-flex items-center gap-2 rounded-full bg-finch-magenta px-5 py-2.5 text-sm font-bold text-white"
                            >
                              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                              <span className="font-mono tracking-wider">{prize.coupon}</span>
                            </button>
                            <p className="mt-2 text-[11px] text-cream/50">{t("wheel.use")}</p>
                          </>
                        ) : (
                          /* not logged in → send to the dedicated signup page */
                          <div className="text-center">
                            <p className="text-xs text-cream/60">{t("wheel.won")}</p>
                            <p className="my-0.5 font-display text-3xl font-bold" style={{ color: prize.color }}>
                              {prize.label[lang]}
                            </p>
                            <p className="mx-auto mt-1 inline-flex max-w-[16rem] items-center justify-center gap-1.5 text-xs text-cream/60">
                              <Lock className="h-3.5 w-3.5 shrink-0" /> {t("wheel.gateSub")}
                            </p>
                            <button
                              onClick={goRegister}
                              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-finch-magenta py-3 text-sm font-bold text-white transition hover:brightness-110"
                            >
                              <UserPlus className="h-4 w-4" />
                              {t("wheel.gateCta")}
                            </button>
                            <p className="mt-2 text-[11px] text-cream/45">{t("wheel.phoneNote")}</p>
                          </div>
                        )
                      ) : (
                        <>
                          <Gift className="mx-auto h-7 w-7 text-finch-yellow" />
                          <p className="mt-1 font-display text-xl font-bold">{t("wheel.tryAgain")}</p>
                          <button
                            onClick={() => {
                              setWon(null);
                              lock.current = false;
                            }}
                            className="mt-2 rounded-full bg-cream/10 px-5 py-2 text-sm font-bold text-cream"
                          >
                            {t("wheel.again")}
                          </button>
                        </>
                      )}
                    </motion.div>
                  ) : (
                    <motion.p
                      key="hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="pt-4 text-xs text-cream/45"
                    >
                      {t("wheel.note")}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
