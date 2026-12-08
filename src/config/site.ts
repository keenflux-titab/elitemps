/**
 * ─────────────────────────────────────────────────────────────
 *  ELITE SMP — SITE CONFIGURATION
 *  Edit this file to update server details, links, team members
 *  and contact information. No other code changes are required.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: "ELITE SMP",
  tagline: "BUILD YOUR EMPIRE. RULE THE WORLD.",
  description:
    "Join one of the growing Minecraft communities and experience exciting gameplay, exclusive ranks, powerful kits, keys, coins and amazing rewards.",
  discordInvite: "https://discord.gg/sX9zT83YRD",
  discordInviteCode: "sX9zT83YRD",
  email: "elitesmp2759@gmail.com",
  communityMembers: "1.6K+",
  /** Used when the live Discord count can't be loaded */
  communityMembersFallback: 1600,
  /** Next community goal — shown as a progress bar */
  communityGoal: 2000,
  communityGoalLabel: "2K",
  currency: "INR",
  copyright: "© 2026 ELITE SMP. All Rights Reserved.",
};

export const SERVER = {
  name: "ELITE SMP",
  javaIp: "play.elitesmp.fun",
  bedrockIp: "play.elitesmp.fun",
  bedrockPort: "25591",
  versions: "Multiple Minecraft versions",
  platforms: [
    "Minecraft Java Edition",
    "Minecraft Bedrock Edition",
    "Minecraft Pocket Edition (PE)",
  ],
  gamemodes: [
    { name: "Survival SMP", icon: "pickaxe", desc: "Build, trade and grow your empire with friends." },
    { name: "PvP", icon: "swords", desc: "Test your skills against the best fighters." },
    { name: "Lifesteal", icon: "heart", desc: "Steal hearts. Survive. Dominate the leaderboard." },
  ],
  /** Live status refresh interval (ms). Kept between 30–60 seconds. */
  statusRefreshMs: 45_000,
};

export interface TeamMember {
  name: string;
  role: string;
  /** Replace with an image URL when available, e.g. "/team/soham.png" */
  avatar?: string;
  bio: string;
  /** Discord username (shown on the card with a copy button) */
  discordUsername: string;
  badges: string[];
  color: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "SOHAM",
    role: "SERVER OWNER",
    avatar: "",
    bio: "Biography placeholder — a short introduction for Soham will be added here soon.",
    discordUsername: "sohamsphereyt",
    badges: ["Owner", "Core Team"],
    color: "#22e57a",
  },
  {
    name: "VARUN",
    role: "SERVER OWNER",
    avatar: "",
    bio: "Biography placeholder — a short introduction for Varun will be added here soon.",
    discordUsername: "bananaboy7754",
    badges: ["Owner", "Core Team"],
    color: "#38bdf8",
  },
];

export interface CoOwner {
  name: string;
  /** Nickname shown as "aka ..." (optional) */
  alias?: string;
  role: string;
  /** Minecraft username */
  ign: string;
  color: string;
  /** true = show their real Minecraft skin (premium Java accounts only) */
  useSkin?: boolean;
  /** Optional details — remove a line (or leave "") to hide it */
  gender?: string;
  age?: string;
  className?: string;
  city?: string;
  state?: string;
}

/** Add more co-owners by copying one block below. */
export const CO_OWNERS: CoOwner[] = [
  {
    name: "Tanmay",
    role: "Co Owner",
    ign: "Itz_LichiW",
    color: "#fbbf24",
    age: "14",
    className: "8th",
  },
  {
    name: "Samar",
    alias: "Dragon",
    role: "Co Owner",
    ign: "dragon_mc_1232",
    color: "#ef4444",
    gender: "Male",
    age: "15",
    city: "Jabalpur",
    state: "Madhya Pradesh",
  },
  {
    name: "Kartik",
    alias: "Hikaru",
    role: "Co Owner",
    ign: "Hikaru0G",
    color: "#a78bfa",
    age: "16",
    city: "Mathura (Place of Krishna)",
    state: "Uttar Pradesh",
  },
];

export const BOOSTER = {
  headline: "🚀 NEXT SERVER BOOSTER REWARD!",
  intro: "The next person to boost EliteSMP will receive:",
  rewards: [
    { emoji: "🪳", title: "Cockroach+ Kit & Weapons", desc: "An exclusive booster kit delivered in-game after verification." },
    { emoji: "👑", title: "Exclusive Booster Rank!", desc: "A special rank reserved only for EliteSMP server boosters." },
  ],
  cta: "BOOST THE SERVER AND CLAIM YOUR EXCLUSIVE REWARDS!",
  steps: [
    { title: "Boost on Discord", desc: "Join our Discord and boost the server with Discord Nitro." },
    { title: "Open a Ticket", desc: "Create a ticket in the support channel to claim your reward." },
    { title: "Share Your IGN", desc: "Provide your Minecraft username and edition (Java / Bedrock)." },
    { title: "Receive Rewards", desc: "Staff verify your boost and deliver your rewards in-game." },
  ],
};

/** desktop: false → only shown in the mobile menu & footer (keeps the desktop bar tidy) */
export const NAV_LINKS: { label: string; target: string; type: "section" | "route"; desktop?: boolean }[] = [
  { label: "Home", target: "home", type: "section" },
  { label: "Store", target: "/store", type: "route" },
  { label: "Normal Ranks", target: "ranks", type: "section" },
  { label: "Staff Ranks", target: "staff", type: "section" },
  { label: "Keys", target: "keys", type: "section" },
  { label: "Coins", target: "coins", type: "section" },
  { label: "Booster Rewards", target: "booster", type: "section" },
  { label: "Server Info", target: "server", type: "section" },
  { label: "Our Team", target: "team", type: "section" },
  { label: "Co-Owners", target: "coowners", type: "section", desktop: false },
  { label: "Support", target: "contact", type: "section" },
];
