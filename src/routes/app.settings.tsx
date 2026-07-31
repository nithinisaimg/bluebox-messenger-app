import { createFileRoute } from "@tanstack/react-router";
import { Bluetooth, Bell, Palette, HardDrive, Shield, Info, ChevronRight, RadioTower, Zap, Eye } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/app/settings")({
  head: () => ({
    meta: [
      { title: "Settings · BlueBox" },
      { name: "description", content: "Configure Bluetooth, notifications, appearance, and privacy for BlueBox." },
      { property: "og:title", content: "Settings · BlueBox" },
      { property: "og:description", content: "Configure Bluetooth, notifications, appearance, and privacy." },
    ],
  }),
  component: SettingsScreen,
});

function SettingsScreen() {
  return (
    <div className="px-6 pt-2">
      <ScreenHeader eyebrow="Preferences" title="Settings" />

      <section className="mb-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-lg font-semibold">
            YO
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Your Profile</p>
            <p className="truncate text-xs text-muted-foreground">Nickname · BlueBox-You · edit profile</p>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
          <Stat label="Sent" value="1,284" />
          <Stat label="Received" value="963" />
          <Stat label="Shared" value="128" />
        </div>
      </section>

      <Group title="Bluetooth">
        <Row icon={Bluetooth} label="Enable Bluetooth" trailing={<Switch defaultChecked />} />
        <Row icon={Eye} label="Discoverable Mode" trailing={<Switch defaultChecked />} />
        <Row icon={RadioTower} label="Auto Reconnect" trailing={<Switch defaultChecked />} />
        <Row icon={Zap} label="Battery Saver" trailing={<Switch />} />
      </Group>

      <Group title="App">
        <Row icon={Bell} label="Notifications" trailing={<Switch defaultChecked />} />
        <Row icon={Palette} label="Theme" value="Dark" />
        <Row icon={HardDrive} label="Storage" value="1.2 GB used" />
      </Group>

      <Group title="About">
        <Row icon={Shield} label="Privacy & Encryption" />
        <Row icon={Info} label="About BlueBox" value="v0.9.2" />
      </Group>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-lg font-semibold">{value}</p>
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h2 className="mb-2 px-1 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{title}</h2>
      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {children}
      </div>
    </section>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  trailing,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <button className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-4 w-4" strokeWidth={1.6} />
      </div>
      <span className="flex-1 truncate text-sm">{label}</span>
      {trailing ?? (value ? <span className="text-xs text-muted-foreground">{value}</span> : <ChevronRight className="h-4 w-4 text-muted-foreground" />)}
    </button>
  );
}