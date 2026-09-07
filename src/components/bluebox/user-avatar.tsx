import { cn } from "@/lib/utils";
import { getAvatarPreset } from "@/services/identity/avatarPresets";

interface UserAvatarProps {
  avatarId?: string;
  customAvatar?: string;
  name?: string;
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

const sizeMap = {
  xs: "h-8 w-8 text-xs",
  sm: "h-10 w-10 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
  xl: "h-24 w-24 text-xl",
};

export function UserAvatar({
  avatarId,
  customAvatar,
  name,
  className,
  size = "md",
}: UserAvatarProps) {
  const sizeClasses = sizeMap[size];

  if (customAvatar) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full border border-white/10 bg-card shadow-e1",
          sizeClasses,
          className,
        )}
      >
        <img
          src={customAvatar}
          alt={name ?? "User Avatar"}
          className="h-full w-full object-cover grayscale contrast-125 brightness-95"
        />
      </div>
    );
  }

  const preset = getAvatarPreset(avatarId);

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border border-white/15 bg-card shadow-e2 transition-transform",
        sizeClasses,
        className,
      )}
      dangerouslySetInnerHTML={{ __html: preset.svg }}
      aria-label={preset.name}
    />
  );
}
