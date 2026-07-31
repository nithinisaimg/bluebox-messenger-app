import { ReactNode } from "react";

export function EmptyState({
  icon,
  title,
  description,
  primary,
  secondary,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  primary?: ReactNode;
  secondary?: ReactNode;
}) {
  return (
    <div className="animate-spring-up flex flex-col items-center justify-center gap-4 rounded-card border border-border bg-card px-6 py-12 text-center shadow-e2">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <span className="absolute inset-0 rounded-full border border-white/10 animate-bt-pulse" />
        {icon}
      </div>
      <div className="max-w-xs">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {(primary || secondary) && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          {primary}
          {secondary}
        </div>
      )}
    </div>
  );
}
