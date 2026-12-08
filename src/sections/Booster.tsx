import { Rocket, Gem, BadgeCheck } from "lucide-react";
import { BOOSTER, SITE } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { DiscordIcon } from "@/components/ui/Icon";

/** Nitro-style boost gem */
function BoostGem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bg-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff73fa" />
          <stop offset=".55" stopColor="#b26bff" />
          <stop offset="1" stopColor="#22e57a" />
        </linearGradient>
      </defs>
      <path d="M32 4 56 20 48 50 32 60 16 50 8 20z" fill="url(#bg-g)" />
      <path d="M32 4 56 20 32 28 8 20z" fill="#fff" opacity=".35" />
      <path d="M32 28v32L16 50 8 20z" fill="#000" opacity=".12" />
      <path d="M32 28 56 20 48 50 32 60z" fill="#000" opacity=".22" />
    </svg>
  );
}

export function BoosterBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#ff73fa]/40 bg-gradient-to-r from-[#ff73fa]/15 via-[#b26bff]/15 to-accent/15 py-1.5 pl-1.5 pr-4">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#ff73fa] to-[#b26bff]">
        <Gem className="h-4 w-4 text-white" />
      </span>
      <span className="text-xs font-extrabold tracking-[0.18em]">
        ELITE <span className="bg-gradient-to-r from-[#ff73fa] to-accent bg-clip-text text-transparent">BOOSTER</span>
      </span>
      <BadgeCheck className="h-4 w-4 text-accent" />
    </div>
  );
}

export function Booster() {
  return (
    <section id="booster" className="relative overflow-hidden py-16 md:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[20%] h-80 w-80 rounded-full bg-[#ff73fa]/15 blur-[110px] animate-glow" />
        <div className="absolute bottom-[10%] right-[10%] h-96 w-96 rounded-full bg-accent/15 blur-[120px] animate-glow" style={{ animationDelay: "-1.5s" }} />
      </div>
      <div className="container-x">
        <SectionHeader eyebrow="Discord Boosters" title="BOOST" accent="ELITE SMP" description="Support the community with Discord Nitro and get rewarded in-game." />

        {/* Announcement */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] p-[1.5px]" style={{ background: "linear-gradient(120deg,#ff73fa,#b26bff,#22e57a,#ff73fa)", backgroundSize: "300% 100%", animation: "border-flow 8s linear infinite" }}>
            <div className="relative grid items-center gap-10 overflow-hidden rounded-[calc(2rem-1.5px)] bg-bg2 p-7 md:grid-cols-[1.3fr_1fr] md:p-12">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(178,107,255,.18),transparent_55%)]" />
              <div className="relative">
                <BoosterBadge />
                <h3 className="mt-6 font-display text-3xl font-extrabold leading-tight md:text-4xl">{BOOSTER.headline}</h3>
                <p className="mt-3 text-muted">{BOOSTER.intro}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {BOOSTER.rewards.map((r) => (
                    <TiltCard key={r.title} max={8} className="rounded-2xl">
                      <div className="h-full rounded-2xl border border-[#b26bff]/30 bg-gradient-to-br from-[#b26bff]/10 to-accent/5 p-4">
                        <span className="pop-3d block text-3xl">{r.emoji}</span>
                        <p className="mt-2 font-bold">{r.title}</p>
                        <p className="mt-1 text-xs text-muted">{r.desc}</p>
                      </div>
                    </TiltCard>
                  ))}
                </div>

                <p className="mt-7 font-pixel text-xs leading-relaxed tracking-wider text-accent sm:text-sm">{BOOSTER.cta}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn shimmer bg-gradient-to-r from-[#ff73fa] via-[#b26bff] to-[#5865f2] px-7 py-4 text-white shadow-[0_14px_40px_-12px_#b26bff] hover:-translate-y-0.5">
                    <Rocket className="h-[18px] w-[18px]" /> Boost Now
                  </a>
                  <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-6 py-4">
                    <DiscordIcon className="h-[18px] w-[18px]" /> Claim via Ticket
                  </a>
                </div>
              </div>

              <div className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-[#b26bff]/40 animate-spin-slow" />
                <div className="absolute inset-8 rounded-full border border-accent/30 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "20s" }} />
                <div className="absolute inset-16 rounded-full bg-gradient-to-br from-[#ff73fa]/30 to-accent/30 blur-2xl animate-glow" />
                <BoostGem className="relative h-36 w-36 animate-float drop-shadow-[0_20px_40px_rgba(178,107,255,.6)]" />
                <span className="absolute right-4 top-10 text-3xl animate-float" style={{ animationDelay: "-1s" }}>🪳</span>
                <span className="absolute bottom-10 left-4 text-3xl animate-float" style={{ animationDelay: "-2.5s" }}>👑</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* How to claim */}
        <div className="mt-14">
          <Reveal>
            <h3 className="text-center font-display text-2xl font-extrabold">How to claim your booster rewards</h3>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOOSTER.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="glass relative h-full rounded-2xl p-5">
                  <span className="font-pixel text-4xl text-accent/25">0{i + 1}</span>
                  <p className="mt-2 font-bold">{s.title}</p>
                  <p className="mt-1 text-sm text-muted">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
