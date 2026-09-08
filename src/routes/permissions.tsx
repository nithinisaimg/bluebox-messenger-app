import { createFileRoute, Link } from "@tanstack/react-router";
import { Bluetooth, Radar, FolderKey, Bell, Check, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/services/permissions/usePermissions";
import type { PermissionKey } from "@/services/permissions/PermissionService";

export const Route = createFileRoute("/permissions")({
  head: () => ({
    meta: [
      { title: "Permissions · BlueBox" },
      {
        name: "description",
        content: "Grant Bluetooth and device permissions to start messaging offline with BlueBox.",
      },
      { property: "og:title", content: "Permissions · BlueBox" },
      { property: "og:description", content: "Grant permissions to start messaging offline." },
    ],
  }),
  component: PermissionsScreen,
});

const permissionsList: {
  id: PermissionKey;
  label: string;
  desc: string;
  icon: typeof Bluetooth;
}[] = [
  {
    id: "bluetooth",
    label: "Enable Bluetooth",
    desc: "Turn on Bluetooth so BlueBox can connect to nearby devices.",
    icon: Bluetooth,
  },
  {
    id: "nearby",
    label: "Verify Nearby Access",
    desc: "Allow BlueBox to scan for nearby Bluetooth devices.",
    icon: Radar,
  },
  {
    id: "files",
    label: "File Access",
    desc: "Allow BlueBox to send and receive files when sharing.",
    icon: FolderKey,
  },
  {
    id: "notifications",
    label: "Notifications",
    desc: "Get alerts for messages, transfers, and connection updates.",
    icon: Bell,
  },
];

function PermissionsScreen() {
  const { permissions, allGranted, isRequesting, requestPermission } = usePermissions();

  return (
    <main className="min-h-dvh w-full max-w-full overflow-x-hidden bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex max-w-md flex-col gap-8">
        <header className="animate-fade-up">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Setup</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Permissions</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            BlueBox works entirely offline over Bluetooth. Grant a few permissions so your device
            can talk to nearby peers.
          </p>
        </header>

        <ul className="flex flex-col gap-3">
          {permissionsList.map((permission, index) => {
            const granted = permissions[permission.id];
            const loading = isRequesting === permission.id;
            const Icon = permission.icon;

            return (
              <li
                key={permission.id}
                className="animate-fade-up press-card rounded-2xl border border-border bg-card p-4 shadow-e1 hover:border-white/20"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{permission.label}</p>
                    <p className="truncate text-xs text-muted-foreground">{permission.desc}</p>
                  </div>

                  <button
                    onClick={() => requestPermission(permission.id)}
                    disabled={loading || granted}
                    className={cn(
                      "press-pill shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-70",
                      granted
                        ? "border-transparent bg-primary text-primary-foreground shadow-e1"
                        : "border-border bg-transparent hover:bg-muted text-foreground",
                    )}
                  >
                    {loading ? (
                      <span className="flex items-center gap-1">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Asking
                      </span>
                    ) : granted ? (
                      <span className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 animate-check-spring" />
                        Granted
                      </span>
                    ) : (
                      "Grant"
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <Link
          to="/app/nearby"
          className={cn(
            "group press focus-ring inline-flex items-center justify-between rounded-2xl px-5 py-4 text-sm font-medium transition-all",
            allGranted
              ? "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] hover:shadow-e4"
              : "bg-muted text-muted-foreground pointer-events-none opacity-60",
          )}
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>

        <p className="text-center text-[11px] text-muted-foreground">
          BlueBox never uploads your data. Everything stays on-device.
        </p>
      </div>
    </main>
  );
}
