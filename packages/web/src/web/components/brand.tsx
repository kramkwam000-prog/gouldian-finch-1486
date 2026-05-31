import { useLang } from "../lib/i18n";

// Real brand logo (transparent PNG: colorful finch + "Gouldian Finch women's wear")
export function Logo({
  className = "",
  size = "md",
}: {
  dark?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const h = size === "sm" ? "h-10" : size === "lg" ? "h-20" : "h-14";
  return (
    <img
      src="/assets/images/logo-finch.png"
      alt="Gouldian Finch — women's wear"
      className={`${h} w-auto select-none object-contain drop-shadow-[0_4px_18px_rgba(193,59,203,0.25)] ${className}`}
      draggable={false}
    />
  );
}

// Stylized finch bird mark built from feather-colored shapes
export function BirdMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="bodyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC53D" />
          <stop offset="0.5" stopColor="#FF6A4D" />
          <stop offset="1" stopColor="#FF3B6B" />
        </linearGradient>
        <linearGradient id="wingG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19C5C5" />
          <stop offset="0.5" stopColor="#3B6BFF" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {/* head + crest */}
      <circle cx="42" cy="22" r="10" fill="#C13BCB" />
      <path d="M40 12 q4 -8 10 -6 q-3 5 -10 6Z" fill="#FF3B6B" />
      {/* body */}
      <path
        d="M14 40 q-2 -16 16 -20 q18 -3 20 14 q2 16 -16 20 q-18 3 -20 -14Z"
        fill="url(#bodyG)"
      />
      {/* wing */}
      <path
        d="M22 34 q14 -6 24 4 q-8 12 -24 6 q-4 -6 0 -10Z"
        fill="url(#wingG)"
      />
      {/* belly */}
      <path d="M18 44 q8 8 20 4 q-6 8 -18 4 q-4 -4 -2 -8Z" fill="#5FD068" />
      {/* eye */}
      <circle cx="46" cy="20" r="2.4" fill="#0E1530" />
      <circle cx="46.8" cy="19.2" r="0.8" fill="#fff" />
      {/* beak */}
      <path d="M52 22 l8 -1 l-7 5Z" fill="#FFC53D" />
    </svg>
  );
}

// reusable blob background
export function Blob({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path
        fill={color}
        d="M44.7,-58.1C56.7,-49.4,64.5,-34.6,68.8,-18.5C73.1,-2.4,73.9,15,67.4,29.1C60.9,43.2,47.1,54,31.8,61.3C16.6,68.6,-0.1,72.4,-16.5,69.4C-32.9,66.4,-49,56.6,-58.9,42.6C-68.8,28.6,-72.5,10.4,-69.9,-6.4C-67.3,-23.2,-58.4,-38.6,-45.8,-47.6C-33.2,-56.6,-16.6,-59.2,0.4,-59.8C17.5,-60.4,35,-58.9,44.7,-58.1Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

// Wavy section divider
export function WaveDivider({
  fill,
  flip = false,
  className = "",
}: {
  fill: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={className}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
      aria-hidden
    >
      <path
        fill={fill}
        d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,64 L1440,120 L0,120 Z"
      />
    </svg>
  );
}

// Star / sparkle doodle
export function Sparkle({
  color = "#FFC53D",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0Z"
        fill={color}
      />
    </svg>
  );
}

// Hand-drawn squiggle line
export function Squiggle({
  color = "#FF3B6B",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 24" className={className} fill="none" aria-hidden>
      <path
        d="M2 14 C 14 2, 26 2, 38 12 S 62 22, 74 12 S 98 2, 118 12"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Burst / star-shape badge
export function Burst({
  color = "#FFC53D",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        fill={color}
        d="M50 0l9 16 17-9-4 19 19 4-15 12 11 16-19-4-3 19-15-12-15 12-3-19-19 4 11-16-15-12 19-4-4-19 17 9z"
      />
    </svg>
  );
}

// Dotted arc
export function Arc({
  color = "#19C5C5",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none" aria-hidden>
      <path
        d="M4 56 A 56 56 0 0 1 116 56"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 12"
      />
    </svg>
  );
}

// Concentric circle target
export function Target({
  color = "#3B6BFF",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden>
      <circle cx="40" cy="40" r="36" stroke={color} strokeWidth="3" />
      <circle cx="40" cy="40" r="24" stroke={color} strokeWidth="3" />
      <circle cx="40" cy="40" r="12" stroke={color} strokeWidth="3" />
    </svg>
  );
}

// Zigzag strip
export function Zigzag({
  color = "#5FD068",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 160 20" className={className} fill="none" aria-hidden>
      <path
        d="M2 16 L18 4 L34 16 L50 4 L66 16 L82 4 L98 16 L114 4 L130 16 L146 4 L158 16"
        stroke={color}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Flying finch silhouette (for perks bar)
export function FlyingFinch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="ffBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC53D" />
          <stop offset="0.5" stopColor="#FF6A4D" />
          <stop offset="1" stopColor="#FF3B6B" />
        </linearGradient>
        <linearGradient id="ffWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19C5C5" />
          <stop offset="0.5" stopColor="#3B6BFF" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {/* tail */}
      <path d="M8 70 L34 56 L30 74 Z" fill="#C13BCB" />
      {/* body */}
      <path d="M28 50 q14 -18 42 -14 q22 4 30 22 q-18 16 -44 12 q-22 -4 -28 -20Z" fill="url(#ffBody)" />
      {/* upper wing */}
      <path d="M48 44 q18 -28 44 -22 q-6 22 -30 30 q-12 0 -14 -8Z" fill="url(#ffWing)" />
      {/* head */}
      <circle cx="92" cy="44" r="13" fill="#C13BCB" />
      {/* crest */}
      <path d="M88 30 q3 -10 11 -8 q-2 7 -11 8Z" fill="#FF3B6B" />
      {/* belly */}
      <path d="M40 58 q14 8 34 4 q-10 10 -28 6 q-6 -4 -6 -10Z" fill="#5FD068" />
      {/* eye */}
      <circle cx="98" cy="42" r="2.6" fill="#0E1530" />
      <circle cx="99" cy="41" r="0.9" fill="#fff" />
      {/* beak */}
      <path d="M104 44 l11 -2 l-9 7Z" fill="#FFC53D" />
    </svg>
  );
}

export function useT() {
  const { t, lang } = useLang();
  return { t, lang };
}
