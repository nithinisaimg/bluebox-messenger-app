import { useState, useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Mic,
  Send,
  Check,
  CheckCheck,
  Lock,
  Pin,
  ShieldCheck,
} from "lucide-react";
import { SignalBars, StatusDot } from "@/components/bluebox/signal";
import { UserAvatar } from "@/components/bluebox/user-avatar";
import { chatStore, type MessageItem, type ChatItem } from "@/services/chat/chatStore";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chat/$id")({
  head: () => ({
    meta: [
      { title: "Chat · BlueBox" },
      { name: "description", content: "Bluetooth conversation with a nearby BlueBox peer." },
      { property: "og:title", content: "Chat · BlueBox" },
      { property: "og:description", content: "Bluetooth conversation with a nearby BlueBox peer." },
    ],
  }),
  component: ChatScreen,
});

function ChatScreen() {
  const { id } = Route.useParams();
  const [chat, setChat] = useState<ChatItem>(() => {
    const existing = chatStore.getChatById(id);
    if (existing) return existing;
    return {
      id,
      name: "BlueBox Peer",
      initials: "BB",
      status: "online",
      last: "Connected over Bluetooth",
      time: "Just now",
    };
  });

  const [messages, setMessages] = useState<MessageItem[]>(() => chatStore.getMessages(id));
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentChat = chatStore.getChatById(id);
    if (currentChat) setChat(currentChat);

    const loadMessages = () => {
      setMessages(chatStore.getMessages(id));
    };

    loadMessages();
    window.addEventListener("bluebox_store_updated", loadMessages);
    return () => window.removeEventListener("bluebox_store_updated", loadMessages);
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    chatStore.sendMessage(id, text);
    setInputText("");
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col overflow-x-hidden bg-background text-foreground safe-top">
      {/* Mobile-Friendly Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 shadow-e1 backdrop-blur-xl">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <Link
            to="/app/chats"
            className="press focus-ring rounded-full p-2 hover:bg-muted"
            aria-label="Back to chats"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="relative shrink-0">
            <UserAvatar avatarId={chat.avatarId} name={chat.name} size="sm" />
            <StatusDot
              status={chat.status}
              className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{chat.name}</p>
            <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-muted-foreground">
              <SignalBars bars={4} className="scale-75 origin-left" />
              <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden />
              <span className="truncate">Bluetooth · Mesh · Encrypted</span>
            </div>
          </div>
          <button
            className="hidden rounded-full p-2 text-muted-foreground opacity-40 sm:block"
            disabled
            aria-label="Voice call (unavailable offline)"
          >
            <Phone className="h-5 w-5" />
          </button>
          <button
            className="hidden rounded-full p-2 text-muted-foreground opacity-40 sm:block"
            disabled
            aria-label="Video call (unavailable offline)"
          >
            <Video className="h-5 w-5" />
          </button>
          <button
            className="press focus-ring rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="More options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Message List */}
      <main className="flex-1 space-y-3 px-4 py-4 pb-24 select-text">
        {/* Connection Security Handshake Badge */}
        <div className="flex justify-center my-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-card/60 px-3 py-1 text-[11px] text-muted-foreground shadow-e1">
            <ShieldCheck className="h-3.5 w-3.5 text-white/80" />
            <span>End-to-End Encrypted via Bluetooth Mesh</span>
          </div>
        </div>

        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Lock className="h-5 w-5 text-white/70" />
            </div>
            <p className="text-sm font-medium text-foreground">No messages yet</p>
            <p className="mt-1 max-w-xs text-xs">
              Send a message to start communicating offline directly over Bluetooth.
            </p>
          </div>
        ) : (
          messages.map((m, i) => (
            <div
              key={m.id}
              className={cn("animate-bubble-in flex", m.outgoing ? "justify-end" : "justify-start")}
              style={{ animationDelay: `${Math.min(i * 20, 200)}ms` }}
            >
              <div
                className={cn(
                  "group max-w-[82%] rounded-bubble px-4 py-2.5 text-sm shadow-e2 sm:max-w-[70%]",
                  m.outgoing
                    ? "rounded-br-sm bg-foreground text-background"
                    : "rounded-bl-sm border border-border bg-card text-foreground",
                )}
              >
                {m.reply && (
                  <div
                    className={cn(
                      "mb-2 rounded-lg border-l-2 pl-2 text-xs",
                      m.outgoing
                        ? "border-background/40 bg-background/10 text-background/80"
                        : "border-primary bg-muted/40 text-muted-foreground",
                    )}
                  >
                    <p className="font-semibold">{m.reply.sender}</p>
                    <p className="truncate">{m.reply.text}</p>
                  </div>
                )}

                <p className="whitespace-pre-wrap break-words leading-relaxed">{m.text}</p>

                <div
                  className={cn(
                    "mt-1 flex items-center justify-end gap-1 text-[10px]",
                    m.outgoing ? "text-background/70" : "text-muted-foreground",
                  )}
                >
                  <span>{m.time}</span>
                  {m.outgoing && <CheckCheck className="h-3.5 w-3.5 text-background/90" />}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Mobile Sticky Message Input Footer */}
      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto max-w-xl border-t border-border bg-background/95 px-3 py-2.5 backdrop-blur-xl">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <button
            type="button"
            className="press focus-ring rounded-full p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Attach file"
          >
            <Paperclip className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 shadow-e1 transition-colors focus-within:border-white/30">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Message over Bluetooth…"
              aria-label="Message"
              className="min-w-0 flex-1 bg-transparent py-1.5 text-sm placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="press focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e2 transition-all disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </footer>
    </div>
  );
}
