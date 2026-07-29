import { cn } from "@/lib/utils";

export function SignalBars({ bars = 3, className }: { bars?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-end gap-[2px]", className)} aria-label={`Signal ${bars}/4`}>
      {[1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn(
            "w-[3px] rounded-sm",
            i <= bars ? "bg-foreground" : "bg-white/15",
          )}
          style={{ height: `${i * 3 + 3}px` }}
        />
      ))}
    </span>
  );
}

export function StatusDot({ status, className }: { status: string; className?: string }) {
  const color =
    status === "online"
      ? "bg-[oklch(0.78_0.15_150)]"
      : status === "away"
        ? "bg-yellow-400/80"
        : status === "busy" || status === "dnd"
          ? "bg-red-400/80"
          : status === "connecting"
            ? "bg-white/70 animate-pulse"
            : "bg-white/25";
  return <span className={cn("inline-block h-2 w-2 rounded-full", color, className)} />;
}