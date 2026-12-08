import { useState } from "react";
import { Copy, Crown, Gamepad2, GraduationCap, Cake, Star, User, MapPin, Map as MapIcon } from "lucide-react";
import { CO_OWNERS, type CoOwner } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/utils/cn";

/** Unique pixel-art head generated from the IGN, tinted with the member's colour. */
function PixelHead({ seed, color }: { seed: string; color: string }) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const rnd = (i: number) => ((h >>> (i % 29)) ^ (i * 2654435761)) & 7;
  return (
    <svg viewBox="0 0 8 8" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => {
        const x = i % 8, y = Math.floor(i / 8);
        const mx = x < 4 ? x : 7 - x;
        const shade = rnd(mx * 8 + y);
        let fill = color, op = 0.45 + shade / 14;
        if (y < 2) { fill = "#1a1410"; op = 0.85 + shade / 40; } // hair
        if (y === 2 && (mx === 0)) { fill = "#1a1410"; op = 0.9; }
        if (y === 3 && (x === 1 || x === 6)) { fill = "#ffffff"; op = 1; } // eyes white
        if (y === 3 && (x === 2 || x === 5)) { fill = "#0b120e"; op = 1; } // pupils
        if (y === 5 && x >= 3 && x <= 4) { fill = "#3b1d14"; op = 0.9; } // mouth
        return <rect key={i} x={x} y={y} width="1" height="1" fill={fill} opacity={op} />;
      })}
    </svg>
  );
}

function Avatar({ m }: { m: CoOwner }) {
  const [failed, setFailed] = useState(false);
  if (m.useSkin && !failed)
    return (
      <img
        src={`https://mc-heads.net/body/${encodeURIComponent(m.ign)}/200`}
        alt={`${m.ign}'s Minecraft skin`}
        onError={() => setFailed(true)}
        loading="lazy"
        className="h-40 w-auto drop-shadow-[0_20px_30px_rgba(0,0,0,.5)] [image-rendering:pixelated]"
      />
    );
  return (
    <div
      className="relative h-28 w-28 overflow-hidden rounded-2xl border-2 [transform:rotateX(8deg)_rotateY(-14deg)]"
      style={{ borderColor: m.color, boxShadow: `0 20px 40px -12px ${m.color}, inset 0 0 0 2px rgba(0,0,0,.3)` }}
    >
      <PixelHead seed={m.ign} color={m.color} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/30" />
    </div>
  );
}

function CoOwnerCard({ m }: { m: CoOwner }) {
  const { copy } = useToast();
  const details = [
    { icon: Cake, label: "Age", value: m.age },
    { icon: User, label: "Gender", value: m.gender },
    { icon: GraduationCap, label: "Class", value: m.className },
    { icon: MapPin, label: "City", value: m.city },
    { icon: MapIcon, label: "State", value: m.state },
  ].filter((d) => d.value);

  return (
    <TiltCard max={7} className="group h-full rounded-[2rem]">
      <div
        className="relative h-full overflow-hidden rounded-[2rem] p-[1.5px]"
        style={{ background: `linear-gradient(150deg, ${m.color}, var(--line) 45%, var(--accent))`, boxShadow: `0 30px 80px -45px ${m.color}` }}
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(2rem-1.5px)] bg-bg2">
          {/* Banner */}
          <div className="relative flex h-48 items-center justify-center overflow-hidden" style={{ background: `radial-gradient(circle at 50% 70%, ${m.color}55, transparent 70%)` }}>
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
            <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-dashed opacity-40 animate-spin-slow" style={{ borderColor: m.color }} />
            <span
              className="shimmer absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] text-black"
              style={{ background: `linear-gradient(90deg, ${m.color}, var(--accent))` }}
            >
              <Star className="h-3 w-3 fill-current" /> CO-OWNER
            </span>
            <div className="pop-3d relative animate-float [perspective:600px]">
              <Avatar m={m} />
            </div>
            <div className="absolute bottom-5 h-4 w-24 rounded-[50%] bg-black/40 blur-md" />
          </div>

          {/* Info */}
          <div className="relative flex flex-1 flex-col p-6 pt-4 text-center">
            <h3 className="font-display text-3xl font-extrabold">{m.name}</h3>
            {m.alias && <p className="text-sm text-muted">aka <span className="font-bold" style={{ color: m.color }}>{m.alias}</span></p>}
            <p className="mx-auto mt-2 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-pixel text-xs tracking-wider" style={{ color: m.color, background: `${m.color}1a` }}>
              <Crown className="h-3.5 w-3.5" /> {m.role.toUpperCase()}
            </p>

            <button
              onClick={() => copy(m.ign, `${m.name}'s IGN copied!`)}
              className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-line bg-card px-4 py-3 text-left transition hover:border-accent/50"
              aria-label={`Copy ${m.name}'s IGN`}
            >
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted"><Gamepad2 className="h-3.5 w-3.5" /> IGN</span>
                <span className="block truncate font-pixel text-sm text-accent">{m.ign}</span>
              </span>
              <Copy className="h-4 w-4 shrink-0 text-muted" />
            </button>

            {details.length > 0 && (
              <dl className="mt-2.5 grid grid-cols-2 gap-2.5 text-left">
                {details.map((d, i) => (
                  <div
                    key={d.label}
                    className={cn("rounded-xl border border-line bg-card px-3 py-2.5", details.length % 2 === 1 && i === details.length - 1 && "col-span-2")}
                  >
                    <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted"><d.icon className="h-3.5 w-3.5" /> {d.label}</dt>
                    <dd className="mt-0.5 text-sm font-bold">{d.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function CoOwners() {
  if (!CO_OWNERS.length) return null;
  const n = CO_OWNERS.length;
  return (
    <section id="coowners" className="relative py-16 md:py-32">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.06] blur-[120px]" />
      <div className="container-x">
        <SectionHeader eyebrow="Leadership" title="OUR" accent="CO-OWNERS" description="The leaders helping guide ELITE SMP and its community." />
        <div className={cn("mx-auto grid gap-6", n === 1 ? "max-w-sm" : n === 2 ? "max-w-3xl md:grid-cols-2" : "max-w-6xl md:grid-cols-2 lg:grid-cols-3")}>
          {CO_OWNERS.map((m, i) => (
            <Reveal key={m.ign + m.name} delay={i * 120} className="h-full">
              <CoOwnerCard m={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
