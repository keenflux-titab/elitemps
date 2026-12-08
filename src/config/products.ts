/**
 * ─────────────────────────────────────────────────────────────
 *  ELITE SMP — PRODUCT CATALOGUE
 *  Add, remove or edit products here. Everything in the store
 *  (home sections, store page, product pages, cart) reads from
 *  this single file.
 *
 *  • price      → number in INR (null = "Ask on Discord" — ticket purchase only)
 *  • perks      → leave empty [] to show "Perks coming soon" placeholder
 *  • icon       → one of the keys in src/components/ui/Icon.tsx
 *  • color      → rank / rarity colour (hex)
 *  • image      → optional image URL to replace the generated icon
 * ─────────────────────────────────────────────────────────────
 */

export type Category = "ranks" | "staff" | "keys" | "coins";

export interface Product {
  id: string;
  /** Short readable code used inside order IDs (A–Z / 0–9 only, must be unique, no letter X) */
  sku: string;
  name: string;
  category: Category;
  price: number | null;
  color: string;
  icon: string;
  perks: string[];
  description?: string;
  badge?: string;
  popular?: boolean;
  /** Staff ranks: shows the "WITH OP RANKS" label */
  op?: boolean;
  /** Keys: rarity label */
  rarity?: string;
  /** Coins: amount of coins */
  amount?: number;
  /** Small note shown under the price, e.g. "Pack of 4" */
  unitNote?: string;
  image?: string;
}

export const CATEGORIES: { id: Category; label: string; short: string; description: string }[] = [
  { id: "ranks", label: "Normal Ranks", short: "Ranks", description: "Player ranks with exclusive in-game perks." },
  { id: "staff", label: "Staff & Management Ranks", short: "Staff", description: "Exclusive staff positions — subject to approval." },
  { id: "keys", label: "Mystery Keys", short: "Keys", description: "Crate keys sold in packs of 4." },
  { id: "coins", label: "Elite Coins", short: "Coins", description: "In-game currency bundles." },
];

const rank = (
  id: string,
  sku: string,
  name: string,
  price: number,
  color: string,
  icon: string,
  extra: Partial<Product> = {}
): Product => ({ id, sku, name, category: "ranks", price, color, icon, perks: [], ...extra });

const staff = (
  id: string,
  sku: string,
  name: string,
  price: number,
  color: string,
  icon: string,
  extra: Partial<Product> = {}
): Product => ({ id, sku, name, category: "staff", price, color, icon, perks: [], ...extra });

export const RANKS: Product[] = [
  rank("rank-boss", "BOSS", "BOSS", 20, "#94a3b8", "shield", { perks: ["Boss Kit", "Kit cooldown: 24 hours"] }),
  rank("rank-deadliest", "DEAD", "DEADLIEST", 40, "#ef4444", "skull", { perks: ["Deadliest Kit", "Kit cooldown: 24 hours"] }),
  rank("rank-immortal", "IMMO", "IMMORTAL", 60, "#a855f7", "infinity", { perks: ["Immortal Kit", "Kit cooldown: 24 hours"] }),
  // Price not set yet — shows "Ask on Discord". Replace null with a number (e.g. 70) to make it purchasable.
  { id: "rank-matrix", sku: "MATR", name: "MATRIX", category: "ranks", price: null, color: "#a3e635", icon: "cpu", perks: ["Matrix Kit", "Kit cooldown: 24 hours"] },
  rank("rank-slayer", "SLAY", "SLAYER", 75, "#f97316", "swords", { perks: ["Slayer Kit", "Kit cooldown: 24 hours"] }),
  rank("rank-elite", "ELITE", "ELITE", 100, "#10b981", "gem"),
  rank("rank-vip", "VIP", "VIP", 200, "#facc15", "star"),
  rank("rank-vipplus", "VIPP", "VIP+", 250, "#06b6d4", "sparkles", { perks: ["VIP Kit", "Kit cooldown: 24 hours"] }),
  rank("rank-god", "GOD", "GOD", 300, "#fbbf24", "crown", { popular: true, badge: "MOST POPULAR" }),
];

/** Staff permissions — from Manager upwards every rank has OP. */
const OP_PERKS = ["Full OP (Operator) permissions"];

export const STAFF_RANKS: Product[] = [
  // Price not set yet — shows "Ask on Discord". Set a number (e.g. 150) to make it purchasable.
  { id: "staff-helper", sku: "HELPER", name: "HELPER RANK", category: "staff", price: null, color: "#4ade80", icon: "headset", perks: ["Vanish (/vanish)", "Mute players", "Ban players"] },
  staff("staff-mod", "MOD", "MOD RANK", 300, "#38bdf8", "shieldCheck", { perks: ["Vanish (/vanish)", "Mute players", "Ban players"] }),
  staff("staff-srmod", "SRMOD", "SR MOD RANK", 350, "#3b82f6", "shieldPlus"),
  staff("staff-admin", "ADMIN", "ADMIN RANK", 600, "#f43f5e", "hammer", { perks: ["Creative mode (/gmc)", "Ban players", "Mute players"] }),
  staff("staff-sradmin", "SRADMIN", "SR ADMIN RANK", 700, "#e11d48", "gavel", { perks: ["All gamemodes", "Ban players", "Jail players"] }),
  staff("staff-manager", "MGR", "MANAGER RANK", 900, "#a78bfa", "briefcase", { op: true, perks: OP_PERKS }),
  staff("staff-headmanager", "HMGR", "HEAD MANAGER RANK", 1200, "#8b5cf6", "landmark", { op: true, perks: OP_PERKS }),
  staff("staff-ceo", "CEO", "CEO RANK", 1399, "#fbbf24", "crown", { op: true, perks: OP_PERKS }),
  staff("staff-coowner", "COOWN", "CO OWNER RANK", 2500, "#22e57a", "castle", { op: true, badge: "ULTIMATE", perks: OP_PERKS }),
];

export const KEYS: Product[] = [
  { id: "key-common", sku: "KCOM", name: "Common Key", category: "keys", price: 10, color: "#a3a3a3", icon: "key", rarity: "COMMON", unitNote: "Pack of 4", perks: [] },
  { id: "key-cryptic", sku: "KCRY", name: "Cryptic Key", category: "keys", price: 20, color: "#3b82f6", icon: "key", rarity: "RARE", unitNote: "Pack of 4", perks: [] },
  { id: "key-draco", sku: "KDRA", name: "Draco Key", category: "keys", price: 30, color: "#a855f7", icon: "key", rarity: "EPIC", unitNote: "Pack of 4", perks: [] },
  { id: "key-cockroach", sku: "KCOC", name: "Cockroach Key", category: "keys", price: 50, color: "#f59e0b", icon: "key", rarity: "LEGENDARY", unitNote: "Pack of 4", perks: [] },
];

export const COINS: Product[] = Array.from({ length: 10 }, (_, i) => {
  const amount = (i + 1) * 100;
  return {
    id: `coins-${amount}`,
    sku: `C${amount}`,
    name: `${amount.toLocaleString("en-IN")} Coins`,
    category: "coins" as const,
    price: amount / 10,
    amount,
    color: "#facc15",
    icon: "coins",
    perks: [],
    ...(amount === 1000 ? { popular: true, badge: "BEST BUNDLE" } : {}),
  };
});

export const ALL_PRODUCTS: Product[] = [...RANKS, ...STAFF_RANKS, ...KEYS, ...COINS];

export const getProduct = (id: string) => ALL_PRODUCTS.find((p) => p.id === id);

export const getProductBySku = (sku: string) => ALL_PRODUCTS.find((p) => p.sku.toUpperCase() === sku.toUpperCase());
