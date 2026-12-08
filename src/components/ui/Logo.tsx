import { cn } from "@/utils/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-10 w-10", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lg-e" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4dffa0" />
          <stop offset="1" stopColor="#0fbf5f" />
        </linearGradient>
      </defs>
      {/* isometric block */}
      <path d="M20 2 36 11v18L20 38 4 29V11z" fill="#0b120e" stroke="url(#lg-e)" strokeWidth="1.5" />
      <path d="M20 2 36 11 20 20 4 11z" fill="url(#lg-e)" opacity=".22" />
      <path d="M14 13h12v3.2h-8.2v2.6h6.8V22h-6.8v2.8H26V28H14z" fill="url(#lg-e)" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9 drop-shadow-[0_0_12px_var(--glow)]" />
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-lg font-extrabold tracking-[0.12em]">
            ELITE<span className="text-accent">SMP</span>
          </span>
          <span className="block font-pixel text-[9px] tracking-[0.2em] text-muted">MINECRAFT NETWORK</span>
        </span>
      )}
    </span>
  );
}
