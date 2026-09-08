import { Bluetooth, Radio, RefreshCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface BluetoothRadarProps {
  isScanning: boolean;
  devicesFound: number;
  onScanAgain?: () => void;
  className?: string;
}

// Fixed radar blip positions around the concentric grid to represent detected RF signals
const RADAR_BLIP_COORDINATES = [
  { top: "26%", left: "68%", delay: "0s" },
  { top: "62%", left: "75%", delay: "0.4s" },
  { top: "72%", left: "32%", delay: "0.9s" },
  { top: "34%", left: "24%", delay: "1.3s" },
  { top: "18%", left: "42%", delay: "0.7s" },
  { top: "54%", left: "20%", delay: "1.6s" },
];

export function BluetoothRadar({
  isScanning,
  devicesFound,
  onScanAgain,
  className,
}: BluetoothRadarProps) {
  // Show active blips up to devicesFound count (max 6 displayed on radar grid)
  const activeBlipsCount = Math.min(devicesFound, RADAR_BLIP_COORDINATES.length);

  return (
    <div
      className={cn(
        "relative mb-6 overflow-hidden rounded-3xl border border-white/10",
        "bg-gradient-to-b from-[#151517] via-[#101012] to-[#09090b]",
        "shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      {/* Monochrome ambient radial background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

      {/* Top HUD Status Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 py-3 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span
              className={cn(
                "absolute inline-flex h-full w-full rounded-full bg-white opacity-60",
                isScanning && "animate-ping",
              )}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <span className="font-mono font-medium uppercase tracking-[0.22em] text-foreground">
            {isScanning ? "BLE Scanner Active" : "Radar Standby"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            2.4 GHz ISM
          </span>
          {onScanAgain && (
            <button
              onClick={onScanAgain}
              disabled={isScanning}
              className="press-pill flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-50"
              title="Rescan spectrum"
              aria-label="Rescan Bluetooth spectrum"
            >
              <RefreshCw className={cn("h-3 w-3", isScanning && "animate-spin text-foreground")} />
            </button>
          )}
        </div>
      </div>

      {/* Central Radar Visualization Area */}
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden py-4">
        {/* Crosshair grid lines */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-px w-full max-w-[280px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="absolute h-full max-h-[220px] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        </div>

        {/* Concentric Monochromatic Radar Distance Rings */}
        <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.03)]" />
        <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute h-28 w-28 rounded-full border border-white/20" />

        {/* Monochromatic Sonar Waves when Scanning */}
        {isScanning && (
          <>
            <div className="pointer-events-none absolute h-24 w-24 rounded-full border border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.15)] animate-silver-sonar" />
            <div
              className="pointer-events-none absolute h-24 w-24 rounded-full border border-white/30 shadow-[0_0_25px_rgba(255,255,255,0.1)] animate-silver-sonar"
              style={{ animationDelay: "0.8s" }}
            />
            <div
              className="pointer-events-none absolute h-24 w-24 rounded-full border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.06)] animate-silver-sonar"
              style={{ animationDelay: "1.6s" }}
            />
          </>
        )}

        {/* 360-degree Rotating Silver/Monochrome Conical Radar Beam (Sweep) */}
        {isScanning && (
          <div className="pointer-events-none absolute h-56 w-56 overflow-hidden rounded-full animate-radar-sweep">
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 270deg, rgba(255, 255, 255, 0.03) 300deg, rgba(255, 255, 255, 0.16) 350deg, rgba(255, 255, 255, 0.65) 360deg)",
              }}
            />
            {/* Leading illuminated silver sweep needle */}
            <div className="absolute top-0 left-1/2 h-1/2 w-0.5 -translate-x-1/2 bg-gradient-to-t from-white/10 via-white/80 to-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
        )}

        {/* Detected Signal Blips (illuminated silver nodes on the radar) */}
        {RADAR_BLIP_COORDINATES.slice(0, activeBlipsCount).map((blip, index) => (
          <div
            key={index}
            className="absolute flex items-center justify-center transition-all duration-500 animate-fade-up"
            style={{
              top: blip.top,
              left: blip.left,
            }}
          >
            <span
              className="absolute h-4 w-4 rounded-full bg-white/20 animate-blip-silver"
              style={{ animationDelay: blip.delay }}
            />
            <span className="relative flex h-2.5 w-2.5 rounded-full border border-white bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
          </div>
        ))}

        {/* Center Frosted Obsidian Bluetooth Core Orb */}
        <div className="relative z-20 flex items-center justify-center">
          {/* Glass badge with monochromatic border and crisp Bluetooth glyph */}
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.6)] backdrop-blur-md">
            <Bluetooth
              className={cn(
                "h-7 w-7 text-foreground transition-transform duration-300",
                isScanning ? "animate-pulse scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" : "scale-100",
              )}
              strokeWidth={1.75}
            />
          </div>
        </div>
      </div>

      {/* Bottom HUD Information Bar */}
      <div className="relative z-10 flex flex-col gap-1 border-t border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Radio className={cn("h-3.5 w-3.5 text-foreground", isScanning && "animate-pulse")} />
          <span>
            {isScanning ? (
              <span className="text-foreground">
                Listening for active Bluetooth broadcasts…
              </span>
            ) : (
              <span>Bluetooth frequency sweep complete</span>
            )}
          </span>
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            <Sparkles className="h-3 w-3 text-muted-foreground" />
            <span>
              {devicesFound} {devicesFound === 1 ? "device" : "devices"} with Bluetooth ON
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
