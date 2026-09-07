import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, RotateCw, Bluetooth, Smartphone } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { DeviceCard } from "@/components/bluebox/device-card";
import { useBluetooth } from "@/services/bluetooth/useBluetooth";
import { useIdentity } from "@/services/identity/useIdentity";

export const Route = createFileRoute("/app/nearby")({
  head: () => ({
    meta: [
      { title: "Nearby Devices · BlueBox" },
      {
        name: "description",
        content: "Discover BlueBox users near you over Bluetooth.",
      },
      { property: "og:title", content: "Nearby Devices · BlueBox" },
      {
        property: "og:description",
        content: "Discover BlueBox users near you over Bluetooth.",
      },
    ],
  }),
  component: NearbyScreen,
});

function NearbyScreen() {
  const { devices, isScanning, scanDevices, error } = useBluetooth();
  const { identity } = useIdentity();
  const [searchQuery, setSearchQuery] = useState("");
  const [lastScanTime, setLastScanTime] = useState<string>("Not scanned yet");

  async function scanAgain() {
    await scanDevices();
    setLastScanTime(new Date().toLocaleTimeString());
  }

  const connectedDevice = devices.find((device) => device.connected);

  const nearbyDevices = devices.filter((device) => {
    const query = searchQuery.trim().toLowerCase();

    if (device.connected) return false;
    if (!query) return true;

    return (
      device.deviceName.toLowerCase().includes(query) ||
      device.userName.toLowerCase().includes(query) ||
      device.address.toLowerCase().includes(query)
    );
  });

  const recentDevices = devices.slice(0, 3);

  return (
    <div className="relative w-full max-w-full overflow-x-hidden px-4 sm:px-6 pb-28 pt-2">
      <ScreenHeader
        eyebrow={isScanning ? "Bluetooth · Scanning" : "Bluetooth · Ready"}
        title="Nearby Devices"
        subtitle={
          <span>
            {devices.length} devices within range ·{" "}
            {isScanning ? "scanning now" : "updated just now"}
          </span>
        }
        actions={
          <button
            onClick={scanAgain}
            disabled={isScanning}
            className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground disabled:opacity-60"
            aria-label="Refresh"
          >
            <RotateCw className={isScanning ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
          </button>
        }
      />

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search nearby devices..."
          className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
        />
      </div>

      <MyDeviceCard
        displayName={identity?.displayName || "BlueBox User"}
        bluetoothName={identity?.bluetoothName || "BlueBox device"}
        status={identity?.status || "Available offline"}
      />

      <ScanPulse isScanning={isScanning} />

      <DebugPanel
        devicesFound={devices.length}
        isScanning={isScanning}
        lastScanTime={lastScanTime}
        error={error}
      />

      {connectedDevice && (
        <Section title="Currently Connected">
          <DeviceCard device={connectedDevice} />
        </Section>
      )}

      <Section title="Nearby">
        {nearbyDevices.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            {nearbyDevices.slice(0, 6).map((device, index) => (
              <div
                key={device.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <DeviceCard device={device} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyNearby isScanning={isScanning} />
        )}
      </Section>

      {recentDevices.length > 0 && (
        <Section title="Recently Seen">
          <div className="flex flex-col gap-2.5">
            {recentDevices.map((device) => (
              <DeviceCard key={device.id} device={device} compact />
            ))}
          </div>
        </Section>
      )}

      <button
        onClick={scanAgain}
        disabled={isScanning}
        className="fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-2xl transition-transform hover:scale-[1.02] disabled:opacity-70"
        aria-label="Scan again"
      >
        <Bluetooth className="h-4 w-4" />
        {isScanning ? "Scanning..." : "Scan Again"}
      </button>
    </div>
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
    <section className="mb-5 rounded-2xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted">
            <Smartphone className="h-5 w-5" strokeWidth={1.5} />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              My Device
            </p>
            <h2 className="truncate text-sm font-medium">{displayName}</h2>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          Ready
        </span>
      </div>

      <div className="rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground">
        <p className="truncate">{bluetoothName}</p>
        <p className="mt-1 truncate">{status}</p>
      </div>
    </section>
  );
}

function DebugPanel({
  devicesFound,
  isScanning,
  lastScanTime,
  error,
}: {
  devicesFound: number;
  isScanning: boolean;
  lastScanTime: string;
  error?: string | null;
}) {
  return (
    <section className="mb-6 rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium text-foreground">Bluetooth Debug</span>
        <span>{isScanning ? "Scanning" : "Ready"}</span>
      </div>

      <div className="space-y-1">
        <p>Devices found: {devicesFound}</p>
        <p>Last scan: {lastScanTime}</p>
        <p>Status: {isScanning ? "Scanning..." : "Ready"}</p>
        {error && <p className="text-red-400">Error: {error}</p>}
      </div>
    </section>
  );
}

function EmptyNearby({ isScanning }: { isScanning: boolean }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center shadow-e1">
      <Bluetooth className="mx-auto mb-3 h-6 w-6 text-white/70 animate-pulse" />
      <p className="text-sm font-medium">
        {isScanning ? "Scanning for nearby devices…" : "No devices found in range"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground max-w-xs mx-auto">
        Make sure Bluetooth is turned on and other devices have BlueBox open within range.
      </p>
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

function ScanPulse({ isScanning }: { isScanning: boolean }) {
  return (
    <div className="relative mb-5 h-40 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background">
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={
            isScanning
              ? "absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse"
              : "absolute h-24 w-24 rounded-full border border-white/10"
          }
        />
        <span
          className={
            isScanning
              ? "absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:0.7s]"
              : "absolute h-32 w-32 rounded-full border border-white/5"
          }
        />
        <span
          className={
            isScanning
              ? "absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:1.4s]"
              : "absolute h-40 w-40 rounded-full border border-white/5"
          }
        />

        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
          <Bluetooth className="h-6 w-6" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-3 text-center text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
        {isScanning ? "Scanning · BLE nearby" : "Ready · Tap scan again"}
      </div>
    </div>
  );
}
