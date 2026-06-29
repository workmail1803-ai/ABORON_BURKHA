import { cn } from "@/lib/cn";

// Tasteful, fully self-contained product placeholder.
// We don't ship real photography in this demo, so each product renders an
// on-brand gradient "card" with a mihrab arch motif + monogram.

type Tone =
  | "maroon"
  | "charcoal"
  | "rose"
  | "olive"
  | "navy"
  | "gold"
  | "plum"
  | "emerald"
  | "sand";

const TONES: Record<Tone, { from: string; to: string; ink: string; arch: string }> = {
  maroon: { from: "#7A2A3D", to: "#3E0F1C", ink: "#F7F2EA", arch: "#C9A24B" },
  charcoal: { from: "#3A3335", to: "#0E0C0D", ink: "#F7F2EA", arch: "#C9A24B" },
  rose: { from: "#C98792", to: "#7A2A3D", ink: "#FBF8F2", arch: "#F2D8C2" },
  olive: { from: "#6E7C52", to: "#2F3823", ink: "#F7F2EA", arch: "#D8C887" },
  navy: { from: "#2A3270", to: "#0C0E24", ink: "#F7F2EA", arch: "#C9A24B" },
  gold: { from: "#E6C878", to: "#A8842F", ink: "#3E0F1C", arch: "#3E0F1C" },
  plum: { from: "#5A3050", to: "#25101F", ink: "#F7F2EA", arch: "#D7A2AB" },
  emerald: { from: "#2A6048", to: "#0C261C", ink: "#F7F2EA", arch: "#D8C887" },
  sand: { from: "#E7D9BE", to: "#C2A877", ink: "#3E0F1C", arch: "#7A2A3D" },
};

function monogram(label: string) {
  const words = label.replace(/[^a-zA-Z ]/g, "").trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function ProductImage({
  tone = "maroon",
  label,
  category,
  className,
  priority,
}: {
  tone?: string;
  label: string;
  category?: string;
  className?: string;
  priority?: boolean;
}) {
  const t = TONES[(tone as Tone)] ?? TONES.maroon;
  const id = `${tone}-${monogram(label)}-${(category ?? "x").slice(0, 3)}`.replace(/\s/g, "");

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={cn("h-full w-full select-none", className)}
    >
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.from} />
          <stop offset="100%" stopColor={t.to} />
        </linearGradient>
        <radialGradient id={`h-${id}`} cx="30%" cy="22%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#g-${id})`} />
      <rect width="400" height="500" fill={`url(#h-${id})`} />

      {/* mihrab arch motif */}
      <path
        d="M200 90 C150 90 120 130 120 185 L120 400 L280 400 L280 185 C280 130 250 90 200 90 Z"
        fill="none"
        stroke={t.arch}
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path
        d="M200 118 C162 118 142 150 142 192 L142 400 L258 400 L258 192 C258 150 238 118 200 118 Z"
        fill="none"
        stroke={t.arch}
        strokeOpacity="0.3"
        strokeWidth="1"
      />

      {/* monogram */}
      <text
        x="200"
        y="255"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="92"
        fontWeight="600"
        fill={t.ink}
        fillOpacity="0.92"
      >
        {monogram(label)}
      </text>

      {category && (
        <text
          x="200"
          y="300"
          textAnchor="middle"
          fontFamily="system-ui, sans-serif"
          fontSize="13"
          letterSpacing="5"
          fill={t.ink}
          fillOpacity="0.7"
        >
          {category.toUpperCase()}
        </text>
      )}

      {/* corner frame ticks */}
      <g stroke={t.arch} strokeOpacity="0.6" strokeWidth="1.5" fill="none">
        <path d="M28 28 h22 M28 28 v22" />
        <path d="M372 28 h-22 M372 28 v22" />
        <path d="M28 472 h22 M28 472 v-22" />
        <path d="M372 472 h-22 M372 472 v-22" />
      </g>
    </svg>
  );
}
