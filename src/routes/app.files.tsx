import { createFileRoute } from "@tanstack/react-router";
import { FileText, Image as ImageIcon, Video, Music, Mic, FileArchive, Package, File, Pause, Play, X, Check, RotateCw, Plus } from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { files } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/files")({
  head: () => ({
    meta: [
      { title: "Files · BlueBox" },
      { name: "description", content: "Bluetooth file transfers, media gallery, and shared documents." },
      { property: "og:title", content: "Files · BlueBox" },
      { property: "og:description", content: "Bluetooth file transfers, media gallery, and shared documents." },
    ],
  }),
  component: FilesScreen,
});

const kindIcon = {
  image: ImageIcon,
  video: Video,
  doc: FileText,
  audio: Music,
  voice: Mic,
  zip: FileArchive,
  pdf: FileText,
  apk: Package,
} as const;

function FilesScreen() {
  return (
    <div className="relative px-6 pt-2">
      <ScreenHeader eyebrow="Transfers · Bluetooth" title="Files" subtitle={<span>2 active · 128 shared this week</span>} />

      <div className="mb-5 grid grid-cols-4 gap-2">
        {["All", "Media", "Docs", "Audio"].map((f, i) => (
          <button
            key={f}
            className={cn(
              "rounded-xl px-2 py-2 text-xs font-medium transition-colors",
              i === 0 ? "bg-white text-black" : "border border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="flex flex-col gap-3">
        {files.map((f, i) => {
          const Icon = kindIcon[f.kind] ?? File;
          const active = f.status === "in_progress" || f.status === "paused" || f.status === "waiting";
          return (
            <li key={f.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <article className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{f.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {f.size} · from {f.from} · {f.time}
                    </p>
                  </div>
                  <StatusBadge status={f.status} />
                </div>

                {active && (
                  <div className="mt-3">
                    <div className="h-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full bg-white transition-all",
                          f.status === "waiting" && "shimmer w-1/4",
                        )}
                        style={f.status !== "waiting" ? { width: `${f.progress ?? 0}%` } : undefined}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{f.speed ?? "—"} · ETA {f.eta ?? "—"}</span>
                      <div className="flex items-center gap-1.5">
                        <button className="rounded-lg border border-border p-1.5 hover:bg-muted" aria-label="Toggle">
                          {f.status === "paused" ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                        </button>
                        <button className="rounded-lg border border-border p-1.5 hover:bg-muted" aria-label="Cancel">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {f.status === "failed" && (
                  <button className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground hover:bg-muted">
                    <RotateCw className="h-3 w-3" /> Retry transfer
                  </button>
                )}
              </article>
            </li>
          );
        })}
      </ul>

      <button
        className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform hover:scale-[1.03]"
        aria-label="Share file"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "completed")
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-1 text-[10px] text-muted-foreground">
        <Check className="h-3 w-3" /> Done
      </span>
    );
  if (status === "failed")
    return <span className="rounded-full bg-red-500/15 px-2 py-1 text-[10px] text-red-300">Failed</span>;
  if (status === "waiting")
    return <span className="rounded-full border border-white/15 px-2 py-1 text-[10px] text-muted-foreground">Waiting</span>;
  if (status === "paused")
    return <span className="rounded-full border border-white/15 px-2 py-1 text-[10px] text-muted-foreground">Paused</span>;
  return <span className="rounded-full bg-white/10 px-2 py-1 text-[10px]">Transferring</span>;
}