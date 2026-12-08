import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";

/* ───────── Pixel textures (CSS) ───────── */
const tex = (a: string, b: string) =>
  `repeating-conic-gradient(${a} 0 25%, ${b} 0 50%) 0 0 / 25% 25%`;

export const BLOCKS = {
  grass: {
    top: tex("#5fbf3a", "#4ea52e"),
    side: `linear-gradient(#5fbf3a 0 22%, transparent 22%), ${tex("#8a5a35", "#76492a")}`,
  },
  emerald: { top: tex("#2cf08a", "#14c86a"), side: tex("#22e57a", "#10b860") },
  stone: { top: tex("#8a8a8a", "#777"), side: tex("#7d7d7d", "#6a6a6a") },
  diamond: { top: tex("#6ef2e6", "#3ccfc3"), side: tex("#5ee3d8", "#2fb7ac") },
  obsidian: { top: tex("#2a1d3d", "#1b1229"), side: tex("#24183a", "#160e22") },
  gold: { top: tex("#ffd84a", "#f2b92a"), side: tex("#f7c938", "#d9a21d") },
} as const;

export function Cube({
  type = "grass",
  size = 60,
  duration = 18,
  className,
  style,
}: {
  type?: keyof typeof BLOCKS;
  size?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const b = BLOCKS[type];
  const v = { "--s": `${size}px`, "--d": `${duration}s` } as CSSProperties;
  return (
    <div className={cn("cube-wrap", className)} style={style}>
      <div className="cube" style={v}>
        <span className="f-front" style={{ background: b.side, filter: "brightness(.95)" }} />
        <span className="f-back" style={{ background: b.side, filter: "brightness(.8)" }} />
        <span className="f-right" style={{ background: b.side, filter: "brightness(.75)" }} />
        <span className="f-left" style={{ background: b.side, filter: "brightness(.85)" }} />
        <span className="f-top" style={{ background: b.top }} />
        <span className="f-bottom" style={{ background: b.side, filter: "brightness(.5)" }} />
      </div>
    </div>
  );
}

/* ───────── Pixel-art key ───────── */
export function PixelKey({ color, className }: { color: string; className?: string }) {
  // 16x16 pixel key map
  const px = [
    "......XXXX......",
    ".....XHHHHX.....",
    "....XH....HX....",
    "....XH....HX....",
    "....XH....HX....",
    ".....XHHHHX.....",
    "......XHHX......",
    ".......XX.......",
    ".......XX.......",
    ".......XXXX.....",
    ".......XX.......",
    ".......XXX......",
    ".......XX.......",
    ".......XXXX.....",
    ".......XX.......",
    "................",
  ];
  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {px.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill={c === "H" ? "#ffffff" : color}
              opacity={c === "H" ? 0.55 : 1}
            />
          )
        )
      )}
    </svg>
  );
}

/* ───────── Coin ───────── */
export function Coin({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id="coin-g" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff4b0" />
          <stop offset=".45" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#b7791f" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#coin-g)" stroke="#8a5a12" strokeWidth="2" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#fff3b0" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M25 20h14v4.2h-9.2v3.6h8V32h-8v3.8H39V40H25z" fill="#7a4b0c" transform="translate(0 2)" />
    </svg>
  );
}

/* ───────── Floating particles ───────── */
export function Particles({ count = 22 }: { count?: number }) {
  const items = Array.from({ length: count }, (_, i) => {
    const seed = (i * 9301 + 49297) % 233280;
    const r = seed / 233280;
    return {
      left: `${(i / count) * 100 + r * 4}%`,
      size: 2 + Math.round(r * 4),
      dur: 9 + r * 12,
      delay: -r * 20,
      op: 0.25 + r * 0.6,
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.op,
          }}
        />
      ))}
    </div>
  );
}
