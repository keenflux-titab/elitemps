import { useEffect, useState } from "react";
import { Copy, Coffee, Gamepad2, Smartphone, RefreshCw, Users, Activity, Layers, Clock } from "lucide-react";
import { SERVER } from "@/config/site";
import { useServerStatus } from "@/context/ServerStatusContext";
import { useToast } from "@/context/ToastContext";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

const GUIDES = {
  java: {
    label: "Java Edition",
    icon: Coffee,
    steps: [
      "Open Minecraft Java Edition and click Multiplayer.",
      "Click Add Server and enter a server name (e.g. ELITE SMP).",
      `Enter the server address: ${SERVER.javaIp}`,
      "Click Done, then select ELITE SMP and press Join Server.",
    ],
  },
  bedrock: {
    label: "Bedrock Edition",
    icon: Gamepad2,
    steps: [
      "Open Minecraft Bedrock Edition and click Play.",
      "Go to the Servers tab and scroll down to Add Server.",
      `Server Address: ${SERVER.bedrockIp}  ·  Port: ${SERVER.bedrockPort}`,
      "Save the server and tap it to join.",
    ],
  },
  pe: {
    label: "Pocket Edition",
    icon: Smartphone,
    steps: [
      "Open Minecraft on your phone or tablet and tap Play.",
      "Open the Servers tab and tap Add Server.",
      `Server Address: ${SERVER.bedrockIp}  ·  Port: ${SERVER.bedrockPort}`,
      "Tap Save, then select the server to connect.",
    ],
  },
} as const;

function useAgo(ts: number | null) {
  const [, force] = useState(0);
  useEffect(() => {
    const id = setInterval(() => force((x) => x + 1), 5000);
    return () => clearInterval(id);
  }, []);
  if (!ts) return "—";
  const s = Math.round((Date.now() - ts) / 1000);
  return s < 5 ? "just now" : s < 60 ? `${s}s ago` : `${Math.round(s / 60)}m ago`;
}

function CopyRow({ label, value, toastLabel }: { label: string; value: string; toastLabel: string }) {
  const { copy } = useToast();
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-card p-3 pl-4">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">{label}</p>
        <p className="truncate font-pixel text-sm text-accent sm:text-base">{value}</p>
      </div>
      <button onClick={() => copy(value, toastLabel)} className="btn btn-primary btn-sm shrink-0" aria-label={`Copy ${label}`}>
        <Copy className="h-4 w-4" /> Copy
      </button>
    </div>
  );
}

export function ServerInfo() {
  const s = useServerStatus();
  const [tab, setTab] = useState<keyof typeof GUIDES>("java");
  const ago = useAgo(s.lastUpdated);
  const pct = s.online && s.players !== null && s.max ? Math.min(100, (s.players / s.max) * 100) : 0;

  const statusText = s.loading ? "CHECKING…" : s.online === true ? "ONLINE" : s.online === false ? "OFFLINE" : "UNAVAILABLE";
  const statusColor = s.loading ? "#a3a3a3" : s.online === true ? "#22e57a" : s.online === false ? "#ef4444" : "#f59e0b";

  return (
    <section id="server" className="relative py-16 md:py-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="container-x">
        <SectionHeader eyebrow="Server Information" title="CONNECT TO" accent="ELITE SMP" description="Everything you need to jump in — on PC, console or mobile." />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Live status */}
          <Reveal className="lg:col-span-1">
            <div className="glass relative h-full overflow-hidden rounded-3xl p-6">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl" style={{ background: `${statusColor}30` }} />
              <div className="relative flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Live Status</p>
                <button onClick={s.refresh} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted hover:border-accent hover:text-accent" aria-label="Refresh status">
                  <RefreshCw className={cn("h-4 w-4", s.loading && "animate-spin")} />
                </button>
              </div>

              <div className="relative mt-6 flex items-center gap-3">
                <span className="relative flex h-4 w-4">
                  {s.online && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: statusColor }} />}
                  <span className="relative inline-flex h-4 w-4 rounded-full" style={{ background: statusColor, boxShadow: `0 0 14px ${statusColor}` }} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Server Status</p>
                  <p className="font-display text-2xl font-extrabold" style={{ color: statusColor }}>{statusText}</p>
                </div>
              </div>

              <div className="relative mt-6 rounded-2xl border border-line bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-muted">
                    <Users className="h-4 w-4" /> Players Online
                  </span>
                  <span className="font-display text-xl font-extrabold">
                    {s.online && s.players !== null ? (
                      <>
                        {s.players}
                        <span className="text-muted"> / {s.max ?? "?"}</span>
                      </>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent2 to-accent shadow-[0_0_12px_var(--glow)] transition-all duration-1000" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <dl className="relative mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3"><dt className="flex items-center gap-2 text-muted"><Layers className="h-4 w-4" /> Versions</dt><dd className="text-right font-semibold">{SERVER.versions}</dd></div>
                {s.version && <div className="flex justify-between gap-3"><dt className="flex items-center gap-2 text-muted"><Activity className="h-4 w-4" /> Software</dt><dd className="text-right font-semibold">{s.version}</dd></div>}
                <div className="flex justify-between gap-3"><dt className="flex items-center gap-2 text-muted"><Clock className="h-4 w-4" /> Updated</dt><dd className="font-semibold">{ago}</dd></div>
              </dl>
              {s.error && <p className="relative mt-4 text-xs text-amber-400">{s.error}. Retrying automatically.</p>}
              <p className="relative mt-4 text-[11px] text-muted">Live data via public status API{s.source ? ` (${s.source})` : ""}. Auto-refreshes every {Math.round(SERVER.statusRefreshMs / 1000)}s.</p>
            </div>
          </Reveal>

          {/* Addresses */}
          <Reveal delay={100} className="lg:col-span-2">
            <div className="glass h-full rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Server Name</p>
                  <p className="font-display text-2xl font-extrabold">{SERVER.name}</p>
                </div>
                <div className="flex gap-2">
                  {[Coffee, Gamepad2, Smartphone].map((I, i) => (
                    <span key={i} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card text-accent">
                      <I className="h-5 w-5" />
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line p-4">
                  <p className="mb-3 flex items-center gap-2 font-bold"><Coffee className="h-5 w-5 text-orange-400" /> Java Edition</p>
                  <CopyRow label="Java IP" value={SERVER.javaIp} toastLabel="Java IP copied!" />
                </div>
                <div className="rounded-2xl border border-line p-4">
                  <p className="mb-3 flex items-center gap-2 font-bold"><Gamepad2 className="h-5 w-5 text-emerald-400" /> Bedrock / Pocket Edition</p>
                  <div className="space-y-2">
                    <CopyRow label="Bedrock IP" value={SERVER.bedrockIp} toastLabel="Bedrock IP copied!" />
                    <CopyRow label="Bedrock Port" value={SERVER.bedrockPort} toastLabel="Bedrock port copied!" />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Supported Platforms</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVER.platforms.map((p) => (
                    <span key={p} className="chip normal-case tracking-normal text-xs">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Guide tabs */}
              <div className="mt-6 rounded-2xl border border-line bg-card p-4">
                <div className="flex flex-wrap gap-2" role="tablist">
                  {(Object.keys(GUIDES) as (keyof typeof GUIDES)[]).map((k) => {
                    const G = GUIDES[k];
                    return (
                      <button
                        key={k}
                        role="tab"
                        aria-selected={tab === k}
                        onClick={() => setTab(k)}
                        className={cn("btn btn-sm", tab === k ? "btn-primary" : "btn-ghost")}
                      >
                        <G.icon className="h-4 w-4" /> {G.label}
                      </button>
                    );
                  })}
                </div>
                <ol key={tab} className="animate-fade-up mt-4 space-y-2.5">
                  {GUIDES[tab].steps.map((st, i) => (
                    <li key={st} className="flex gap-3 text-sm">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent/15 font-pixel text-[11px] text-accent">{i + 1}</span>
                      <span className="pt-0.5">{st}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
