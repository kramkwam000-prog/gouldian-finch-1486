import { useLang } from "../lib/i18n";

/** Continue with Google / Facebook. Hits the PHP OAuth endpoints which
 *  redirect to the provider (or back with ?social=unavailable if the
 *  store owner hasn't added API keys yet). */
export function SocialAuth({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLang();
  const go = (prov: "google" | "facebook") => {
    window.location.href = `/api/auth/${prov}`;
  };
  return (
    <div className={compact ? "grid grid-cols-2 gap-2" : "grid gap-2.5"}>
      <button
        type="button"
        onClick={() => go("google")}
        className="flex items-center justify-center gap-2.5 rounded-full border-2 border-ink/15 bg-white px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-ink"
      >
        <svg viewBox="0 0 48 48" className="h-5 w-5">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 24 44a20 20 0 0 0 19.6-23.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C39.6 35.7 44 30.5 44 24c0-1.2-.1-2.4-.4-3.5z" />
        </svg>
        {compact ? "Google" : t("au.google")}
      </button>
      <button
        type="button"
        onClick={() => go("facebook")}
        className="flex items-center justify-center gap-2.5 rounded-full border-2 border-ink/15 bg-white px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-ink"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1877F2">
          <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7v-3.5h3.1V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
        </svg>
        {compact ? "Facebook" : (lang === "en" ? "Continue with Facebook" : "المتابعة عبر فيسبوك")}
      </button>
    </div>
  );
}
