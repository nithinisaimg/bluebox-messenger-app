import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, RotateCw, Bluetooth, Smartphone, Radio, Sparkles, Filter, ChevronDown, ChevronUp } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { DeviceCard } from "@/components/bluebox/device-card";
import { BluetoothRadar } from "@/components/bluebox/bluetooth-radar";
import { useBluetooth } from "@/services/bluetooth/useBluetooth";
import { useIdentity } from "@/services/identity/useIdentity";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/nearby")({
  head: () => ({
    meta: [
      { title: "Nearby Devices · BlueBox" },
      {
        name: "description",
        content: "Discover BlueBox users and nearby Bluetooth devices in real-time.",
      },
      { property: "og:title", content: "Nearby Devices · BlueBox" },
      {
        property: "og:description",
        content: "Discover BlueBox users and nearby Bluetooth devices in real-time.",
      },
    ],
  }),
  component: NearbyScreen,
});

type FilterCategory = "all" | "peers" | "phones" | "audio";

function NearbyScreen() {
  const { devices, isScanning, scanDevices, connectDevice, error } = useBluetooth();
  const { identity } = useIdentity();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [lastScanTime, setLastScanTime] = useState<string>("Active now");
  const [showDebug, setShowDebug] = useState(false);

  async function scanAgain() {
    await scanDevices();
    setLastScanTime(new Date().toLocaleTimeString());
  }

  const connectedDevice = devices.find((device) => device.connected);

  // Filter devices by search query & category
  const filteredDevices = devices.filter((device) => {
    if (device.connected) return false;

    // Search query filter
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const matches =
        device.deviceName.toLowerCase().includes(query) ||
        device.userName.toLowerCase().includes(query) ||
        device.address.toLowerCase().includes(query);
      if (!matches) return false;
    }

    // Category filter
    if (activeFilter === "peers") return device.isBlueBox;
    if (activeFilter === "phones") return device.type === "phone" || device.type === "laptop" || device.type === "tablet";
    if (activeFilter === "audio") return device.type === "headphones" || device.type === "watch";
    return true;
  });

  const peerCount = devices.filter((d) => !d.connected && d.isBlueBox).length;
  const phoneCount = devices.filter((d) => !d.connected && (d.type === "phone" || d.type === "laptop" || d.type === "tablet")).length;
  const audioCount = devices.filter((d) => !d.connected && (d.type === "headphones" || d.type === "watch")).length;

  return (
    <div className="relative w-full max-w-full overflow-x-hidden px-4 sm:px-6 pb-28 pt-2">
      <ScreenHeader
        eyebrow={isScanning ? "Bluetooth · Scanning" : "Bluetooth · Ready"}
        title="Nearby Devices"
        subtitle={
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className={cn("absolute inline-flex h-full w-full rounded-full bg-white opacity-60", isScanning && "animate-ping")} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span>
              {devices.length} {devices.length === 1 ? "device" : "devices"} with Bluetooth ON ·{" "}
              {isScanning ? "scanning now" : "in range"}
            </span>
          </span>
        }
        actions={
          <button
            onClick={scanAgain}
            disabled={isScanning}
            className="press-pill rounded-full border border-border bg-card p-2 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-60 shadow-e1"
            aria-label="Refresh scan"
          >
            <RotateCw className={cn("h-4 w-4", isScanning && "animate-spin text-foreground")} />
          </button>
        }
      />

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search devices with Bluetooth ON..."
          className="w-full rounded-2xl border border-border bg-card py-2.5 pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
        />
      </div>

      {/* Local Device Info Card */}
      <MyDeviceCard
        displayName={identity?.displayName || "BlueBox User"}
        bluetoothName={identity?.bluetoothName || "BlueBox device"}
        status={identity?.status || "Available offline"}
      />

      {/* Obsidian Monochrome Radar Scanning Animation */}
      <BluetoothRadar
        isScanning={isScanning}
        devicesFound={devices.length}
        onScanAgain={scanAgain}
      />

      {/* Currently Connected Device (if any) */}
      {connectedDevice && (
        <Section title="Currently Connected">
          <DeviceCard device={connectedDevice} onConnect={connectDevice} />
        </Section>
      )}

      {/* Discovered Devices Header & Filter Tabs */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Devices Found With Bluetooth ON
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-mono text-foreground">
            <Radio className="h-2.5 w-2.5 text-foreground animate-pulse" />
            {devices.length}
          </span>
        </div>

        {error && (
          <span className="text-[11px] text-destructive truncate max-w-[140px]">{error}</span>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="mb-4 flex items-center gap-1.5 overflow-x-auto scrollbar-hidden pb-1">
        <FilterTab
          active={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          label="All Devices"
          count={devices.length}
        />
        <FilterTab
          active={activeFilter === "peers"}
          onClick={() => setActiveFilter("peers")}
          label="BlueBox Peers"
          count={peerCount}
          highlight
        />
        <FilterTab
          active={activeFilter === "phones"}
          onClick={() => setActiveFilter("phones")}
          label="Phones & PCs"
          count={phoneCount}
        />
        <FilterTab
          active={activeFilter === "audio"}
          onClick={() => setActiveFilter("audio")}
          label="Audio & Wearables"
          count={audioCount}
        />
      </div>

      {/* Devices List */}
      <section className="mb-6">
        {filteredDevices.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            {filteredDevices.map((device, index) => (
              <div
                key={device.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 35}ms` }}
              >
                <DeviceCard device={device} onConnect={connectDevice} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyNearby
            isScanning={isScanning}
            hasQuery={Boolean(searchQuery)}
            activeFilter={activeFilter}
            onScanAgain={scanAgain}
          />
        )}
      </section>

      {/* Collapsible Diagnostic & Debug details */}
      <div className="mb-6">
        <button
          onClick={() => setShowDebug((prev) => !prev)}
          className="press flex w-full items-center justify-between rounded-xl border border-border/60 bg-card/40 px-3.5 py-2.5 text-xs text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
        >
          <span className="flex items-center gap-2">
            <Radio className="h-3 w-3 text-muted-foreground" />
            Bluetooth Diagnostic Info
          </span>
          {showDebug ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        {showDebug && (
          <div className="mt-2 rounded-xl border border-border bg-card p-3 text-[11px] text-muted-foreground animate-fade-up space-y-1">
            <p>Active Radio: 2.4 GHz Bluetooth LE</p>
            <p>Devices Detected: {devices.length}</p>
            <p>BlueBox Mesh Peers: {peerCount}</p>
            <p>Last Scan Sweep: {lastScanTime}</p>
            <p>Scanner Status: {isScanning ? "Actively sweeping frequencies..." : "Standby"}</p>
            {error && <p className="text-destructive font-medium">Error: {error}</p>}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={scanAgain}
        disabled={isScanning}
        className="press fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-e4 transition-all hover:scale-[1.03] disabled:opacity-70"
        aria-label="Scan again"
      >
        <Bluetooth className={cn("h-4 w-4", isScanning && "animate-pulse")} />
        <span>{isScanning ? "Scanning BLE…" : "Scan Again"}</span>
      </button>
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
  count,
  highlight,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  highlight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "press-pill flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
        active
          ? "border border-white/20 bg-white text-black font-semibold shadow-e1"
          : "border border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
          active
            ? "bg-black/15 text-black"
            : highlight
              ? "bg-white/10 text-foreground"
              : "bg-muted text-muted-foreground",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function MyDeviceCard({
  displayName,
  bluetoothName,
  status,
}: {
  displayName: string;
  bluetoothName: string;
  status: string;
}) {
  return (
    <section className="mb-5 rounded-2xl border border-border bg-card p-4 shadow-e1">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-muted text-foreground">
            <Smartphone className="h-5 w-5" strokeWidth={1.6} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground font-medium">
              My Device · Broadcasting
            </p>
            <h2 className="truncate text-sm font-medium text-foreground">{displayName}</h2>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
          Ready
        </span>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-muted/40 p-3 text-xs text-muted-foreground">
        <div className="truncate pr-2">
          <p className="truncate font-medium text-foreground">{bluetoothName}</p>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{status}</p>
        </div>
        <span className="shrink-0 rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          BLE Visible
        </span>
      </div>
    </section>
  );
}

function EmptyNearby({
  isScanning,
  hasQuery,
  activeFilter,
  onScanAgain,
}: {
  isScanning: boolean;
  hasQuery: boolean;
  activeFilter: FilterCategory;
  onScanAgain: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center shadow-e1">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-muted text-foreground">
        <Bluetooth className={cn("h-6 w-6", isScanning && "animate-pulse")} />
      </div>
      <p className="text-sm font-medium text-foreground">
        {isScanning
          ? "Scanning 2.4 GHz Bluetooth spectrum…"
          : hasQuery
            ? "No matching Bluetooth devices found"
            : activeFilter !== "all"
              ? "No devices found in this category"
              : "No Bluetooth devices found in range"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground max-w-xs mx-auto">
        {isScanning
          ? "Looking for broadcasting phones, computers, audio accessories, and BlueBox peers."
          : "Make sure other devices have their Bluetooth turned ON and are within ~10-15 meters."}
      </p>

      {!isScanning && (
        <button
          onClick={onScanAgain}
          className="press-pill mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-4 py-2 text-xs font-medium text-foreground hover:bg-accent shadow-e1"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>Rescan Spectrum</span>
        </button>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

