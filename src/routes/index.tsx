import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Bluetooth } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BlueBox — Offline Bluetooth Messenger" },
      {
        name: "description",
        content:
          "Premium offline-first Bluetooth messaging. Connect, chat, and share files with nearby devices without internet.",
      },
      { property: "og:title", content: "BlueBox — Offline Bluetooth Messenger" },
      {
        property: "og:description",
        content: "Premium offline-first Bluetooth messaging. No internet required.",
      },
    ],
  }),
  component: Splash,
});

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate({ to: "/permissions" });
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden bg-background text-foreground">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

      {/* Animated Bluetooth Radar Waves */}
      <div className="relative flex items-center justify-center">
        <div className="absolute h-72 w-72 rounded-full border border-white/5 animate-ping [animation-duration:3s]" />
        <div className="absolute h-56 w-56 rounded-full border border-white/10 animate-pulse [animation-duration:2.5s]" />
        <div className="absolute h-40 w-40 rounded-full border border-white/15" />
        <div className="absolute h-28 w-28 rounded-full bg-white/5 backdrop-blur-sm border border-white/20" />

        {/* Center Bluetooth Icon with soft glow */}
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md">
          <Bluetooth className="h-8 w-8 text-white animate-pulse" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-24 flex flex-col items-center gap-4 px-6 text-center animate-fade-up [animation-delay:0.3s] [animation-duration:0.6s]">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight">BlueBox</h1>
          <p className="mt-2 text-sm text-muted-foreground">Offline Bluetooth Messenger</p>
        </div>

        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-white/70 animate-pulse"
              style={{ animationDelay: `${index * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      <p className="absolute inset-x-0 bottom-8 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground animate-fade-up [animation-delay:0.6s]">
        v0.9.2 · Mesh Ready
      </p>
    </main>
  );
}
