import { Crown, BadgeCheck, Copy } from "lucide-react";
import { TEAM } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { DiscordIcon } from "@/components/ui/Icon";

/** Pixel avatar placeholder (until real images are provided) */
function PixelAvatar({ name, color }: { name: string; color: string }) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const cells = Array.from({ length: 64 }, (_, i) => {
    const x = i % 8;
    const mx = x < 4 ? x : 7 - x;
    const y = Math.floor(i / 8);
    return ((h >> ((mx + y * 4) % 31)) & 1) === 1;
  });
  return (
    <svg viewBox="0 0 8 8" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="8" height="8" fill="#0b120e" />
      {cells.map((on, i) => on && <rect key={i} x={i % 8} y={Math.floor(i / 8)} width="1" height="1" fill={color} opacity={0.35 + ((i * 7) % 5) / 8} />)}
    </svg>
  );
}

export function Team() {
  const { copy } = useToast();
  return (
    <section id="team" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Our Team" title="MEET OUR" accent="OWNERS" description="The people who lead and run ELITE SMP." />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <TiltCard max={7} className="group rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-line bg-bg2 p-7">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-70" style={{ background: `linear-gradient(180deg, ${m.color}33, transparent)` }} />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-grid opacity-40" />
                  <div className="relative flex items-center gap-5">
                    <div className="pop-3d relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2" style={{ borderColor: m.color, boxShadow: `0 0 30px -6px ${m.color}` }}>
                      {m.avatar ? <img src={m.avatar} alt={m.name} className="h-full w-full object-cover" loading="lazy" /> : <PixelAvatar name={m.name} color={m.color} />}
                      <span className="absolute inset-x-0 bottom-0 bg-black/60 py-0.5 text-center font-display text-lg font-extrabold text-white">{m.name[0]}</span>
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold">
                        {m.name} <BadgeCheck className="h-5 w-5" style={{ color: m.color }} />
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-extrabold tracking-[0.18em]" style={{ color: m.color, background: `${m.color}1a` }}>
                        <Crown className="h-3.5 w-3.5" /> {m.role}
                      </p>
                    </div>
                  </div>
                  <p className="relative mt-6 text-sm text-muted">{m.bio}</p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {m.badges.map((b) => (
                      <span key={b} className="chip normal-case tracking-normal text-[11px]">{b}</span>
                    ))}
                  </div>
                  <div className="relative mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#5865f2]/30 bg-[#5865f2]/10 p-3 pl-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#5865f2] text-white">
                        <DiscordIcon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Discord</p>
                        <p className="truncate font-semibold">@{m.discordUsername}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => copy(m.discordUsername, `${m.name}'s Discord username copied!`)}
                      className="btn btn-ghost btn-sm shrink-0"
                      aria-label={`Copy ${m.name}'s Discord username`}
                    >
                      <Copy className="h-4 w-4" /> Copy
                    </button>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
