import { Target, Users } from "lucide-react";
import { SITE } from "@/config/site";
import { useServerStatus } from "@/context/ServerStatusContext";
import { cn } from "@/utils/cn";

const short = (n: number) => (n >= 1000 ? `${(Math.floor(n / 100) / 10).toString().replace(/\.0$/, "")}K` : String(n));

/** Current member count (live from Discord when available) + progress to the next goal. */
export function useCommunityGoal() {
  const s = useServerStatus();
  const members = s.discordMembers ?? SITE.communityMembersFallback;
  const goal = SITE.communityGoal;
  const pct = Math.min(100, Math.round((members / goal) * 100));
  return { members, goal, pct, live: s.discordMembers !== null, reached: members >= goal, remaining: Math.max(0, goal - members), short };
}

/** Compact card used in the hero stats grid. */
export function GoalStatCard() {
  const g = useCommunityGoal();
  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:border-accent/40 md:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:scale-110 group-hover:shadow-[0_0_20px_var(--glow)]">
          <Users className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-accent">
          Goal {SITE.communityGoalLabel}
        </span>
      </div>
      <p className="font-display text-lg font-extrabold md:text-xl">
        {g.short(g.members)}+ <span className="text-sm text-muted">/ {SITE.communityGoalLabel}</span>
      </p>
      <p className="text-xs text-muted md:text-sm">Community Members</p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-gradient-to-r from-accent2 to-accent shadow-[0_0_10px_var(--glow)] transition-all duration-1000" style={{ width: `${g.pct}%` }} />
      </div>
    </div>
  );
}

/** Large "Road to 2K" banner. */
export function GoalBanner({ className }: { className?: string }) {
  const g = useCommunityGoal();
  const milestones = [0.25, 0.5, 0.75, 1].map((m) => Math.round(g.goal * m));
  return (
    <div className={cn("glass relative overflow-hidden rounded-2xl p-5", className)}>
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
            <Target className="h-4 w-4" /> Our Next Goal
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold">
            Road to <span className="text-accent text-glow">{SITE.communityGoalLabel}</span> Members
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-extrabold">
            {g.members.toLocaleString("en-IN")}
            <span className="text-base text-muted"> / {g.goal.toLocaleString("en-IN")}</span>
          </p>
          <p className="text-xs text-muted">
            {g.reached ? "🎉 Goal reached — thank you!" : <>Only <span className="font-bold text-fg">{g.remaining.toLocaleString("en-IN")}</span> more to go!</>}
          </p>
        </div>
      </div>

      <div className="relative mt-4">
        <div className="h-3 overflow-hidden rounded-full bg-line">
          <div
            className="shimmer h-full rounded-full bg-gradient-to-r from-accent2 via-accent to-[#7dffb8] shadow-[0_0_16px_var(--glow)] transition-all duration-1000"
            style={{ width: `${g.pct}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-bold text-muted">
          {milestones.map((m) => (
            <span key={m} className={cn(g.members >= m && "text-accent")}>{g.short(m)}</span>
          ))}
        </div>
      </div>
      <p className="relative mt-2 text-[10px] text-muted">
        {g.pct}% complete · {g.live ? "Live count from our Discord" : "Approximate count"} · Invite your friends to help us get there!
      </p>
    </div>
  );
}
