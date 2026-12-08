import { useServerStatus } from "@/context/ServerStatusContext";
import { cn } from "@/utils/cn";

/** Compact live status pill — real data from the status API only. */
export function StatusBadge({ className }: { className?: string }) {
  const s = useServerStatus();
  const color = s.loading ? "#a3a3a3" : s.online === true ? "#22e57a" : s.online === false ? "#ef4444" : "#f59e0b";
  const label = s.loading
    ? "Checking status…"
    : s.online === true
      ? `${s.players ?? "?"}${s.max ? ` / ${s.max}` : ""} online`
      : s.online === false
        ? "Server offline"
        : "Status unavailable";
  return (
    <span className={cn("chip gap-2 normal-case tracking-normal text-xs font-semibold", className)}>
      <span className="relative flex h-2 w-2">
        {s.online && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: color }} />}
        <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: color }} />
      </span>
      {label}
    </span>
  );
}
