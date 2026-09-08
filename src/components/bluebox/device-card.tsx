import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Battery,
  Laptop,
  Smartphone,
  Tablet,
  Watch,
  Headphones,
  Plug,
  Lock,
  Loader2,
  Bluetooth,
  Radio,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import type { BluetoothDevice } from "@/services/bluetooth/BluetoothTypes";
import { chatStore } from "@/services/chat/chatStore";
import { SignalBars, StatusDot } from "./signal";
import { cn } from "@/lib/utils";

const iconMap = {
  phone: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  watch: Watch,
  headphones: Headphones,
};

export function DeviceCard({
  device,
  compact,
  onConnect,
}: {
  device: BluetoothDevice;
  compact?: boolean;
  onConnect?: (deviceId: string) => Promise<void>;
}) {
  const navigate = useNavigate();
  const Icon = iconMap[device.type] || Smartphone;
  const [showInfo, setShowInfo] = useState(false);
  const [state, setState] = useState<"idle" | "connecting" | "connected">(
    device.connected ? "connected" : "idle",
  );

  const connect = async () => {
    if (state === "connecting") return;

    if (state === "connected") {
      const chat = chatStore.createChat({
        id: device.id,
        name: device.userName,
        peerId: device.id,
      });
      navigate({ to: "/chat/$id", params: { id: chat.id } });
      return;
    }

    setState("connecting");

    try {
      await onConnect?.(device.id);

      setState("connected");
      toast.success("Device connected", {
        description: `Connected to ${device.userName}`,
      });
      const chat = chatStore.createChat({
        id: device.id,
        name: device.userName,
        peerId: device.id,
      });
      navigate({ to: "/chat/$id", params: { id: chat.id } });
    } catch (error) {
      setState("idle");
      toast.error("Connection failed", {
        description: error instanceof Error ? error.message : "Unable to connect to device.",
      });
    }
  };

  return (
    <article
      className={cn(
        "press group relative rounded-card border border-border bg-card p-4 shadow-e1 transition-all",
        "hover:border-white/25 hover:shadow-e2",
        device.isBlueBox && "border-white/20",
      )}
    >
      <div className="flex items-center gap-3.5">
        <div className="relative shrink-0">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl bg-muted transition-transform duration-300 group-hover:scale-105",
              device.isBlueBox && "border border-white/20 bg-white/5 text-foreground",
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={1.6} />
          </div>
          <StatusDot
            status={state === "connecting" ? "connecting" : device.status}
            className="absolute -bottom-0.5 -right-0.5 ring-2 ring-card"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <p className="truncate text-sm font-medium text-foreground">{device.userName}</p>

            {/* Monochrome Bluetooth ON Badge */}
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[9px] font-medium text-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              Bluetooth ON
            </span>

            {device.isBlueBox && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-1.5 py-0.5 text-[9px] font-medium text-foreground">
                <Sparkles className="h-2.5 w-2.5 text-muted-foreground" /> Peer
              </span>
            )}

            {state === "connected" && (
              <span className="animate-pop-in inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/40 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-emerald-300">
                <Plug className="h-2.5 w-2.5" /> Live
              </span>
            )}
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <span className="truncate">{device.deviceName}</span>
            <span>·</span>
            {device.distanceEstimate && (
              <>
                <span className="font-mono text-[11px] text-foreground/80">{device.distanceEstimate}</span>
                <span>·</span>
              </>
            )}
            <span>{device.lastSeen}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <SignalBars bars={device.signalBars} animated={state === "connecting"} />
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Lock className="h-2.5 w-2.5 text-muted-foreground" aria-hidden />
            <Battery className="h-3 w-3" aria-hidden />
            <span aria-label={`Battery ${device.battery} percent`}>{device.battery}%</span>
          </div>
        </div>
      </div>

      {showInfo && (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-[11px] text-muted-foreground animate-fade-up">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-muted-foreground/80">Bluetooth Address:</span>
              <p className="font-mono text-foreground">{device.address || "Unknown"}</p>
            </div>
            <div>
              <span className="text-muted-foreground/80">RF Signal (RSSI):</span>
              <p className="font-mono text-foreground">{device.rssi ? `${device.rssi} dBm` : "N/A"}</p>
            </div>
            <div>
              <span className="text-muted-foreground/80">Radio Spectrum:</span>
              <p className="font-mono text-foreground">{device.frequency || "2.4 GHz BLE"}</p>
            </div>
            <div>
              <span className="text-muted-foreground/80">Proximity:</span>
              <p className="font-mono text-foreground">{device.distanceEstimate || "Nearby"}</p>
            </div>
          </div>
        </div>
      )}

      {!compact && (
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={connect}
            aria-busy={state === "connecting"}
            className={cn(
              "press focus-ring flex flex-1 items-center justify-center gap-2 rounded-btn px-3 py-2.5 text-xs font-medium transition-all shadow-e1",
              state === "connected"
                ? "bg-muted text-foreground hover:bg-accent"
                : "bg-primary text-primary-foreground hover:opacity-90",
              state === "connecting" && "opacity-80",
            )}
          >
            {state === "connecting" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Connecting BLE…</span>
              </>
            ) : state === "connected" ? (
              <>
                <Plug className="h-3.5 w-3.5" />
                <span>Open Chat</span>
              </>
            ) : device.isBlueBox ? (
              <>
                <Bluetooth className="h-3.5 w-3.5" />
                <span>Connect & Chat</span>
              </>
            ) : (
              <>
                <Radio className="h-3.5 w-3.5" />
                <span>Pair / Connect</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowInfo((prev) => !prev)}
            className="press-pill focus-ring rounded-btn border border-border px-3.5 py-2.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {showInfo ? "Hide" : "Details"}
          </button>
        </div>
      )}
    </article>
  );
}
