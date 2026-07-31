import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Phone, Video, MoreVertical, Paperclip, Smile, Mic, Send, Check, CheckCheck, Play, Lock, Pin } from "lucide-react";
import { chats, messages } from "@/lib/mock-data";
import { SignalBars, StatusDot } from "@/components/bluebox/signal";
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
  const chat = chats.find((c) => c.id === id) ?? chats[0];

  return (
    <div className="animate-fade-up mx-auto flex min-h-dvh max-w-xl flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 shadow-e1 backdrop-blur-xl">
        <div className="flex items-center gap-2 px-3 py-3">
          <Link to="/app/chats" className="press focus-ring rounded-full p-2 hover:bg-muted" aria-label="Back to chats">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="relative shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
              {chat.initials}
            </div>
            <StatusDot status={chat.status} className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{chat.name}</p>
            <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-muted-foreground">
              <SignalBars bars={3} className="scale-75 origin-left" />
              <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden />
              <span className="truncate">Bluetooth · Encrypted · 8m</span>
            </div>
          </div>
          <button className="hidden rounded-full p-2 text-muted-foreground opacity-40 sm:block" disabled aria-label="Voice call (unavailable offline)">
            <Phone className="h-5 w-5" />
          </button>
          <button className="hidden rounded-full p-2 text-muted-foreground opacity-40 sm:block" disabled aria-label="Video call (unavailable offline)">
            <Video className="h-5 w-5" />
          </button>
          <button className="press focus-ring rounded-full p-2 hover:bg-muted" aria-label="More options">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center gap-2 border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
          <Pin className="h-3 w-3 shrink-0" aria-hidden />
          <span className="truncate">Pinned · Meet at the north gate, mesh range is good there.</span>
        </div>
      </header>

      <main className="scroll-smooth-y flex-1 space-y-3 px-4 py-6">
        {messages.map((m, i) => {
          if (m.kind === "date") {
            return (
              <div key={m.id} className="flex justify-center">
                <span className="rounded-full border border-border bg-card px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  {m.time}
                </span>
              </div>
            );
          }
          return (
            <div
              key={m.id}
              className={cn("animate-bubble-in flex", m.outgoing ? "justify-end" : "justify-start")}
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <div
                className={cn(
                  "group max-w-[78%] rounded-bubble px-4 py-3 text-sm shadow-e2 sm:max-w-[68%]",
                  m.outgoing
                    ? "rounded-br-md bg-foreground text-background"
                    : "rounded-bl-md border border-border bg-card text-foreground",
                )}
              >
                {m.reply && (
                  <div className={cn(
                    "mb-1.5 rounded-lg border-l-2 px-2 py-1 text-[11px]",
                    m.outgoing ? "border-black/40 bg-black/5 text-black/70" : "border-white/40 bg-white/5 text-muted-foreground",
                  )}>
                    <p className="font-medium">{m.reply.name}</p>
                    <p className="truncate">{m.reply.text}</p>
                  </div>
                )}
                {m.kind === "file" && (
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/10">
                      <Paperclip className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium">{m.meta?.name}</p>
                      <p className="text-[10px] opacity-70">{m.meta?.size}</p>
                    </div>
                  </div>
                )}
                {m.kind === "voice" && (
                  <div className="flex items-center gap-2">
                    <button className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full",
                      m.outgoing ? "bg-black/10" : "bg-white/10",
                    )}>
                      <Play className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex items-end gap-[2px]">
                      {Array.from({ length: 18 }).map((_, k) => (
                        <span
                          key={k}
                          className={cn("w-[2px] rounded-sm animate-wave", m.outgoing ? "bg-black/60" : "bg-white/60")}
                          style={{ height: `${6 + ((k * 3) % 12)}px`, animationDelay: `${k * 60}ms` }}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] opacity-70">{m.meta?.duration}</span>
                  </div>
                )}
                {m.text && (
                  <p className={cn(m.text.length <= 3 && "text-3xl leading-none")}>{m.text}</p>
                )}
                <div className={cn("mt-1 flex items-center justify-end gap-1 text-[10px]",
                  m.outgoing ? "text-background/60" : "text-muted-foreground")}>
                  <span>{m.time}</span>
                  {m.outgoing && (m.status === "seen" ? <CheckCheck className="h-3 w-3" /> : m.status === "delivered" ? <CheckCheck className="h-3 w-3 opacity-60" /> : <Check className="h-3 w-3 opacity-60" />)}
                </div>
                {m.reactions && (
                  <div className="mt-1 -mb-4 flex gap-1">
                    {m.reactions.map((r) => (
                      <span key={r} className="animate-pop-in rounded-full border border-border bg-background px-1.5 py-0.5 text-[10px] shadow-e1">
                        {r}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {chat.typing && (
          <div className="flex justify-start">
            <div className="animate-bubble-in flex items-center gap-1 rounded-bubble border border-border bg-card px-4 py-3 shadow-e1" aria-label={`${chat.name} is typing`}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="animate-typing h-1.5 w-1.5 rounded-full bg-muted-foreground"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="safe-bottom sticky bottom-0 border-t border-border bg-background/80 px-3 pt-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <button className="press focus-ring rounded-full p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Attach file">
            <Paperclip className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-e1 transition-colors focus-within:border-white/25">
            <button className="press text-muted-foreground hover:text-foreground" aria-label="Insert emoji"><Smile className="h-5 w-5" /></button>
            <input
              placeholder="Message over Bluetooth…"
              aria-label="Message"
              className="min-w-0 flex-1 bg-transparent py-1 text-sm placeholder:text-muted-foreground focus:outline-none"
            />
            <button className="press text-muted-foreground hover:text-foreground" aria-label="Record voice note"><Mic className="h-5 w-5" /></button>
          </div>
          <button className="press focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e2 hover:opacity-90" aria-label="Send message">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}