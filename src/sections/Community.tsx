import { Users, Calendar, Sparkles } from "lucide-react";
import { SERVER, SITE } from "@/config/site";
import { useServerStatus } from "@/context/ServerStatusContext";
import { Reveal } from "@/components/ui/Reveal";
import { DiscordIcon, Icon } from "@/components/ui/Icon";
import { Cube } from "@/components/ui/Graphics";
import { GoalBanner } from "@/components/ui/GoalProgress";

export function Community() {
  const s = useServerStatus();
  return (
    <section id="discord" className="relative py-16 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#5865f2]/30 bg-gradient-to-br from-[#5865f2]/20 via-bg2 to-accent/10 p-8 md:p-14">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#5865f2]/30 blur-[100px]" />
            <Cube type="emerald" size={50} duration={18} className="right-[8%] top-[14%] hidden md:block" />
            <Cube type="grass" size={36} duration={14} className="right-[22%] bottom-[16%] hidden lg:block" />

            <div className="relative max-w-2xl">
              <span className="chip border-[#5865f2]/40 text-[#8b95ff]"><DiscordIcon className="h-3.5 w-3.5" /> Discord Community</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                JOIN THE <span className="text-accent text-glow">ELITE SMP</span> COMMUNITY
              </h2>
              <p className="mt-4 text-muted md:text-lg">
                Become part of our growing community. Meet new players, participate in events, explore different gamemodes and enjoy everything ELITE SMP has to offer.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="chip normal-case tracking-normal"><Users className="h-4 w-4 text-accent" /> {s.discordMembers ? `${s.discordMembers.toLocaleString()} members` : `${SITE.communityMembers} members`}</span>
                {s.discordOnline ? <span className="chip normal-case tracking-normal"><span className="h-2 w-2 rounded-full bg-accent" /> {s.discordOnline.toLocaleString()} online now</span> : null}
                <span className="chip normal-case tracking-normal"><Calendar className="h-4 w-4 text-accent" /> Regular events</span>
                <span className="chip normal-case tracking-normal"><Sparkles className="h-4 w-4 text-accent" /> Giveaways</span>
              </div>

              <GoalBanner className="mt-6" />

              <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord shimmer mt-8 px-10 py-5 text-sm">
                <DiscordIcon className="h-6 w-6" /> Join Our Discord
              </a>
              <p className="mt-3 text-xs text-muted">{SITE.discordInvite.replace("https://", "")}</p>
            </div>

            <div className="relative mt-12 grid gap-4 sm:grid-cols-3">
              {SERVER.gamemodes.map((g) => (
                <div key={g.name} className="glass group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-accent/40">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:scale-110 group-hover:shadow-[0_0_20px_var(--glow)]">
                    <Icon name={g.icon} className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-display text-lg font-extrabold">{g.name}</p>
                  <p className="mt-1 text-sm text-muted">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
