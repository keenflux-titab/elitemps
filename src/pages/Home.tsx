import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Hero } from "@/sections/Hero";
import { Ranks } from "@/sections/Ranks";
import { StaffRanks } from "@/sections/StaffRanks";
import { Keys } from "@/sections/Keys";
import { Coins } from "@/sections/Coins";
import { Booster } from "@/sections/Booster";
import { ServerInfo } from "@/sections/ServerInfo";
import { Team } from "@/sections/Team";
import { CoOwners } from "@/sections/CoOwners";
import { Community } from "@/sections/Community";
import { Contact, PurchaseInstructions } from "@/sections/Contact";

const MARQUEE = ["SURVIVAL SMP", "PVP", "LIFESTEAL", "JAVA + BEDROCK", "EXCLUSIVE RANKS", "MYSTERY KEYS", "ELITE COINS", "BOOSTER REWARDS", "PLAY.ELITESMP.FUN"];

function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-bg2 py-4" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...MARQUEE, ...MARQUEE].map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-pixel text-sm tracking-widest text-muted">
            {m}
            <span className="h-2 w-2 rotate-45 bg-accent shadow-[0_0_10px_var(--glow)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    const s = params.get("s");
    if (!s) return;
    const t = setTimeout(() => {
      if (s === "home") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(s)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setParams({}, { replace: true });
    }, 120);
    return () => clearTimeout(t);
  }, [params, setParams]);

  return (
    <>
      <Hero />
      <Marquee />
      <Ranks />
      <StaffRanks />
      <Keys />
      <Coins />
      <PurchaseInstructions />
      <Booster />
      <ServerInfo />
      <Team />
      <CoOwners />
      <Community />
      <Contact />
    </>
  );
}
