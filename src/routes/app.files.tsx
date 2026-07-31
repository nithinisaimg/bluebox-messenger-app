import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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

const filters = ["All", "Media", "Docs", "Audio"] as const;

function FilesScreen() {
  const [filter, setFilter] = useState<string>("All");
  return (
    <div className="relative px-6 pt-2">
      <ScreenHeader eyebrow="Transfers · Bluetooth" title="Files" subtitle={<span>2 active · 128 shared this week</span>} />

      <div className="mb-6 grid grid-cols-4 gap-2" role="tablist" aria-label="Filter files">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "press focus-ring rounded-btn px-2 py-2.5 text-xs font-medium",
              filter === f
                ? "bg-foreground text-background shadow-e1"
                : "border border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="flex flex-col gap-4">
        {files.map((f, i) => {
          const Icon = kindIcon[f.kind] ?? File;
          const active = f.status === "in_progress" || f.status === "paused" || f.status === "waiting";
          return (
            <li key={f.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <article className="press rounded-card border border-border bg-card p-4 shadow-e1 hover:border-white/20 hover:shadow-e2">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn bg-muted">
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
                  <div className="mt-4">
                    <div
                      className="h-2 overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-valuenow={f.status === "waiting" ? undefined : (f.progress ?? 0)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Transfer progress for ${f.name}`}
                    >
                      <div
                        className={cn(
                          "h-full rounded-full bg-foreground transition-[width] duration-700 ease-out",
                          f.status === "waiting" && "shimmer w-1/4",
                        )}
                        style={f.status !== "waiting" ? { width: `${f.progress ?? 0}%` } : undefined}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
                      <span className="truncate">
                        {f.status !== "waiting" && <span className="text-foreground">{f.progress ?? 0}% · </span>}
                        {f.speed ?? "—"} · ETA {f.eta ?? "—"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button className="press focus-ring rounded-lg border border-border p-2 hover:bg-muted hover:text-foreground" aria-label={f.status === "paused" ? "Resume transfer" : "Pause transfer"}>
                          {f.status === "paused" ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                        </button>
                        <button className="press focus-ring rounded-lg border border-border p-2 hover:bg-muted hover:text-foreground" aria-label="Cancel transfer">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {f.status === "failed" && (
                  <button className="press focus-ring mt-4 inline-flex items-center gap-1.5 rounded-btn border border-border px-3 py-2 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground">
                    <RotateCw className="h-3 w-3" /> Retry transfer
                  </button>
                )}
              </article>
            </li>
          );
        })}
      </ul>

      <button
        className="press focus-ring fixed bottom-28 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e4 hover:scale-[1.03]"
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