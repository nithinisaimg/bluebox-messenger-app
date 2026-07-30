import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import bluetoothIntro from "@/assets/bluetooth-intro.gif.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BlueBox — Offline Bluetooth Messenger" },
      { name: "description", content: "Premium offline-first Bluetooth messaging. Connect, chat, and share files with nearby devices without internet." },
      { property: "og:title", content: "BlueBox — Offline Bluetooth Messenger" },
      { property: "og:description", content: "Premium offline-first Bluetooth messaging. No internet required." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate({ to: "/permissions" }), 3600);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <main className="relative min-h-dvh overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="absolute h-72 w-72 rounded-full border border-white/10 animate-bt-pulse" />
        <span className="absolute h-72 w-72 rounded-full border border-white/10 animate-bt-pulse [animation-delay:0.6s]" />
        <span className="absolute h-72 w-72 rounded-full border border-white/10 animate-bt-pulse [animation-delay:1.2s]" />
      </div>
      <div className="relative flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
        <img
          src={bluetoothIntro.url}
          alt="BlueBox Bluetooth connecting animation"
          className="h-44 w-44 object-contain mix-blend-screen animate-fade-up"
        />
        <div className="animate-fade-up">
          <h1 className="text-5xl font-semibold tracking-tight">BlueBox</h1>
          <p className="mt-2 text-sm text-muted-foreground">Offline Bluetooth Messenger</p>
        </div>
        <div className="mt-6 flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white/70 animate-pulse"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <p className="absolute bottom-8 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          v0.9.2 · Mesh Ready
        </p>
      </div>
    </main>
  );
}
