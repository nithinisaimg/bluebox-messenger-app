import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Plus, Pin, MessageSquare, Radar, X, BellOff, ShieldCheck } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { StatusDot } from "@/components/bluebox/signal";
import { EmptyState } from "@/components/bluebox/empty-state";
import { UserAvatar } from "@/components/bluebox/user-avatar";
import { useChatStore } from "@/services/chat/chatStore";
import { useIdentity } from "@/services/identity/useIdentity";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/chats")({
  head: () => ({
    meta: [
      { title: "Chats · BlueBox" },
      { name: "description", content: "Your BlueBox conversations — offline over Bluetooth." },
      { property: "og:title", content: "Chats · BlueBox" },
      {
        property: "og:description",
        content: "Your BlueBox conversations — offline over Bluetooth.",
      },
    ],
  }),
  component: ChatsScreen,
});

function ChatsScreen() {
  const { chats, createChat } = useChatStore();
  const { identity } = useIdentity();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNewChatDialog, setShowNewChatDialog] = useState(false);
  const [peerNameInput, setPeerNameInput] = useState("");

  const sortedChats = [...chats].sort((a, b) => {
    const aPinned = a.settings?.pinned ?? a.pinned ?? false;
    const bPinned = b.settings?.pinned ?? b.pinned ?? false;
    if (aPinned && !bPinned) return -1;
    if (!aPinned && bPinned) return 1;
    return 0;
  });

  const filteredChats = sortedChats.filter((c) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    const primary = (c.settings?.customNickname || "").toLowerCase();
    const original = c.name.toLowerCase();
    return primary.includes(query) || original.includes(query);
  });

  const handleCreateChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!peerNameInput.trim()) return;

    const newChat = createChat({ name: peerNameInput.trim() });
    setPeerNameInput("");
    setShowNewChatDialog(false);
    navigate({ to: "/chat/$id", params: { id: newChat.id } });
  };

  return (
    <div className="relative w-full max-w-full overflow-x-hidden px-4 sm:px-6 pt-2">
      <ScreenHeader
        eyebrow="Offline · Mesh"
        title="Chats"
        subtitle={
          <span>
            {chats.length === 0
              ? "0 conversations"
              : `${chats.length} conversation${chats.length === 1 ? "" : "s"}`}
          </span>
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className={cn(
                "press rounded-full border border-border p-2.5 text-muted-foreground hover:text-foreground",
                showSearch && "bg-card text-foreground border-white/20",
              )}
              aria-label="Toggle search"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to="/app/profile"
              className="press block rounded-full ring-1 ring-border/80 transition-transform hover:scale-105"
              aria-label="Your Profile"
            >
              <UserAvatar
                avatarId={identity?.avatarId}
                customAvatar={identity?.customAvatar}
                name={identity?.displayName}
                size="xs"
              />
            </Link>
          </div>
        }
      />

      {showSearch && (
        <div className="mb-4 animate-fade-up">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter chats by name..."
              className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-8 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {filteredChats.length > 0 ? (
        <ul className="flex flex-col gap-1.5">
          {filteredChats.map((c, i) => (
            <li key={c.id} className="animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
              <Link
                to="/chat/$id"
                params={{ id: c.id }}
                className="press flex items-center gap-3 rounded-2xl border border-transparent px-3.5 py-3 transition-all hover:border-border hover:bg-card"
              >
                <div className="relative">
                  <UserAvatar avatarId={c.avatarId} name={c.name} size="md" />
                  <StatusDot
                    status={c.status}
                    className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-medium">
                      {c.settings?.customNickname?.trim() || c.name}
                    </p>
                    {(c.settings?.pinned ?? c.pinned) && (
                      <Pin className="h-3 w-3 text-muted-foreground shrink-0" />
                    )}
                    {c.settings?.muted && (
                      <BellOff className="h-3 w-3 text-muted-foreground shrink-0" />
                    )}
                    {c.settings?.isVerified && (
                      <ShieldCheck className="h-3 w-3 text-white shrink-0" />
                    )}
                  </div>
                  <p
                    className={cn(
                      "truncate text-xs",
                      c.typing ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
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
      ) : (
        <EmptyState
          icon={<MessageSquare className="h-8 w-8 text-white/80" />}
          title={searchQuery ? "No matching chats" : "No Conversations Yet"}
          description={
            searchQuery
              ? `No chats found matching "${searchQuery}".`
              : "Discover nearby Bluetooth devices or start a new direct offline conversation."
          }
          primary={
            <Link
              to="/app/nearby"
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground shadow-e1 hover:opacity-90"
            >
              <Radar className="h-4 w-4" />
              <span>Find Nearby Devices</span>
            </Link>
          }
          secondary={
            <button
              onClick={() => setShowNewChatDialog(true)}
              className="press inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted"
            >
              <Plus className="h-4 w-4" />
              <span>New Chat</span>
            </button>
          }
        />
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setShowNewChatDialog(true)}
        className="press focus-ring fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e4 hover:scale-[1.05]"
        aria-label="New chat"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* New Chat Modal Dialog */}
      {showNewChatDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-sm rounded-card border border-border bg-card p-6 shadow-e4 animate-modal-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">Start New Chat</h3>
              <button
                onClick={() => setShowNewChatDialog(false)}
                className="press-pill rounded-full p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateChat} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Peer or Device Name
                </label>
                <input
                  type="text"
                  autoFocus
                  placeholder="e.g. Alex, Pixel 8, Office..."
                  value={peerNameInput}
                  onChange={(e) => setPeerNameInput(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewChatDialog(false)}
                  className="press-pill rounded-xl px-4 py-2 text-xs font-medium text-muted-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!peerNameInput.trim()}
                  className="press rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-50"
                >
                  Start Chat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
