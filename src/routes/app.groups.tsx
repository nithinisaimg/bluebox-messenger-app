import { createFileRoute } from "@tanstack/react-router";
import { Plus, Users, Bluetooth } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { groups } from "@/lib/mock-data";

export const Route = createFileRoute("/app/groups")({
  head: () => ({
    meta: [
      { title: "Groups · BlueBox" },
      { name: "description", content: "Mesh group conversations over Bluetooth." },
      { property: "og:title", content: "Groups · BlueBox" },
      { property: "og:description", content: "Mesh group conversations over Bluetooth." },
    ],
  }),
  component: GroupsScreen,
});

function GroupsScreen() {
  return (
    <div className="relative px-6 pt-2">
      <ScreenHeader eyebrow="Mesh · Groups" title="Groups" subtitle={<span>{groups.length} groups · 36 online</span>} />

      <ul className="flex flex-col gap-4">
        {groups.map((g, i) => (
          <li key={g.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
            <article className="press rounded-card border border-border bg-card p-4 shadow-e1 hover:border-white/20 hover:shadow-e2">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {g.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium">{g.name}</p>
                    <Bluetooth className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{g.last}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-[10px] text-muted-foreground">{g.time}</span>
                  {g.unread ? (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-semibold text-black">
                      {g.unread}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3 w-3" /> {g.members} members
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.15_150)]" /> {g.online} online
                </span>
                <span>Pinned · Media · Files</span>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <button
        className="press focus-ring fixed bottom-28 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e4 hover:scale-[1.03]"
        aria-label="Create group"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}