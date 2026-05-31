import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Check } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { useLang } from "../lib/i18n";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export default function ContactPage() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  const input = "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none focus:border-finch-magenta";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", msg: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const cards = [
    { icon: <Phone className="h-5 w-5" />, label: t("ct.callUs"), value: "+20 100 000 0000", color: "#FF3B6B" },
    { icon: <Mail className="h-5 w-5" />, label: t("ct.emailUs"), value: "hello@gouldianfinch.com", color: "#19C5C5" },
    { icon: <MapPin className="h-5 w-5" />, label: t("ct.visit"), value: "Cairo, Egypt", color: "#8B5CF6" },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <div className="text-center">
          <h1 className="font-display text-5xl font-bold text-ink sm:text-6xl">{t("ct.title")}</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink/60">{t("ct.sub")}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* info */}
          <div className="space-y-4">
            {cards.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-[1.5rem] bg-white p-5 shadow-sm"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: c.color }}>
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{c.label}</p>
                  <p className="font-bold text-ink">{c.value}</p>
                </div>
              </motion.div>
            ))}
            <div className="flex gap-3">
              <a href="https://wa.me/201000000000" target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 font-bold text-white">
                <FaWhatsapp className="h-5 w-5" /> {t("ct.whatsapp")}
              </a>
              <a href="https://instagram.com/gouldianfinch" target="_blank" rel="noreferrer" className="grid w-16 place-items-center rounded-2xl bg-gradient-to-br from-finch-magenta to-finch-coral text-white">
                <FaInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* form */}
          <form onSubmit={submit} className="rounded-[2rem] bg-white p-7 shadow-sm">
            <div className="space-y-3">
              <input className={input} placeholder={t("ct.name")} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              <input className={input} type="email" placeholder={t("ct.email")} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
              <textarea className={input} rows={5} placeholder={t("ct.msg")} value={form.msg} onChange={(e) => setForm((f) => ({ ...f, msg: e.target.value }))} required />
            </div>
            <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-cream transition-colors hover:bg-finch-magenta">
              {sent ? <Check className="h-5 w-5" /> : <Send className="h-5 w-5" />}
              {sent ? t("ct.sent") : t("ct.send")}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
