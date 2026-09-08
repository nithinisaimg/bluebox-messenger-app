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
    <div className="relative mx-auto flex min-h-dvh w-full max-w-xl flex-col overflow-x-hidden bg-background text-foreground safe-top">
      <main className="w-full max-w-full flex-1 overflow-x-hidden pb-28">
        <Outlet />
      </main>
      <nav
        aria-label="Primary"
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 mx-auto max-w-xl px-4"
      >
        <div className="glass flex items-center justify-between rounded-sheet p-2 shadow-e4">
          {tabs.map((t) => {
            const active = pathname.startsWith(t.to);
            return (
              <Link
                key={t.to}
                to={t.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "press-pill focus-ring relative flex flex-1 flex-col items-center gap-1 rounded-btn px-2 py-2 text-[10px] font-medium transition-all duration-200",
                  active
                    ? "bg-white text-black font-semibold shadow-e2"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                )}
                aria-label={t.label}
              >
                <t.icon
                  className={cn(
                    "h-5 w-5 transition-transform duration-250 ease-out",
                    active ? "-translate-y-0.5 scale-110" : "scale-100",
                  )}
                  strokeWidth={active ? 2.2 : 1.6}
                />
                <span className="tracking-wide">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
