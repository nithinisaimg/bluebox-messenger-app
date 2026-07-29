import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bluetooth, Radar, FolderKey, Bell, Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/permissions")({
  head: () => ({
    meta: [
      { title: "Permissions · BlueBox" },
      { name: "description", content: "Grant Bluetooth and device permissions to start messaging offline with BlueBox." },
      { property: "og:title", content: "Permissions · BlueBox" },
      { property: "og:description", content: "Grant permissions to start messaging offline." },
    ],
  }),
  component: PermissionsScreen,
});

const perms = [
  { id: "bt", label: "Enable Bluetooth", desc: "Discover and pair with nearby devices.", icon: Bluetooth },
  { id: "nearby", label: "Nearby Device Permission", desc: "Detect other BlueBox users around you.", icon: Radar },
  { id: "file", label: "File Access", desc: "Send and receive photos, documents and voice notes.", icon: FolderKey },
  { id: "notif", label: "Notifications", desc: "Get alerts for messages and transfers.", icon: Bell },
];

function PermissionsScreen() {
  const [granted, setGranted] = useState<Record<string, boolean>>({});
  const allDone = perms.every((p) => granted[p.id]);

  return (
    <main className="min-h-dvh bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex max-w-md flex-col gap-8">
        <header className="animate-fade-up">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Setup</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Permissions</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            BlueBox works entirely offline over Bluetooth. Grant a few permissions so your device can talk to nearby peers.
          </p>
        </header>

        <ul className="flex flex-col gap-3">
          {perms.map((p, i) => {
            const on = !!granted[p.id];
            return (
              <li
                key={p.id}
                className="animate-fade-up rounded-2xl border border-border bg-card p-4"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <p.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.label}</p>
                    <p className="truncate text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  <button
                    onClick={() => setGranted((s) => ({ ...s, [p.id]: !s[p.id] }))}
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                      on
                        ? "border-transparent bg-primary text-primary-foreground"
                        : "border-border bg-transparent hover:bg-muted",
                    )}
                  >
                    {on ? (
                      <span className="flex items-center gap-1"><Check className="h-3 w-3" /> Granted</span>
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
            "group inline-flex items-center justify-between rounded-2xl px-5 py-4 text-sm font-medium transition-all",
            allDone
              ? "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)]"
              : "bg-muted text-muted-foreground",
          )}
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <p className="text-center text-[11px] text-muted-foreground">
          BlueBox never uploads your data. Everything stays on-device.
        </p>
      </div>
    </main>
  );
}