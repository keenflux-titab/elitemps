import { useNavigate } from "react-router-dom";
import { Copy, Gift, Globe2, ShoppingBag, Gamepad2, ChevronDown } from "lucide-react";
import { SERVER, SITE } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { useServerStatus } from "@/context/ServerStatusContext";
import { Cube, Particles } from "@/components/ui/Graphics";
import { DiscordIcon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { GoalStatCard } from "@/components/ui/GoalProgress";

const STATS = [
  { icon: Globe2, value: "Growing", label: "Minecraft Community" },
  { icon: Gamepad2, value: "Java + Bedrock", label: "Cross-Play Support" },
  { icon: Gift, value: "Exclusive", label: "Rewards & Kits" },
];

export function Hero() {
  const navigate = useNavigate();
  const { copy } = useToast();
  const s = useServerStatus();

  return (
    <section id="home" className="bg-noise relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]" />
        <div className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px] animate-glow" />
        <div className="perspective-floor" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
        <Particles count={26} />
        <Cube type="grass" size={74} duration={22} className="left-[6%] top-[22%] hidden md:block" />
        <Cube type="emerald" size={46} duration={16} className="right-[9%] top-[18%] hidden sm:block" style={{ animationDelay: "-2s" }} />
        <Cube type="diamond" size={38} duration={19} className="left-[14%] bottom-[18%] hidden lg:block" />
        <Cube type="gold" size={34} duration={14} className="right-[16%] bottom-[22%] hidden md:block" />
        <Cube type="obsidian" size={56} duration={26} className="right-[4%] top-[52%] hidden xl:block" />
        <Cube type="stone" size={28} duration={12} className="left-[30%] top-[14%] hidden xl:block" />
      </div>

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-fade-up flex flex-wrap items-center justify-center gap-2">
            <StatusBadge />
            <span className="chip text-xs">
              <span className="font-pixel tracking-wider text-accent">{SERVER.javaIp}</span>
            </span>
          </div>

          <h1 className="animate-fade-up mt-7 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.4rem]" style={{ animationDelay: ".1s" }}>
            <span className="block text-muted text-lg font-bold tracking-[0.4em] sm:text-xl md:text-2xl">WELCOME TO</span>
            <span className="mt-2 block">
              ELITE <span className="text-accent text-glow">SMP</span>
            </span>
          </h1>

          <p className="animate-fade-up mt-5 font-pixel text-sm tracking-[0.18em] text-accent sm:text-base md:text-lg" style={{ animationDelay: ".2s" }}>
            BUILD YOUR EMPIRE. RULE THE WORLD.
          </p>

          <p className="animate-fade-up mx-auto mt-5 max-w-2xl text-base text-muted md:text-lg" style={{ animationDelay: ".3s" }}>
            {SITE.description}
          </p>

          <div className="animate-fade-up mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center" style={{ animationDelay: ".4s" }}>
            <button onClick={() => navigate("/store")} className="btn btn-primary shimmer px-7 py-4">
              <ShoppingBag className="h-[18px] w-[18px]" /> Explore Store
            </button>
            <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord px-7 py-4">
              <DiscordIcon className="h-[18px] w-[18px]" /> Join Our Discord
            </a>
            <button onClick={() => copy(SERVER.javaIp, "Server IP copied!")} className="btn btn-ghost px-7 py-4">
              <Copy className="h-[18px] w-[18px]" /> Copy Server IP
            </button>
          </div>
        </div>

        <div className="animate-fade-up mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" style={{ animationDelay: ".55s" }}>
          <GoalStatCard />
          {STATS.map(({ icon: I, value, label }) => (
            <div key={label} className="glass group rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:border-accent/40 md:p-5">
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:scale-110 group-hover:shadow-[0_0_20px_var(--glow)]">
                <I className="h-5 w-5" />
              </div>
              <p className="font-display text-lg font-extrabold md:text-xl">{value}</p>
              <p className="text-xs text-muted md:text-sm">{label}</p>
            </div>
          ))}
        </div>

        {s.online && s.players !== null && (
          <p className="mt-6 text-center text-xs text-muted">
            <span className="font-semibold text-accent">{s.players}</span> players are online right now
            {s.discordOnline ? <> · <span className="font-semibold text-[#8b95ff]">{s.discordOnline.toLocaleString()}</span> online on Discord</> : null}
          </p>
        )}

        <button
          onClick={() => document.getElementById("ranks")?.scrollIntoView({ behavior: "smooth" })}
          className="mx-auto mt-10 hidden h-12 w-7 items-start justify-center rounded-full border border-line2 p-1.5 md:flex"
          aria-label="Scroll down"
        >
          <ChevronDown className="h-4 w-4 animate-bounce text-accent" />
        </button>
      </div>
    </section>
  );
}
