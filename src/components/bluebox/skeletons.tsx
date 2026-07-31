export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 rounded-card border border-border bg-card p-4">
      <div className="skeleton h-12 w-12 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="skeleton h-3 w-2/5 rounded-full" />
        <div className="skeleton h-3 w-3/5 rounded-full" />
      </div>
      <div className="skeleton h-3 w-8 shrink-0 rounded-full" />
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-live="polite" className="flex flex-col gap-3">
      <span className="sr-only">Loading</span>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}
