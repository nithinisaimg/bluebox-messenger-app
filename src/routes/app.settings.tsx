import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bluetooth,
  Bell,
  Palette,
  HardDrive,
  Shield,
  Info,
  ChevronRight,
  RadioTower,
  Zap,
  Eye,
  User,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { useIdentity } from "@/services/identity/useIdentity";

export const Route = createFileRoute("/app/settings")({
  head: () => ({
    meta: [
      { title: "Settings · BlueBox" },
      {
        name: "description",
        content:
          "Configure Bluetooth, notifications, appearance, and privacy for BlueBox.",
      },
      { property: "og:title", content: "Settings · BlueBox" },
      {
        property: "og:description",
        content: "Configure Bluetooth, notifications, appearance, and privacy.",
      },
    ],
  }),
  component: SettingsScreen,
});

function SettingsScreen() {
  const navigate = useNavigate();
  const { identity, isLoading } = useIdentity();

  return (
    <div className="px-6 pb-28 pt-2">
      <ScreenHeader
        eyebrow="Preferences"
        title="Settings"
        subtitle={<span>Bluetooth, privacy, storage and identity</span>}
      />

      <button
        type="button"
        onClick={() => navigate({ to: "/app/profile" })}
        className="mb-6 flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:bg-muted/40"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-sm font-medium">
          {identity?.displayName ? (
            identity.displayName.slice(0, 2).toUpperCase()
          ) : (
            <User className="h-5 w-5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {isLoading
              ? "Loading profile..."
              : identity?.displayName || "BlueBox User"}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {identity?.bluetoothName || "BlueBox device"} ·{" "}
            {identity?.status || "Available offline"}
          </p>
        </div>

        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </button>

      <Group title="Bluetooth">
        <Row
          icon={Bluetooth}
          label="Enable Bluetooth"
          trailing={<Switch defaultChecked />}
        />
        <Row icon={Eye} label="Discoverable Mode" trailing={<Switch />} />
        <Row icon={RadioTower} label="Device Visibility" value="Nearby only" />
        <Row
          icon={Zap}
          label="Auto Reconnect"
          trailing={<Switch defaultChecked />}
        />
      </Group>

      <Group title="Notifications">
        <Row
          icon={Bell}
          label="Message Alerts"
          trailing={<Switch defaultChecked />}
        />
        <Row
          icon={Bell}
          label="Transfer Updates"
          trailing={<Switch defaultChecked />}
        />
      </Group>

      <Group title="Appearance">
        <Row icon={Palette} label="Theme" value="System" />
      </Group>

      <Group title="Storage & Privacy">
        <Row icon={HardDrive} label="Storage Usage" value="128 MB" />
        <Row icon={Shield} label="Encryption" value="Ready for setup" />
        <Row icon={Info} label="About BlueBox" value="v0.9.2" />
      </Group>
    </div>
  );
}

function Group({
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
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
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
  icon: typeof Bluetooth;
  label: string;
  value?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 border-b border-border/70 px-4 py-4 text-left last:border-b-0"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
        <Icon className="h-4 w-4" strokeWidth={1.5} />
      </div>

      <span className="min-w-0 flex-1 truncate text-sm">{label}</span>

      {value && <span className="text-xs text-muted-foreground">{value}</span>}

      {trailing ?? <ChevronRight className="h-4 w-4 text-muted-foreground" />}
    </button>
  );
}