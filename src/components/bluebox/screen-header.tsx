import { ReactNode } from "react";

export function ScreenHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30 -mx-4 sm:-mx-6 mb-6 border-b border-border bg-background/70 px-4 sm:px-6 pb-4 pt-6 backdrop-blur-xl">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 truncate text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          {subtitle && <div className="mt-1.5 text-xs text-muted-foreground">{subtitle}</div>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
