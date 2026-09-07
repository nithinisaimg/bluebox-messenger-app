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
  const Icon = iconMap[device.type];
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
        "press group rounded-card border border-border bg-card p-4 shadow-e1",
        "hover:border-white/20 hover:shadow-e2",
      )}
    >
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <StatusDot
            status={state === "connecting" ? "connecting" : device.status}
            className="absolute -bottom-0.5 -right-0.5 ring-2 ring-card"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium">{device.userName}</p>
            {state === "connected" && (
              <span className="animate-pop-in inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground">
                <Plug className="h-2.5 w-2.5" /> Live
              </span>
            )}
          </div>

          <p className="truncate text-xs text-muted-foreground">
            {device.deviceName} · {device.lastSeen}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <SignalBars bars={device.signalBars} animated={state === "connecting"} />
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Lock className="h-2.5 w-2.5" aria-hidden />
            <Battery className="h-3 w-3" aria-hidden />
            <span aria-label={`Battery ${device.battery} percent`}>{device.battery}%</span>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={connect}
            aria-busy={state === "connecting"}
            className={cn(
              "press focus-ring flex flex-1 items-center justify-center gap-2 rounded-btn px-3 py-2.5 text-xs font-medium",
              state === "connected"
                ? "bg-muted text-foreground hover:bg-accent"
                : "bg-primary text-primary-foreground hover:opacity-90",
              state === "connecting" && "opacity-80",
            )}
          >
            {state === "connecting" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {state === "connecting"
              ? "Connecting…"
              : state === "connected"
                ? "Open Chat"
                : "Connect"}
          </button>

          <button className="press focus-ring rounded-btn border border-border px-3 py-2.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
            Info
          </button>
        </div>
      )}
    </article>
  );
}
