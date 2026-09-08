import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Users, Bluetooth, X } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { EmptyState } from "@/components/bluebox/empty-state";
import { useChatStore } from "@/services/chat/chatStore";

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
  const { groups, createGroup } = useChatStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupDesc, setGroupDesc] = useState("");

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) return;

    createGroup(groupName.trim(), groupDesc.trim() || undefined);
    setGroupName("");
    setGroupDesc("");
    setShowCreateModal(false);
  };

  return (
    <div className="relative w-full max-w-full overflow-x-hidden px-4 sm:px-6 pt-2">
      <ScreenHeader
        eyebrow="Mesh · Channels"
        title="Groups"
        subtitle={
          <span>
            {groups.length === 0
              ? "0 groups"
              : `${groups.length} mesh channel${groups.length === 1 ? "" : "s"}`}
          </span>
        }
      />

      {groups.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {groups.map((g, i) => (
            <li key={g.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <article className="press rounded-card border border-border bg-card p-4 shadow-e1 hover:border-white/20 hover:shadow-e2">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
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
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3 w-3" /> {g.members}{" "}
                    {g.members === 1 ? "member" : "members"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.15_150)]" />{" "}
                    {g.online} online
                  </span>
                  <span>Mesh Broadcast</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<Users className="h-8 w-8 text-white/80" />}
          title="No Mesh Groups Yet"
          description="Create an offline mesh channel to broadcast messages to all nearby BlueBox peers simultaneously."
          primary={
            <button
              onClick={() => setShowCreateModal(true)}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground shadow-e1 hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              <span>Create First Group</span>
            </button>
          }
        />
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCreateModal(true)}
        className="press focus-ring fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e4 hover:scale-[1.03]"
        aria-label="Create group"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Create Group Modal Dialog */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-sm rounded-card border border-border bg-card p-6 shadow-e4 animate-modal-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">Create Mesh Group</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="press-pill rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateGroup} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Group Name</label>
                <input
                  type="text"
                  autoFocus
                  placeholder="e.g. Field Team, Camp Mesh, Room 402"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Description (optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Offline coordination without cell service"
                  value={groupDesc}
                  onChange={(e) => setGroupDesc(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="press rounded-xl px-4 py-2 text-xs font-medium text-muted-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!groupName.trim()}
                  className="press rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-50"
                >
                  Create Channel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
