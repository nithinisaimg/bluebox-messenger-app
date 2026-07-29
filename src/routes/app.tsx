import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { MessageSquare, Radar, Users, Files, Settings as SettingsIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

const tabs = [
  { to: "/app/chats", label: "Chats", icon: MessageSquare },
  { to: "/app/nearby", label: "Nearby", icon: Radar },
  { to: "/app/groups", label: "Groups", icon: Users },
  { to: "/app/files", label: "Files", icon: Files },
  { to: "/app/settings", label: "Settings", icon: SettingsIcon },
] as const;

function AppLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-xl flex-col bg-background text-foreground">
      <main className="flex-1 pb-24">
        <Outlet />
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-xl px-4 pb-4">
        <div className="glass flex items-center justify-between rounded-2xl px-2 py-2 shadow-2xl">
          {tabs.map((t) => {
            const active = pathname.startsWith(t.to);
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-[10px] font-medium transition-colors",
                  active ? "bg-white text-black" : "text-muted-foreground hover:text-foreground",
                )}
                aria-label={t.label}
              >
                <t.icon className="h-5 w-5" strokeWidth={1.6} />
                <span>{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}