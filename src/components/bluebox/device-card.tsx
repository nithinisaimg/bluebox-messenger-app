import { Battery, Laptop, Smartphone, Tablet, Watch, Headphones, Plug } from "lucide-react";
import { Device } from "@/lib/mock-data";
import { SignalBars, StatusDot } from "./signal";
import { cn } from "@/lib/utils";

const iconMap = {
  phone: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  watch: Watch,
  headphones: Headphones,
};

export function DeviceCard({ device, compact }: { device: Device; compact?: boolean }) {
  const Icon = iconMap[device.type];
  return (
    <article className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-white/20">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <StatusDot status={device.status} className="absolute -bottom-0.5 -right-0.5 ring-2 ring-card" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium">{device.userName}</p>
            {device.connected && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground">
                <Plug className="h-2.5 w-2.5" /> Live
              </span>
            )}
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {device.deviceName} · {device.lastSeen}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <SignalBars bars={device.signalBars} />
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Battery className="h-3 w-3" />
            {device.battery}%
          </div>
        </div>
      </div>
      {!compact && (
        <div className="mt-3 flex items-center gap-2">
          <button className={cn(
            "flex-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors",
            device.connected ? "bg-muted text-foreground hover:bg-accent" : "bg-primary text-primary-foreground hover:opacity-90",
          )}>
            {device.connected ? "Open Chat" : "Connect"}
          </button>
          <button className="rounded-xl border border-border px-3 py-2 text-xs text-muted-foreground hover:bg-muted">
            Info
          </button>
        </div>
      )}
    </article>
  );
}