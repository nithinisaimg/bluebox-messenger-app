import type { BluetoothDeviceStatus } from "@/services/bluetooth/BluetoothTypes";
import { cn } from "@/lib/utils";

export function SignalBars({
  bars = 3,
  className,
  animated,
}: {
  bars?: number;
  className?: string;
  animated?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-end gap-[2px]", className)}
      role="img"
      aria-label={`Signal strength ${bars} of 4`}
    >
      {[1, 2, 3, 4].map((index) => (
        <span
          key={index}
          className={cn(
            "w-[3px] rounded-sm origin-bottom transition-all duration-500",
            index <= bars ? "bg-foreground" : "bg-white/15",
            animated && index <= bars && "animate-pulse",
          )}
          style={{
            height: `${index * 3 + 3}px`,
            animationDelay: `${index * 120}ms`,
          }}
        />
      ))}
    </span>
  );
}

export function StatusDot({
  status,
  className,
}: {
  status: BluetoothDeviceStatus;
  className?: string;
}) {
  const color =
    status === "online" || status === "connected"
      ? "bg-[oklch(0.78_0.15_150)]"
      : status === "away"
        ? "bg-yellow-400/80"
        : status === "busy" || status === "dnd"
          ? "bg-red-400/80"
          : status === "connecting"
            ? "bg-white/70 animate-pulse"
            : "bg-white/25";

  return (
    <span
      className={cn("inline-block h-2 w-2 rounded-full", color, className)}
    />
  );
}