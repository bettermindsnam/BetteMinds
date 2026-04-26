"use client";

/**
 * Gemsweb Digital Brand Logo
 * The mark: sage circle with inner cream dot
 * Clear space: height of inner dot on every side
 * Minimum size: 24px on screen
 * Never stretch, rotate, or apply effects
 */

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  theme?: "sage" | "terra" | "ink" | "ink-light";
}

const sizes = {
  sm: { outer: "w-6 h-6", dot: "w-1.5 h-1.5", text: "text-base" },
  md: { outer: "w-10 h-10", dot: "w-3 h-3", text: "text-2xl" },
  lg: { outer: "w-16 h-16", dot: "w-5 h-5", text: "text-4xl" },
};

const themes = {
  sage: { outer: "bg-sage", dot: "bg-cream", text: "text-sage" },
  terra: { outer: "bg-terra", dot: "bg-cream", text: "text-terra" },
  ink: { outer: "bg-ink", dot: "bg-cream", text: "text-ink" },
  "ink-light": { outer: "bg-sage", dot: "bg-cream", text: "text-cream" },
};

export function Logo({ size = "md", showWordmark = true, theme = "sage" }: LogoProps) {
  const s = sizes[size];
  const t = themes[theme];

  return (
    <div className="flex items-center gap-3">
      <div className={`${s.outer} ${t.outer} rounded-full flex items-center justify-center shrink-0`}>
        <div className={`${s.dot} ${t.dot} rounded-full`} />
      </div>
      {showWordmark && (
        <span className={`font-display font-semibold ${s.text} tracking-tight ${t.text}`}>
          BetterMinds
        </span>
      )}
    </div>
  );
}

