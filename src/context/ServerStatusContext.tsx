import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { SERVER, SITE } from "@/config/site";

export interface ServerStatus {
  loading: boolean;
  /** true = online, false = offline, null = unknown (API unreachable) */
  online: boolean | null;
  players: number | null;
  max: number | null;
  version: string | null;
  lastUpdated: number | null;
  error: string | null;
  source: string | null;
  discordOnline: number | null;
  discordMembers: number | null;
  refresh: () => void;
}

const Ctx = createContext<ServerStatus | null>(null);

async function fetchJson(url: string, ms = 10_000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

/** Primary: mcstatus.io — Fallback: mcsrvstat.us. Real data only; never faked. */
async function getMinecraftStatus() {
  try {
    const d = await fetchJson(`https://api.mcstatus.io/v2/status/java/${SERVER.javaIp}`);
    return {
      online: !!d.online,
      players: d.online ? d.players?.online ?? null : 0,
      max: d.online ? d.players?.max ?? null : null,
      version: d.version?.name_clean ?? null,
      source: "mcstatus.io",
    };
  } catch {
    const d = await fetchJson(`https://api.mcsrvstat.us/3/${SERVER.javaIp}`);
    return {
      online: !!d.online,
      players: d.online ? d.players?.online ?? null : 0,
      max: d.online ? d.players?.max ?? null : null,
      version: d.version ?? null,
      source: "mcsrvstat.us",
    };
  }
}

export function ServerStatusProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<ServerStatus, "refresh">>({
    loading: true,
    online: null,
    players: null,
    max: null,
    version: null,
    lastUpdated: null,
    error: null,
    source: null,
    discordOnline: null,
    discordMembers: null,
  });
  const busy = useRef(false);

  const load = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const [mc, dc] = await Promise.allSettled([
      getMinecraftStatus(),
      fetchJson(`https://discord.com/api/v9/invites/${SITE.discordInviteCode}?with_counts=true`),
    ]);
    setState((s) => ({
      ...s,
      loading: false,
      ...(mc.status === "fulfilled"
        ? { ...mc.value, error: null, lastUpdated: Date.now() }
        : { online: null, players: null, max: null, error: "Status temporarily unavailable", lastUpdated: Date.now() }),
      ...(dc.status === "fulfilled"
        ? {
            discordOnline: dc.value.approximate_presence_count ?? null,
            discordMembers: dc.value.approximate_member_count ?? null,
          }
        : {}),
    }));
    busy.current = false;
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, SERVER.statusRefreshMs);
    const onVis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [load]);

  return <Ctx.Provider value={{ ...state, refresh: load }}>{children}</Ctx.Provider>;
}

export function useServerStatus() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useServerStatus must be used within ServerStatusProvider");
  return c;
}
