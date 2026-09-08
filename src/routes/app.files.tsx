import { useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  Mic,
  FileArchive,
  Package,
  File,
  Plus,
  Share2,
  Check,
} from "lucide-react";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { EmptyState } from "@/components/bluebox/empty-state";
import { useChatStore } from "@/services/chat/chatStore";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/files")({
  head: () => ({
    meta: [
      { title: "Files · BlueBox" },
      {
        name: "description",
        content: "Bluetooth file transfers, media gallery, and shared documents.",
      },
      { property: "og:title", content: "Files · BlueBox" },
      {
        property: "og:description",
        content: "Bluetooth file transfers, media gallery, and shared documents.",
      },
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
  const { files, addFile } = useChatStore();
  const [filter, setFilter] = useState<string>("All");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    addFile(selectedFile);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const filteredFiles = files.filter((f) => {
    if (filter === "All") return true;
    if (filter === "Media") return f.kind === "image" || f.kind === "video";
    if (filter === "Docs") return f.kind === "doc" || f.kind === "pdf";
    if (filter === "Audio") return f.kind === "audio" || f.kind === "voice";
    return true;
  });

  return (
    <div className="relative w-full max-w-full overflow-x-hidden px-4 sm:px-6 pt-2">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />

      <ScreenHeader
        eyebrow="Transfers · Bluetooth"
        title="Files"
        subtitle={
          <span>
            {files.length === 0 ? "0 files transferred" : `${files.length} shared offline`}
          </span>
        }
      />

      {files.length > 0 && (
        <div className="mb-6 grid grid-cols-4 gap-2" role="tablist" aria-label="Filter files">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "press-pill focus-ring rounded-full px-2 py-2 text-xs font-medium transition-colors",
                filter === f
                  ? "bg-foreground text-background shadow-e1"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {filteredFiles.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {filteredFiles.map((f, i) => {
            const Icon = kindIcon[f.kind] ?? File;
            return (
              <li key={f.id} className="animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
                <article className="press rounded-card border border-border bg-card p-4 shadow-e1 hover:border-white/20 hover:shadow-e2">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn bg-muted">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{f.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {f.size} · {f.from} · {f.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Check className="h-4 w-4 text-[oklch(0.78_0.15_150)]" />
                      <span className="text-[11px]">Ready</span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState
          icon={<Share2 className="h-8 w-8 text-white/80" />}
          title="No File Transfers"
          description="Send and receive photos, documents, and media directly with nearby devices over Bluetooth at zero data cost."
          primary={
            <button
              onClick={() => fileInputRef.current?.click()}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground shadow-e1 hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              <span>Share a File</span>
            </button>
          }
        />
      )}

      {/* Floating Action Button to pick and share a file */}
      <button
        onClick={() => fileInputRef.current?.click()}
        className="press focus-ring fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e4 hover:scale-[1.03]"
        aria-label="Share a file"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}
