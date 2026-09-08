import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Save, Upload, Trash2, Check, Camera } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { useIdentity } from "@/services/identity/useIdentity";
import { UserAvatar } from "@/components/bluebox/user-avatar";
import { AVATAR_PRESETS, DEFAULT_AVATAR_ID } from "@/services/identity/avatarPresets";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile")({
  head: () => ({
    meta: [
      { title: "Profile · BlueBox" },
      {
        name: "description",
        content: "Edit your local BlueBox identity, avatar, and Bluetooth nickname.",
      },
    ],
  }),
  component: ProfileScreen,
  errorComponent: ProfileError,
});

function ProfileScreen() {
  const { identity, isLoading, updateIdentity } = useIdentity();

  const [displayName, setDisplayName] = useState("");
  const [bluetoothName, setBluetoothName] = useState("");
  const [status, setStatus] = useState("");
  const [selectedAvatarId, setSelectedAvatarId] = useState(DEFAULT_AVATAR_ID);
  const [customAvatar, setCustomAvatar] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!identity) return;

    setDisplayName(identity.displayName ?? "");
    setBluetoothName(identity.bluetoothName ?? "");
    setStatus(identity.status ?? "");
    setSelectedAvatarId(identity.avatarId || DEFAULT_AVATAR_ID);
    setCustomAvatar(identity.customAvatar);
  }, [identity]);

  const handleCustomImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a valid image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image file is too large (max 2MB)");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setCustomAvatar(result);
      toast.success("Custom photo set in greyscale theme");
    };
    reader.readAsDataURL(file);
  };

  async function saveProfile() {
    const cleanDisplayName = displayName.trim();
    const cleanBluetoothName = bluetoothName.trim();
    const cleanStatus = status.trim() || "Available offline";

    if (!cleanDisplayName) {
      toast.error("Display name is required");
      return;
    }

    if (!cleanBluetoothName) {
      toast.error("Bluetooth nickname is required");
      return;
    }

    setIsSaving(true);

    try {
      await updateIdentity({
        displayName: cleanDisplayName,
        bluetoothName: cleanBluetoothName,
        status: cleanStatus,
        avatarId: selectedAvatarId,
        customAvatar: customAvatar,
      });

      toast.success("Profile updated", {
        description: "Your BlueBox identity and avatar were saved on this device.",
      });
    } catch {
      toast.error("Could not save profile");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden px-4 sm:px-6 pb-28 pt-2">
      <div className="mb-4">
        <Link
          to="/app/settings"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Settings
        </Link>
      </div>

      <ScreenHeader
        eyebrow="Local Identity"
        title="Edit Profile"
        subtitle={<span>Customise your greyscale avatar and offline credentials.</span>}
      />

      {/* Profile Header Preview */}
      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <UserAvatar
              avatarId={selectedAvatarId}
              customAvatar={customAvatar}
              name={displayName}
              size="lg"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="press absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-e2"
              title="Change profile picture"
            >
              <Camera className="h-3 w-3" />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold">
              {isLoading ? "Loading..." : displayName || "BlueBox User"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {bluetoothName || "BlueBox device"} · {status || "Available offline"}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {customAvatar ? "Custom Photo (Greyscale)" : "Built-in Greyscale Preset"}
            </p>
          </div>
        </div>
      </div>

      {/* Greyscale Avatar Presets Selection Gallery */}
      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold">Choose Avatar</h3>
            <p className="text-xs text-muted-foreground">
              Select an inbuilt greyscale preset or upload your photo
            </p>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="press flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Photo
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleCustomImageUpload}
            accept="image/*"
            className="hidden"
          />
        </div>

        {customAvatar && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-background/60 p-3">
            <div className="flex items-center gap-3">
              <UserAvatar customAvatar={customAvatar} size="sm" />
              <div>
                <p className="text-xs font-medium">Custom Photo Active</p>
                <p className="text-[10px] text-muted-foreground">Filtered to matching monochrome</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCustomAvatar(undefined);
                toast.info("Reverted to preset avatar");
              }}
              className="press flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              title="Remove custom photo"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        )}

        <div className="grid grid-cols-4 gap-3">
          {AVATAR_PRESETS.map((preset) => {
            const isSelected = !customAvatar && selectedAvatarId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedAvatarId(preset.id);
                  setCustomAvatar(undefined);
                }}
                className={cn(
                  "press group relative flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition-all",
                  isSelected
                    ? "border-white bg-white/10 shadow-e2 ring-2 ring-white/20"
                    : "border-border/60 bg-background/50 hover:border-border hover:bg-muted/40",
                )}
              >
                <div className="relative">
                  <UserAvatar avatarId={preset.id} size="md" />
                  {isSelected && (
                    <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-black shadow-e1 animate-check-spring">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>
                <span className="truncate text-[11px] font-medium">{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Identity Fields */}
      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <h3 className="mb-4 text-sm font-semibold">Device Identity</h3>
        <div className="flex flex-col gap-4">
          <Field
            label="Display Name"
            value={displayName}
            onChange={setDisplayName}
            placeholder="Your name"
          />

          <Field
            label="Bluetooth Nickname"
            value={bluetoothName}
            onChange={setBluetoothName}
            placeholder="BlueBox-Nithin"
          />

          <Field
            label="Status"
            value={status}
            onChange={setStatus}
            placeholder="Available offline"
          />
        </div>
      </div>

      <button
        onClick={saveProfile}
        disabled={isSaving || isLoading}
        className="press flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-medium text-primary-foreground shadow-e2 disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {isSaving ? "Saving..." : "Save Profile & Avatar"}
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}

function ProfileError({ error }: { error: Error }) {
  return (
    <div className="min-h-screen px-6 pt-8 text-sm">
      <h1 className="mb-2 text-lg font-semibold">Profile page error</h1>
      <p className="mb-4 text-muted-foreground">BlueBox could not open the profile editor.</p>
      <pre className="overflow-auto rounded-xl border border-border bg-card p-4 text-xs">
        {error.message}
      </pre>
      <Link
        to="/app/settings"
        className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-primary-foreground"
      >
        Back to Settings
      </Link>
    </div>
  );
}
