import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useAuth } from "../lib/auth";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { Logo } from "../components/brand";
import { SocialAuth } from "../components/social-auth";

export function LoginPage() {
  return <AuthForm mode="login" />;
}
export function RegisterPage() {
  return <AuthForm mode="register" />;
}

function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { t } = useLang();
  const { login, register } = useAuth();
  const [, nav] = useLocation();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fromWheel, setFromWheel] = useState(false);

  // surface ?social=unavailable|failed coming back from the OAuth redirect
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const s = sp.get("social");
    if (s === "unavailable") setError(t("social.unavailable"));
    else if (s === "failed") setError(t("social.failed"));
    if (sp.get("from") === "wheel") setFromWheel(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // Phone is mandatory on signup (used for WhatsApp follow-up).
    if (mode === "register" && form.phone.replace(/[^0-9]/g, "").length < 8) {
      setError(t("au.phoneReq"));
      return;
    }
    setLoading(true);
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      nav("/account");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const input = "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none focus:border-finch-magenta";

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-4 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full rounded-[2rem] bg-white p-8 shadow-xl"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <Logo size="md" />
            <h1 className="mt-5 font-display text-3xl font-bold text-ink">
              {mode === "login" ? t("au.welcome") : t("au.register")}
            </h1>
            <p className="mt-1 text-sm text-ink/55">{mode === "login" ? t("au.welcomeSub") : t("au.joinSub")}</p>
            {mode === "register" && fromWheel && (
              <p className="mt-3 rounded-full bg-finch-yellow/25 px-4 py-1.5 text-sm font-bold text-ink">
                {t("au.fromWheel")}
              </p>
            )}
          </div>

          <SocialAuth />
          <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-ink/35">
            <span className="h-px flex-1 bg-ink/10" />
            {t("au.or")}
            <span className="h-px flex-1 bg-ink/10" />
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "register" && (
              <>
                <input className={input} placeholder={t("au.name")} value={form.name} onChange={(e) => set("name", e.target.value)} />
                <input className={input} placeholder={t("au.phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </>
            )}
            <input className={input} type="email" placeholder={t("au.email")} value={form.email} onChange={(e) => set("email", e.target.value)} />
            <input className={input} type="password" placeholder={t("au.password")} value={form.password} onChange={(e) => set("password", e.target.value)} />

            {error && <p className="rounded-xl bg-finch-red/10 px-3 py-2 text-sm font-semibold text-finch-red">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-cream transition-colors hover:bg-finch-magenta disabled:opacity-60"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              {mode === "login" ? t("au.loginCta") : t("au.registerCta")}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-ink/55">
            {mode === "login" ? t("au.noAccount") : t("au.haveAccount")}{" "}
            <Link to={mode === "login" ? "/register" : "/login"} className="font-bold text-finch-magenta">
              {mode === "login" ? t("au.registerCta") : t("au.loginCta")}
            </Link>
          </p>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
