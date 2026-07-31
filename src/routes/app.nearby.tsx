import { createFileRoute } from "@tanstack/react-router";
import { Search, RotateCw, Bluetooth } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { DeviceCard } from "@/components/bluebox/device-card";
<<<<<<< HEAD
import { useBluetooth } from "@/services/bluetooth/useBluetooth";
=======
import { devices, connectedDevice, recentDevices } from "@/lib/mock-data";
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc

export const Route = createFileRoute("/app/nearby")({
  head: () => ({
    meta: [
      { title: "Nearby Devices · BlueBox" },
<<<<<<< HEAD
      {
        name: "description",
        content: "Discover BlueBox users near you over Bluetooth.",
      },
      { property: "og:title", content: "Nearby Devices · BlueBox" },
      {
        property: "og:description",
        content: "Discover BlueBox users near you over Bluetooth.",
      },
=======
      { name: "description", content: "Discover BlueBox users near you over Bluetooth." },
      { property: "og:title", content: "Nearby Devices · BlueBox" },
      { property: "og:description", content: "Discover BlueBox users near you over Bluetooth." },
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
    ],
  }),
  component: NearbyScreen,
});

function NearbyScreen() {
<<<<<<< HEAD
  const { devices, isScanning, scanDevices } = useBluetooth();

  const connectedDevice = devices.find((device) => device.connected);
  const nearbyDevices = devices.filter((device) => !device.connected);
  const recentDevices = devices.slice(0, 3);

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
            onClick={scanDevices}
            className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground"
            aria-label="Refresh"
          >
            <RotateCw
              className={isScanning ? "h-4 w-4 animate-spin" : "h-4 w-4"}
            />
=======
  return (
    <div className="relative px-6 pt-2">
      <ScreenHeader
        eyebrow="Bluetooth · Scanning"
        title="Nearby Devices"
        subtitle={<span>{devices.length} devices within range · updated just now</span>}
        actions={
          <button className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground" aria-label="Refresh">
            <RotateCw className="h-4 w-4" />
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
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

      <ScanPulse />

<<<<<<< HEAD
      {connectedDevice && (
        <Section title="Currently Connected">
          <DeviceCard device={connectedDevice} />
        </Section>
      )}

      <Section title="Nearby">
        <div className="flex flex-col gap-2.5">
          {nearbyDevices.slice(0, 4).map((device, index) => (
            <div
              key={device.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <DeviceCard device={device} />
=======
      <Section title="Currently Connected">
        <DeviceCard device={connectedDevice} />
      </Section>

      <Section title="Nearby">
        <div className="flex flex-col gap-2.5">
          {devices.filter((d) => !d.connected).slice(0, 4).map((d, i) => (
            <div key={d.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <DeviceCard device={d} />
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
            </div>
          ))}
        </div>
      </Section>

      <Section title="Recently Seen">
        <div className="flex flex-col gap-2.5">
<<<<<<< HEAD
          {recentDevices.map((device) => (
            <DeviceCard key={device.id} device={device} compact />
=======
          {recentDevices.map((d) => (
            <DeviceCard key={d.id} device={d} compact />
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
          ))}
        </div>
      </Section>

      <button
<<<<<<< HEAD
        onClick={scanDevices}
=======
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
        className="fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-2xl transition-transform hover:scale-[1.02]"
        aria-label="Scan again"
      >
        <Bluetooth className="h-4 w-4" /> Scan Again
      </button>
    </div>
  );
}

<<<<<<< HEAD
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
=======
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{title}</h2>
>>>>>>> 62d34c02ff6bdffe96011f127a55b3dbc53ef7dc
      {children}
    </section>
  );
}

function ScanPulse() {
  return (
    <div className="relative mb-6 h-40 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background">
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse" />
        <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:0.7s]" />
        <span className="absolute h-24 w-24 rounded-full border border-white/10 animate-bt-pulse [animation-delay:1.4s]" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
          <Bluetooth className="h-6 w-6" strokeWidth={1.5} />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-3 text-center text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
        Scanning · 8m radius
      </div>
    </div>
  );
}