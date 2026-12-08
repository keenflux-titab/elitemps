import { AlertTriangle, BadgeCheck, Zap } from "lucide-react";
import { STAFF_RANKS, type Product } from "@/config/products";
import { priceLabel } from "@/lib/helpers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { PerksList, ProductActions, ProductVisual } from "@/components/store/ProductParts";

export function OpBadge() {
  return (
    <span className="shimmer inline-flex items-center gap-1 rounded-md border border-amber-300/50 bg-gradient-to-r from-amber-400/25 via-rose-500/20 to-amber-400/25 px-2 py-1 text-[10px] font-extrabold tracking-[0.18em] text-amber-300 shadow-[0_0_18px_rgba(251,191,36,.35)]">
      <Zap className="h-3 w-3 fill-current" /> WITH OP RANKS
    </span>
  );
}

export function StaffCard({ rank }: { rank: Product }) {
  return (
    <TiltCard max={6} className="group h-full rounded-2xl">
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-2xl border bg-bg2 p-6"
        style={{
          borderColor: rank.op ? `${rank.color}66` : "var(--line)",
          boxShadow: rank.op ? `0 0 0 1px ${rank.color}22, 0 24px 60px -30px ${rank.color}` : undefined,
        }}
      >
        {/* diagonal metallic stripes */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: `repeating-linear-gradient(135deg, ${rank.color} 0 2px, transparent 2px 14px)` }}
        />
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40" style={{ background: rank.color }} />
        <div className="absolute left-0 top-6 h-10 w-1 rounded-r-full" style={{ background: rank.color, boxShadow: `0 0 16px ${rank.color}` }} />

        <div className="relative flex items-start justify-between gap-3">
          <ProductVisual product={rank} size="sm" />
          <div className="flex flex-col items-end gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md border border-line2 px-2 py-1 text-[10px] font-bold tracking-[0.18em] text-muted">
              <BadgeCheck className="h-3 w-3" /> STAFF
            </span>
            {rank.op && <OpBadge />}
          </div>
        </div>

        <h3 className="pop-3d relative mt-5 font-display text-xl font-extrabold tracking-wide" style={{ color: rank.color }}>
          {rank.name}
        </h3>
        <p className={rank.price === null ? "relative mt-2 font-display text-xl font-extrabold text-muted" : "relative mt-1 font-display text-3xl font-extrabold"}>{priceLabel(rank.price)}</p>

        <div className="relative my-5 flex-1 border-t border-dashed border-line2 pt-4">
          <PerksList product={rank} compact />
        </div>

        <div className="relative">
          <ProductActions product={rank} accent={rank.color} />
        </div>
      </div>
    </TiltCard>
  );
}

export function StaffRanks() {
  return (
    <section id="staff" className="relative overflow-hidden py-16 md:py-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="container-x">
        <SectionHeader
          eyebrow="Exclusive Positions"
          title="STAFF &"
          accent="MANAGEMENT RANKS"
          description="Lead the community with premium staff positions. Every rank from Manager upwards comes with full OP."
        />

        <Reveal className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] p-4 text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p>
            <span className="font-bold text-amber-400">Notice:</span> All staff ranks are subject to server approval and permissions.
            Staff are expected to follow the server rules and may be reviewed by the management team.
          </p>
        </Reveal>

        <Reveal className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-center text-sm">
          <span className="text-muted">Helper → Mod → Sr Mod → Admin → Sr Admin</span>
          <span className="text-muted">·</span>
          <span className="font-semibold">From <span className="text-[#a78bfa]">Manager</span> upwards, every rank has</span>
          <OpBadge />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF_RANKS.map((r, i) => (
            <Reveal key={r.id} delay={(i % 3) * 80} className="h-full">
              <StaffCard rank={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
