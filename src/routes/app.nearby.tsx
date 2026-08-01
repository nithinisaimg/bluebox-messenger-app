import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, RotateCw, Bluetooth, Radar } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { DeviceCard } from "@/components/bluebox/device-card";
import { EmptyState } from "@/components/bluebox/empty-state";
import { useBluetooth } from "@/services/bluetooth/useBluetooth";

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
  const { devices, isScanning, error, scanDevices, connectDevice } =
    useBluetooth();
  const [lastScanAt, setLastScanAt] = useState<string>("Not scanned yet");

  const connectedDevice = devices.find((device) => device.connected);
  const nearbyDevices = devices.filter((device) => !device.connected);
  const recentDevices = devices.slice(0, 3);

  async function handleScan() {
    await scanDevices();
    setLastScanAt(new Date().toLocaleTimeString());
  }

  return (
    <div className="relative px-6 pt-2">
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
            onClick={handleScan}
            disabled={isScanning}
            className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground disabled:opacity-50"
            aria-label="Refresh"
          >
            <RotateCw
              className={isScanning ? "h-4 w-4 animate-spin" : "h-4 w-4"}
            />
          </button>
        }
      />

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Search nearby devices..."
          className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
        />
      </div>

      <ScanPulse isScanning={isScanning} />

      <DebugPanel
        devicesFound={devices.length}
        isScanning={isScanning}
        lastScanAt={lastScanAt}
        error={error}
      />

      {error && (
        <div className="mb-6 rounded-card border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      )}

      {connectedDevice && (
        <Section title="Currently Connected">
          <DeviceCard device={connectedDevice} />
        </Section>
      )}

      <Section title="Nearby">
        {nearbyDevices.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            {nearbyDevices.slice(0, 8).map((device, index) => (
              <div
                key={device.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <DeviceCard device={device} onConnect={connectDevice} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Radar className="h-6 w-6" strokeWidth={1.5} />}
            title={isScanning ? "Scanning nearby devices" : "No devices found"}
            description={
              isScanning
                ? "Keep Bluetooth enabled while BlueBox listens for nearby BLE devices."
                : "Keep Bluetooth on and tap Scan Again. Phones will appear reliably later when BlueBox advertising is added."
            }
          />
        )}
      </Section>

      {recentDevices.length > 0 && (
        <Section title="Recently Seen">
          <div className="flex flex-col gap-2.5">
            {recentDevices.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                compact
                onConnect={connectDevice}
              />
            ))}
          </div>
        </Section>
      )}

      <button
        onClick={handleScan}
        disabled={isScanning}
        className="fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-2xl transition-transform hover:scale-[1.02] disabled:opacity-60"
        aria-label="Scan again"
      >
        <Bluetooth className="h-4 w-4" />
        {isScanning ? "Scanning" : "Scan Again"}
      </button>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

function DebugPanel({
  devicesFound,
  isScanning,
  lastScanAt,
  error,
}: {
  devicesFound: number;
  isScanning: boolean;
  lastScanAt: string;
  error: string | null;
}) {
  return (
    <section className="mb-6 rounded-card border border-border bg-card p-4 text-xs text-muted-foreground">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium text-foreground">Scan Debug</p>
        <span className="rounded-full border border-border px-2 py-1">
          {isScanning ? "Running" : "Idle"}
        </span>
      </div>

      <div className="grid gap-2">
        <p>Devices found: {devicesFound}</p>
        <p>Last scan: {lastScanAt}</p>
        <p>Status: {isScanning ? "Scanning for BLE devices" : "Ready"}</p>
        {error && <p className="text-red-300">Error: {error}</p>}
      </div>
    </section>
  );
}

function ScanPulse({ isScanning }: { isScanning: boolean }) {
  return (
    <div className="relative mb-6 h-40 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background">
      <div className="absolute inset-0 flex items-center justify-center">
        {isScanning && (
          <>
            <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse" />
            <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:0.7s]" />
            <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:1.4s]" />
          </>
        )}

        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
          <Bluetooth className="h-6 w-6" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-3 text-center text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
        {isScanning ? "Scanning · 12s window" : "Ready · Tap Scan Again"}
      </div>
    </div>
  );
}