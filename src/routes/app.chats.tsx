import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Plus, Pin } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { StatusDot } from "@/components/bluebox/signal";
import { chats } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/chats")({
  head: () => ({
    meta: [
      { title: "Chats · BlueBox" },
      { name: "description", content: "Your BlueBox conversations — offline over Bluetooth." },
      { property: "og:title", content: "Chats · BlueBox" },
      { property: "og:description", content: "Your BlueBox conversations — offline over Bluetooth." },
    ],
  }),
  component: ChatsScreen,
});

function ChatsScreen() {
  return (
    <div className="relative px-6 pt-2">
      <ScreenHeader
        eyebrow="Offline · Mesh"
        title="Chats"
        subtitle={<span>3 online · 7 conversations</span>}
        actions={
          <button className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground" aria-label="Search">
            <Search className="h-4 w-4" />
          </button>
        }
      />

      <ul className="flex flex-col gap-1">
        {chats.map((c, i) => (
          <li key={c.id} className="animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
            <Link
              to="/chat/$id"
              params={{ id: c.id }}
              className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-card"
            >
              <div className="relative">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {c.initials}
                </div>
                <StatusDot status={c.status} className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  {c.pinned && <Pin className="h-3 w-3 text-muted-foreground" />}
                </div>
                <p className={cn("truncate text-xs", c.typing ? "text-foreground" : "text-muted-foreground")}>
                  {c.typing ? "typing…" : c.last}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-[10px] text-muted-foreground">{c.time}</span>
                {c.unread ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-semibold text-black">
                    {c.unread}
                  </span>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <button
        className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform hover:scale-[1.03]"
        aria-label="New chat"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}