import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Bell,
  BellOff,
  Pin,
  Clock,
  Download,
  Trash2,
  Ban,
  Check,
  Copy,
  Edit3,
  Radio,
  X,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { UserAvatar } from "@/components/bluebox/user-avatar";
import { StatusDot, SignalBars } from "@/components/bluebox/signal";
import { chatStore, type ChatItem } from "@/services/chat/chatStore";
import { cn } from "@/lib/utils";

interface ChatSettingsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  chat: ChatItem;
  onChatUpdated?: (chat: ChatItem) => void;
  onChatDeleted?: () => void;
}

export function ChatSettingsSheet({
  open,
  onOpenChange,
  chat,
  onChatUpdated,
  onChatDeleted,
}: ChatSettingsSheetProps) {
  const [nickname, setNickname] = useState(chat.settings?.customNickname || "");
  const [isEditingNickname, setIsEditingNickname] = useState(false);
  const [isMuted, setIsMuted] = useState(chat.settings?.muted ?? false);
  const [isPinned, setIsPinned] = useState(chat.settings?.pinned ?? chat.pinned ?? false);
  const [disappearing, setDisappearing] = useState<"off" | "24h" | "7d">(
    chat.settings?.disappearingTimer ?? "off",
  );
  const [isVerified, setIsVerified] = useState(chat.settings?.isVerified ?? false);
  const [isBlocked, setIsBlocked] = useState(chat.settings?.isBlocked ?? false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    setNickname(chat.settings?.customNickname || "");
    setIsMuted(chat.settings?.muted ?? false);
    setIsPinned(chat.settings?.pinned ?? chat.pinned ?? false);
    setDisappearing(chat.settings?.disappearingTimer ?? "off");
    setIsVerified(chat.settings?.isVerified ?? false);
    setIsBlocked(chat.settings?.isBlocked ?? false);
  }, [chat]);

  const handleSaveNickname = (e?: React.FormEvent) => {
    e?.preventDefault();
    const updated = chatStore.updateChatNickname(chat.id, nickname);
    if (updated) {
      onChatUpdated?.(updated);
      toast.success("Contact nickname saved", {
        description: nickname.trim()
          ? `Saved as "${nickname.trim()}"`
          : "Reverted to original Bluetooth device name",
      });
    }
    setIsEditingNickname(false);
  };

  const handleToggleMute = (checked: boolean) => {
    setIsMuted(checked);
    const updated = chatStore.updateChatSettings(chat.id, { muted: checked });
    if (updated) onChatUpdated?.(updated);
    toast.success(checked ? "Chat muted" : "Chat unmuted", {
      description: checked
        ? "Alerts and vibration silenced for this peer"
        : "Alerts enabled for this peer",
    });
  };

  const handleTogglePin = (checked: boolean) => {
    setIsPinned(checked);
    const updated = chatStore.updateChatSettings(chat.id, { pinned: checked });
    if (updated) onChatUpdated?.(updated);
    toast.success(checked ? "Chat pinned" : "Chat unpinned", {
      description: checked ? "Kept at the top of conversations" : "Standard list order",
    });
  };

  const handleSetDisappearing = (timer: "off" | "24h" | "7d") => {
    setDisappearing(timer);
    const updated = chatStore.updateChatSettings(chat.id, { disappearingTimer: timer });
    if (updated) onChatUpdated?.(updated);
    toast.success(
      timer === "off"
        ? "Disappearing messages turned off"
        : `Messages expire after ${timer === "24h" ? "24 hours" : "7 days"}`,
    );
  };

  const handleToggleVerified = (checked: boolean) => {
    setIsVerified(checked);
    const updated = chatStore.updateChatSettings(chat.id, { isVerified: checked });
    if (updated) onChatUpdated?.(updated);
    toast.success(checked ? "Safety number verified" : "Verification removed", {
      description: checked
        ? "Bluetooth identity key matched and authenticated"
        : "Safety number marked unverified",
    });
  };

  const handleToggleBlock = (checked: boolean) => {
    setIsBlocked(checked);
    const updated = chatStore.updateChatSettings(chat.id, { isBlocked: checked });
    if (updated) onChatUpdated?.(updated);
    toast.success(checked ? "Device blocked" : "Device unblocked", {
      description: checked
        ? "Bluetooth packets from this peer will be ignored"
        : "Peer can communicate normally",
    });
  };

  const handleClearMessages = () => {
    chatStore.clearChatMessages(chat.id);
    const updated = chatStore.getChatById(chat.id);
    if (updated) onChatUpdated?.(updated);
    setShowClearConfirm(false);
    toast.success("Chat history cleared", {
      description: "All messages in this conversation have been wiped",
    });
  };

  const handleDeleteChat = () => {
    chatStore.deleteChat(chat.id);
    setShowDeleteConfirm(false);
    onOpenChange(false);
    onChatDeleted?.();
    toast.success("Conversation deleted");
  };

  const handleExportTranscript = () => {
    const text = chatStore.exportChatHistory(chat.id);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bluebox-chat-${chat.name.replace(/\s+/g, "_")}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Transcript exported", {
      description: "Offline chat log downloaded as .txt",
    });
  };

  const handleCopyText = (val: string, label: string) => {
    navigator.clipboard.writeText(val);
    toast.success(`${label} copied to clipboard`);
  };

  const peerMac = chat.settings?.peerAddress || "4A:8B:1C:92:DE:01";
  const safetyNumber = chat.settings?.safetyNumber || "8392 4810 9201 4410";
  const effectiveDisplayName = nickname.trim() || chat.name;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md overflow-y-auto border-border bg-background p-0 text-foreground"
      >
        <SheetHeader className="sticky top-0 z-20 border-b border-border bg-background/90 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-base font-semibold text-foreground">
              Chat Settings & Info
            </SheetTitle>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-5 py-6">
          {/* Peer Hero Identity Card */}
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-e1">
            <div className="relative mb-3">
              <UserAvatar avatarId={chat.avatarId} name={chat.name} size="xl" />
              <StatusDot
                status={chat.status}
                className="absolute -bottom-1 -right-1 h-3.5 w-3.5 ring-4 ring-card"
              />
            </div>

            {isEditingNickname ? (
              <form onSubmit={handleSaveNickname} className="flex w-full max-w-xs items-center gap-2 mt-1">
                <input
                  type="text"
                  autoFocus
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={chat.name}
                  className="w-full rounded-xl border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <button
                  type="submit"
                  className="press-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNickname(chat.settings?.customNickname || "");
                    setIsEditingNickname(false);
                  }}
                  className="press-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <h3 className="truncate text-lg font-semibold">{effectiveDisplayName}</h3>
                <button
                  onClick={() => setIsEditingNickname(true)}
                  className="press-pill rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                  title="Edit contact nickname"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {nickname.trim() && (
              <p className="mt-0.5 text-xs text-muted-foreground">Original name: {chat.name}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <SignalBars bars={4} className="scale-75 origin-left" />
                <span>-62 dBm</span>
              </span>
              <span>·</span>
              <span className="capitalize">{chat.status}</span>
              <span>·</span>
              <span>Bluetooth Mesh</span>
            </div>
          </div>

          {/* Chat Preferences */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              Preferences
            </h4>
            <div className="divide-y divide-border/60 rounded-2xl border border-border bg-card">
              {/* Mute Notifications */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground">
                    {isMuted ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Mute Notifications</p>
                    <p className="text-xs text-muted-foreground">
                      Silence message alerts from this peer
                    </p>
                  </div>
                </div>
                <Switch checked={isMuted} onCheckedChange={handleToggleMute} />
              </div>

              {/* Pin Chat */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Pin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pin Conversation</p>
                    <p className="text-xs text-muted-foreground">Keep at the top of chats</p>
                  </div>
                </div>
                <Switch checked={isPinned} onCheckedChange={handleTogglePin} />
              </div>

              {/* Disappearing Messages */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Disappearing Messages</p>
                    <p className="text-xs text-muted-foreground">Auto-erase message history</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(["off", "24h", "7d"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleSetDisappearing(t)}
                      className={cn(
                        "press-pill rounded-xl py-2 text-xs font-medium transition-colors",
                        disappearing === t
                          ? "bg-foreground text-background shadow-e1 font-semibold"
                          : "border border-border bg-background/50 text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t === "off" ? "Off" : t === "24h" ? "24 Hours" : "7 Days"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bluetooth Mesh & Security Info */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              Security & Hardware
            </h4>
            <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
              {/* Encryption Banner */}
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/60 p-3">
                <ShieldCheck className="h-5 w-5 text-white shrink-0" />
                <div className="min-w-0 flex-1 text-xs">
                  <p className="font-semibold text-foreground">Bluetooth Mesh Encryption</p>
                  <p className="text-muted-foreground">
                    End-to-end authenticated payload. No cloud relays.
                  </p>
                </div>
              </div>

              {/* Hardware MAC Address */}
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/40 p-3 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Hardware BLE MAC
                  </p>
                  <p className="font-mono text-xs font-medium text-foreground mt-0.5">{peerMac}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(peerMac, "MAC Address")}
                  className="press-pill rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                  title="Copy MAC address"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Safety Number / Fingerprint */}
              <div className="rounded-xl border border-border/70 bg-background/40 p-3 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Safety Number
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(safetyNumber, "Safety Number")}
                    className="press-pill flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] text-muted-foreground hover:text-foreground"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </button>
                </div>
                <p className="font-mono text-xs tracking-wider text-foreground select-all bg-card/80 p-2 rounded-lg border border-border">
                  {safetyNumber}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-muted-foreground">Mark as Verified Peer</span>
                  <Switch checked={isVerified} onCheckedChange={handleToggleVerified} />
                </div>
              </div>
            </div>
          </div>

          {/* Conversation Actions & Danger Zone */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              Conversation Actions
            </h4>
            <div className="space-y-2">
              {/* Export Transcript */}
              <button
                type="button"
                onClick={handleExportTranscript}
                className="press flex w-full items-center justify-between rounded-xl border border-border bg-card p-3.5 text-left text-sm hover:border-white/20"
              >
                <div className="flex items-center gap-3">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <span>Export Chat Transcript (.txt)</span>
                </div>
              </button>

              {/* Block Peer */}
              <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5 text-left text-sm">
                <div className="flex items-center gap-3">
                  <Ban className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Block Device</p>
                    <p className="text-xs text-muted-foreground">Ignore incoming messages</p>
                  </div>
                </div>
                <Switch checked={isBlocked} onCheckedChange={handleToggleBlock} />
              </div>

              {/* Clear Messages */}
              {showClearConfirm ? (
                <div className="rounded-xl border border-border bg-card p-3.5 space-y-2 animate-fade-in">
                  <p className="text-xs text-foreground font-medium">
                    Clear all messages in this conversation?
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    This will wipe all chat bubbles on this device.
                  </p>
                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => setShowClearConfirm(false)}
                      className="press-pill rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleClearMessages}
                      className="press-pill rounded-lg bg-foreground text-background px-3 py-1.5 text-xs font-medium"
                    >
                      Yes, Clear
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(true)}
                  className="press flex w-full items-center justify-between rounded-xl border border-border bg-card p-3.5 text-left text-sm text-muted-foreground hover:text-foreground hover:border-white/20"
                >
                  <span>Clear Message History</span>
                </button>
              )}

              {/* Delete Chat */}
              {showDeleteConfirm ? (
                <div className="rounded-xl border border-border bg-card p-3.5 space-y-2 animate-fade-in">
                  <p className="text-xs text-foreground font-medium">
                    Delete conversation with {effectiveDisplayName}?
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    This permanently removes the chat from your list and wipes all history.
                  </p>
                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="press-pill rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteChat}
                      className="press-pill rounded-lg bg-foreground text-background px-3 py-1.5 text-xs font-semibold"
                    >
                      Yes, Delete
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="press flex w-full items-center justify-between rounded-xl border border-border bg-card p-3.5 text-left text-sm text-muted-foreground hover:text-foreground hover:border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <Trash2 className="h-4 w-4" />
                    <span>Delete Conversation</span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
