import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import bluetoothIntro from "@/assets/bluetooth-intro.mp4.asset.json";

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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.playbackRate = 2;
    const t = setTimeout(() => navigate({ to: "/permissions" }), 3000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <main className="fixed inset-0 overflow-hidden bg-background text-foreground">
      <video
        ref={videoRef}
        src={bluetoothIntro.url}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-label="BlueBox Bluetooth connecting animation"
        className="absolute inset-0 h-full w-full object-cover mix-blend-screen"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-24 flex flex-col items-center gap-4 px-6 text-center animate-fade-up [animation-delay:1s] [animation-duration:0.6s] opacity-0 [animation-fill-mode:forwards]">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight">BlueBox</h1>
          <p className="mt-2 text-sm text-muted-foreground">Offline Bluetooth Messenger</p>
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white/70 animate-pulse"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
      <p className="absolute inset-x-0 bottom-8 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground animate-fade-up [animation-delay:1.2s] opacity-0 [animation-fill-mode:forwards]">
        v0.9.2 · Mesh Ready
      </p>
    </main>
  );
}
